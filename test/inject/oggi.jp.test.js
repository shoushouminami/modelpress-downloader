const {testDirectDownload, getBrowserFactory} = require("./testbase");
const getBrowser = getBrowserFactory(beforeAll, afterAll);

// Domani series article (formerly domani.shogakukan.co.jp). Author avatar in .article_head must be excluded
test("Test domani series page", async () => {
    await testDirectDownload(
        getBrowser(),
        "https://oggi.jp/7743511",
        "oggi.jp-7743511/",
        [
            "https://oggi.jp/wp-content/uploads/2026/02/1-1-1.jpg",
            "https://oggi.jp/wp-content/uploads/2026/02/1-3-1.jpg",
            "https://oggi.jp/wp-content/uploads/2026/02/1-2-1.jpg",
            "https://oggi.jp/wp-content/uploads/2026/02/1-5.jpg",
            "https://oggi.jp/wp-content/uploads/2026/02/1-4-1.jpg",
            "https://oggi.jp/wp-content/uploads/2026/02/visual.jpg"
        ]
    );
});

// Domani lifestyle article with chat balloon avatars (.balloon__picture) and related post cards, both excluded
test("Test domani lifestyle page with balloons", async () => {
    await testDirectDownload(
        getBrowser(),
        "https://oggi.jp/7952368",
        "oggi.jp-7952368/",
        [
            "https://oggi.jp/wp-content/uploads/2026/01/61058a23341a6e9bdc48ab2ef4ae0cd2-3-1.jpg",
            "https://oggi.jp/wp-content/uploads/2026/01/1174481_8dc785da03e27374ae95521418147420.jpg",
            "https://oggi.jp/wp-content/uploads/2026/10/AdobeStock_2056082011.jpeg"
        ]
    );
});

test("Test fashion page", async () => {
    await testDirectDownload(
        getBrowser(),
        "https://oggi.jp/7989837",
        "oggi.jp-7989837/",
        [
            "https://oggi.jp/wp-content/uploads/2026/12/snghm1.jpg",
            "https://oggi.jp/wp-content/uploads/2026/12/sngh1.jpg",
            "https://oggi.jp/wp-content/uploads/2026/12/sngh2.jpg",
            "https://oggi.jp/wp-content/uploads/2026/12/sngh4.jpg",
            "https://oggi.jp/wp-content/uploads/2026/12/sngh6.jpg",
            "https://oggi.jp/wp-content/uploads/2026/12/sngh5.jpg",
            "https://oggi.jp/wp-content/uploads/2026/12/sngh7.jpg",
            "https://oggi.jp/wp-content/uploads/2026/12/sngh8.jpg",
            "https://oggi.jp/wp-content/uploads/2026/12/sngh11.jpg",
            "https://oggi.jp/wp-content/uploads/2026/12/sngh1516.jpg",
            "https://oggi.jp/wp-content/uploads/2026/12/sngh12.jpg",
            "https://oggi.jp/wp-content/uploads/2026/12/sngh14.jpg",
            "https://oggi.jp/wp-content/uploads/2026/12/sngh17.jpg",
            "https://oggi.jp/wp-content/uploads/2026/12/sngh18.jpg",
            "https://oggi.jp/wp-content/uploads/2026/12/sngh20.jpg",
            "https://oggi.jp/wp-content/uploads/2026/12/sngh21.jpg"
        ]
    );
});

// sponsored page: PR badge (span.icon_pr img) in .photo_box must be excluded, and photo inside div.con03_box included
test("Test special (sponsored) page", async () => {
    await testDirectDownload(
        getBrowser(),
        "https://oggi.jp/special/7978324",
        "oggi.jp-special-7978324/",
        [
            "https://oggi.jp/wp-content/uploads/2026/12/2612bemyflora-1.jpg",
            "https://oggi.jp/wp-content/uploads/2026/12/2612bemyflora01-1.jpg",
            "https://oggi.jp/wp-content/uploads/2026/12/2612bemyflora02-1.jpg",
            "https://oggi.jp/wp-content/uploads/2026/12/2612bemyflora03-1.jpg",
            "https://oggi.jp/wp-content/uploads/2026/12/2612bemyflora04-1.jpg",
            "https://oggi.jp/wp-content/uploads/2026/12/2612bemyflora05-1.jpg",
            "https://oggi.jp/wp-content/uploads/2026/12/2612bemyflora06-1.jpg",
            "https://oggi.jp/wp-content/uploads/2026/12/2612bemyflora07-1.jpg"
        ]
    );
});

test("Test beauty page", async () => {
    await testDirectDownload(
        getBrowser(),
        "https://oggi.jp/7985481",
        "oggi.jp-7985481/",
        [
            "https://oggi.jp/wp-content/uploads/2026/11/dashi.jpg",
            "https://oggi.jp/wp-content/uploads/2026/11/IMG_5278.jpg",
            "https://oggi.jp/wp-content/uploads/2026/11/IMG_5283.jpg",
            "https://oggi.jp/wp-content/uploads/2026/11/IMG_5289.jpg"
        ]
    );
});
