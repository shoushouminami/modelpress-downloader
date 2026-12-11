const utils = require("../utils.js");
const { filters } = require("../utils/url-utils.js");

// Some articles render the photolist thumbnails with a broken placeholder src (literally
// "filename3") and only expose the real image via srcset. Fall back to srcset's largest
// candidate when src isn't a real storage.mainichikirei.jp URL.
function extractImgUrl(dom) {
    const src = dom.src;
    if (src && src.indexOf("storage.mainichikirei.jp") > -1) {
        return src;
    }
    if (dom.srcset) {
        // srcset candidates are comma-separated, but this CDN's own URLs also contain commas
        // (w=240,h=160,...), so split only on commas immediately followed by another URL
        const candidates = dom.srcset.split(/,\s*(?=https?:\/\/)/);
        return candidates[candidates.length - 1].trim().split(/\s+/)[0];
    }
    return src;
}

// Images are served through a resizing path such as
// https://storage.mainichikirei.jp/w=360,f=webp:auto/images/2024/03/16/.../001_size10.jpg
// Dropping the "w=...,f=..." segment gives the stored original (larger than any non-upscaled
// variant), so keep the filename (_size10 etc.) as-is and only fall back to the resized url.
const resizedPattern = /^(https:\/\/storage\.mainichikirei\.jp\/)[^/]*=[^/]*\/(images\/.+)$/;
function getOriginalImg(url) {
    const m = url?.match(resizedPattern);
    return {
        url: m ? m[1] + m[2] : url,
        retries: m ? [url] : [],
        type: "msg"
    };
}

module.exports = {
    inject: function () {
        let o = require("./return-message").init();
        // images in article
        utils.pushArray(o.images,
            utils.findImagesWithCssSelector(document,
                ".article__wrap .photo__photo img", getOriginalImg)
        );
        // images list at the end of article
        utils.pushArray(o.images,
            utils.findDOMsWithCssSelector(document,
                ".article__wrap .article__photolist img", filters.chain(extractImgUrl, getOriginalImg))
        );

        // image showing from slide show
        utils.pushArray(o.images,
            utils.findImagesWithCssSelector(document,
                ".photo__wrap .pg-main img", getOriginalImg)
        );
        // image list in slide show
        utils.pushArray(o.images,
            utils.findImagesWithCssSelector(document,
                ".photo__wrap .pg-list img", getOriginalImg)
        );

        return require("./return-message").tabDownload(
            o,
            {
                origins: ["https://storage.mainichikirei.jp/", "https://mainichikirei.jp/"]
            },
            "https://mainichikirei.jp/assets/favicons/browserconfig.xml");
    },
    host: "mainichikirei.jp",
};
