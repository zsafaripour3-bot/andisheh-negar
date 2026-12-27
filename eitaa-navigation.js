
(function () {
  "use strict";

  let attempts = 0;
  const maxAttempts = 50;

  function setupEitaaBackButton() {
    const webApp = window.Eitaa && window.Eitaa.WebApp;

    if (!webApp || !webApp.BackButton) {
      return false;
    }

    if (typeof webApp.ready === "function") {
      webApp.ready();
    }

    const backButton = webApp.BackButton;

    const path = window.location.pathname
      .toLowerCase()
      .replace(/\/+$/, "");

    const isMainPage =
      path === "" ||
      path === "/" ||
      path.endsWith("/index.html");

    function returnToMain() {
      window.location.href = "./index.html";
    }

    if (isMainPage) {
      backButton.hide();
    } else {
      backButton.onClick(returnToMain);
      backButton.show();
    }

    console.log("Eitaa BackButton initialized:", {
      path: path,
      isMainPage: isMainPage,
      visible: backButton.isVisible
    });

    return true;
  }

  function waitForEitaa() {
    attempts++;

    if (setupEitaaBackButton()) {
      return;
    }

    if (attempts < maxAttempts) {
      setTimeout(waitForEitaa, 200);
    } else {
      console.warn(
        "Eitaa WebApp SDK was not available."
      );
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      waitForEitaa,
      { once: true }
    );
  } else {
    waitForEitaa();
  }
})();
