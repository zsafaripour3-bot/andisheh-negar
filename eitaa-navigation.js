
(function () {
  "use strict";

  let webApp = null;
  let backButton = null;
  let clickRegistered = false;

  function isHomePage() {
    const path = location.pathname;
    return path.endsWith("/index.html") ||
           path.endsWith("/") ||
           path === "";
  }

  function goHome() {
    if (!isHomePage()) {
      location.replace("./index.html");
    }
  }

  function setupNavigation() {
    webApp = window.Eitaa && window.Eitaa.WebApp;

    if (!webApp) return false;

    try {
      if (typeof webApp.ready === "function") {
        webApp.ready();
      }

      backButton = webApp.BackButton;

      if (!backButton) return false;

      if (!clickRegistered &&
          typeof backButton.onClick === "function") {

        backButton.onClick(function () {
          goHome();
        });

        clickRegistered = true;
      }

      if (isHomePage()) {
        if (typeof backButton.hide === "function") {
          backButton.hide();
        }
      } else {
        if (typeof backButton.show === "function") {
          backButton.show();
        }
      }

      return true;

    } catch (error) {
      console.error("Eitaa navigation:", error);
      return false;
    }
  }

  function start() {
    let attempts = 0;

    const timer = setInterval(function () {
      attempts++;

      if (setupNavigation() || attempts >= 30) {
        clearInterval(timer);
      }
    }, 200);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, {
      once: true
    });
  } else {
    start();
  }
})();
