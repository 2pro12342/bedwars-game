const runtimeData = (function () {

    return {

        // Basic information.
        companyName: "Actifull",
        productName: "Bed Wars",
        productVersion: "3.0.5",
        sdkVersion: "3.19.5+merge4",
        productDescription: "",

        // File references.
        buildURL: "bin",
        loaderURL: "bin/actifull-bed-wars_Web_YandexGames.loader.js",
        dataURL: "bin/actifull-bed-wars_Web_YandexGames.data.br",
        frameworkURL: "bin/actifull-bed-wars_Web_YandexGames.framework.js.br",
        workerURL: "",
        codeURL: "bin/actifull-bed-wars_Web_YandexGames.wasm.br",
        symbolsURL: "",
        streamingURL: "streaming",

        // Visual information.
        logoType: "LOGO_TYPE",
        iconTextureName: "bedwars_512x512.jpg",
        backgroundTextureName: "background_1280x720.png",

        // Aspect ratio.
        desktopAspectRatio: -1,
        mobileAspectRatio: -1,

        // Debug mode.
        debugMode: false,
        rotationLockType : "None",

        // Prefs.
        prefsContainerTags: [ "json-data" ],

        // Platform specific scripts.
        wrapperScript: "yandexGamesWrapper.js",

        // YandexGames.
        yandexGamesSDK: "/sdk.js",

        // Yandex Ads Network.
        yandexGameId: "",
        yandexBannerId: "",
        yandexInterstitialDesktopId: "",
        yandexInterstitialMobileId: "",
        yandexRewardedDesktopId: "",
        yandexRewardedMobileId: "",

        // GameDistribution.
        gameDistributionId: "f354649c6f184048b2dc4c059e83f57b",
        gameDistributionPrefix: "mirragames_",

        // GamePush.
        gamepushProjectId: "",
        gamepushToken: "",

    }

})();