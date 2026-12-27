(function () {
  "use strict";

  function setupEitaaBackButton() {
    const webApp = window.Eitaa && window.Eitaa.WebApp;

    if (!webApp || !webApp.BackButton) {
      console.warn("Eitaa BackButton is not ready yet.");
      return false;
    }

    const backButton = webApp.BackButton;
    const path = window.location.pathname.toLowerCase();

    const isMainPage =
      path.endsWith("/index.html") ||
      path.endsWith("/") ||
      path === "";

    function returnToMain() {
      window.location.href = new URL(
        "./index.html",
        window.location.href
      ).href;
    }

    if (isMainPage) {
      backButton.hide();
    } else {
      backButton.onClick(returnToMain);
      backButton.show();
    }

    console.log("Eitaa BackButton initialized:", {
      path,
      isMainPage,
      visible: backButton.isVisible
    });

    return true;
  }

  let attempts = 0;

  function waitForEitaa() {
    attempts++;

    if (setupEitaaBackButton()) return;

    if (attempts < 30) {
      setTimeout(waitForEitaa, 200);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", waitForEitaa);
  } else {
    waitForEitaa();
  }
})();
