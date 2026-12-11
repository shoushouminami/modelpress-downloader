const {testDirectDownload, getBrowserFactory, dummyItems} = require("./testbase");
let getBrowser = getBrowserFactory(beforeAll, afterAll);

// expected tab-download item for a photo gallery image: original url, with the resized url as retry
const WEBSITE_URL = "https://mainichikirei.jp/assets/favicons/browserconfig.xml#mid_";
function tabImage(url, retryUrl) {
    return {
        filename: url.split("/").pop(),
        retries: [{ websiteUrl: WEBSITE_URL + Buffer.from(retryUrl).toString("base64"), url: retryUrl }],
        type: "tab",
        url: url,
        websiteCS: "inject-cs.js",
        websiteUrl: WEBSITE_URL + Buffer.from(url).toString("base64")
    };
}

describe("Test suite mainichikirei.jp", () => {
    test("article/20260808dog00m100011000a.html", async () => {
        await testDirectDownload(
            getBrowser(),
            "https://mainichikirei.jp/article/20260808dog00m100011000a.html",
            "mainichikirei.jp-article-20260808dog00m100011000a.html/",
            [
                // article photo list is now w=240 thumbnails; originals expected, not the thumbnails
                tabImage("https://storage.mainichikirei.jp/images/2026/08/08/20260808dog00m100011000a/001.jpg",
                    "https://storage.mainichikirei.jp/w=1200,h=800,f=webp:auto/images/2026/08/08/20260808dog00m100011000a/001.jpg"),
                ...["002", "003", "004"]
                    .map(n => tabImage(`https://storage.mainichikirei.jp/images/2026/08/08/20260808dog00m100011000a/${n}.jpg`,
                        `https://storage.mainichikirei.jp/w=240,f=webp:auto/images/2026/08/08/20260808dog00m100011000a/${n}.jpg`))
            ]);
    });


    describe("Test suite mainichikirei.jp", () => {
        test("article/20240316dog00m100005000c.html?photo=001", async () => {
            await testDirectDownload(
                getBrowser(),
                "https://mainichikirei.jp/article/20240316dog00m100005000c.html?photo=001",
                "mainichikirei.jp-article-20240316dog00m100005000c.html/",
                [
                    tabImage("https://storage.mainichikirei.jp/images/2024/03/16/20240316dog00m100005000c/001_size10.jpg",
                        "https://storage.mainichikirei.jp/w=1480,h=978,f=webp:auto/images/2024/03/16/20240316dog00m100005000c/001_size10.jpg"),
                    tabImage("https://storage.mainichikirei.jp/images/2024/03/16/20240316dog00m100005000c/002_size10.jpg",
                        "https://storage.mainichikirei.jp/w=360,f=webp:auto/images/2024/03/16/20240316dog00m100005000c/002_size10.jpg"),
                    tabImage("https://storage.mainichikirei.jp/images/2024/03/16/20240316dog00m100005000c/003_size10.jpg",
                        "https://storage.mainichikirei.jp/w=360,f=webp:auto/images/2024/03/16/20240316dog00m100005000c/003_size10.jpg")
                ]);
        });

        // photo gallery rebuilt as .pg-main / .pg-list; originals (no w=,f= segment) are the largest real size
        test("article/20261209dog00m100008000a.html?photo=001", async () => {
            await testDirectDownload(
                getBrowser(),
                "https://mainichikirei.jp/article/20261209dog00m100008000a.html?photo=001",
                "mainichikirei.jp-article-20261209dog00m100008000a.html/",
                [
                    tabImage("https://storage.mainichikirei.jp/images/2026/12/09/20261209dog00m100008000a/001.jpg",
                        "https://storage.mainichikirei.jp/w=1200,h=799,f=webp:auto/images/2026/12/09/20261209dog00m100008000a/001.jpg"),
                    ...["002", "003", "004", "005", "009", "010", "011", "012", "013", "015", "016", "017", "018", "019", "020", "021", "022"]
                        .map(n => tabImage(`https://storage.mainichikirei.jp/images/2026/12/09/20261209dog00m100008000a/${n}.jpg`,
                            `https://storage.mainichikirei.jp/w=360,f=webp:auto/images/2026/12/09/20261209dog00m100008000a/${n}.jpg`))
                ]);
        });

    })

    test("article/20200905dog00m100017000c.html?photo=002", async () => {
        await testDirectDownload(
            getBrowser(),
            "https://mainichikirei.jp/article/20200905dog00m100017000c.html?photo=002",
            "mainichikirei.jp-article-20200905dog00m100017000c.html/",
            dummyItems(9));
    });

    test("article/20240314dog00m100002000c.html?photo=002", async () => {
        await testDirectDownload(
            getBrowser(),
            "https://mainichikirei.jp/article/20240314dog00m100002000c.html?photo=002",
            "mainichikirei.jp-article-20240314dog00m100002000c.html/",
            [
                // site mixes _size9/_size10 per photo, whichever is the largest that exists; keep its filenames
                tabImage("https://storage.mainichikirei.jp/images/2024/03/14/20240314dog00m100002000c/002_size9.jpg",
                    "https://storage.mainichikirei.jp/w=1027,h=1450,f=webp:auto/images/2024/03/14/20240314dog00m100002000c/002_size9.jpg"),
                tabImage("https://storage.mainichikirei.jp/images/2024/03/14/20240314dog00m100002000c/001_size9.jpg",
                    "https://storage.mainichikirei.jp/w=360,f=webp:auto/images/2024/03/14/20240314dog00m100002000c/001_size9.jpg"),
                tabImage("https://storage.mainichikirei.jp/images/2024/03/14/20240314dog00m100002000c/003_size9.jpg",
                    "https://storage.mainichikirei.jp/w=360,f=webp:auto/images/2024/03/14/20240314dog00m100002000c/003_size9.jpg"),
                tabImage("https://storage.mainichikirei.jp/images/2024/03/14/20240314dog00m100002000c/004_size9.jpg",
                    "https://storage.mainichikirei.jp/w=360,f=webp:auto/images/2024/03/14/20240314dog00m100002000c/004_size9.jpg"),
                tabImage("https://storage.mainichikirei.jp/images/2024/03/14/20240314dog00m100002000c/005_size10.jpg",
                    "https://storage.mainichikirei.jp/w=360,f=webp:auto/images/2024/03/14/20240314dog00m100002000c/005_size10.jpg"),
                tabImage("https://storage.mainichikirei.jp/images/2024/03/14/20240314dog00m100002000c/006_size10.jpg",
                    "https://storage.mainichikirei.jp/w=360,f=webp:auto/images/2024/03/14/20240314dog00m100002000c/006_size10.jpg")
            ]);
    });

})

