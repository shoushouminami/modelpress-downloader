const utils = require("../utils.js");

module.exports = {
    inject: function () {
        let o = require("./return-message.js").init();
        // direct children of .article_inner only, to skip related article cards (.post_block, .article_links),
        // author card, presenter promo and chat balloon avatars (.balloon__picture)
        utils.pushArray(o.images,
            utils.findLazyImagesWithCssSelector(
                document,
                [
                    "#main-auto .article_head .photo_box > img", // top image; direct child skips PR badge in span.icon_pr
                    "#main-auto .article_inner > p img",
                    "#main-auto .article_inner > figure img",
                    "#main-auto .article_inner > .wp-block-image img",
                    "#main-auto .article_inner > div[class$='_box'] img", // sponsored /special/ pages, e.g. div.con03_box
                ].join(","),
                function (url) {
                    if (url === window.location.href) {
                        return null;
                    }

                    return utils.removeTrailingResolutionNumbers(url);
                }

            )
        );

        return o;
    },
    // formerly domani.shogakukan.co.jp, which now redirects to oggi.jp/domani
    host: "oggi.jp",
};
