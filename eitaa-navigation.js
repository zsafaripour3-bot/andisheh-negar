(function () {
  "use strict";

  let initialized = false;

  function setupNavigation() {
    const webApp = window.Eitaa && window.Eitaa.WebApp;

    if (!webApp || !webApp.BackButton || initialized) {
      return;
    }

    const backButton = webApp.BackButton;
    const path = window.location.pathname.toLowerCase();

    const isMainPage =
      path.endsWith("/index.html") ||
      path.endsWith("/");

    if (typeof webApp.ready === "function") {
      webApp.ready();
    }

    if (isMainPage) {
      backButton.hide();
      initialized = true;
      return;
    }

    if (
      typeof backButton.show !== "function" ||
      typeof backButton.hide !== "function" ||
      typeof backButton.onClick !== "function"
    ) {
      return;
    }

    backButton.onClick(function () {
      window.location.href = "./index.html";
    });

    backButton.show();
    initialized = true;
  }

  function waitForSDK() {
    let attempts = 0;

    const timer = setInterval(function () {
      attempts++;

      setupNavigation();

      if (
        initialized ||
        attempts >= 30
      ) {
        clearInterval(timer);
      }
    }, 200);
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      waitForSDK,
      { once: true }
    );
  } else {
    waitForSDK();
  }
})();
