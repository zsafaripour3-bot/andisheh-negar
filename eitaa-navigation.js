
(function () {
  "use strict";

  let attempts = 0;
  const maxAttempts = 30;

  function showDiagnostic(message) {
    if (!window.location.pathname.toLowerCase().endsWith("/workshop.html")) {
      return;
    }

    let box = document.getElementById("eitaaBackDiagnostic");

    if (!box) {
      box = document.createElement("div");
      box.id = "eitaaBackDiagnostic";
      box.style.cssText = [
        "position:fixed",
        "bottom:12px",
        "left:12px",
        "right:12px",
        "z-index:9999999",
        "background:#173b68",
        "color:white",
        "padding:14px",
        "border-radius:12px",
        "font:14px Tahoma",
        "direction:rtl",
        "text-align:right",
        "line-height:2",
        "box-shadow:0 3px 12px #0005"
      ].join(";");

      document.body.appendChild(box);
    }

    box.textContent = message;
  }

  function setupEitaaBackButton() {
    const webApp = window.Eitaa && window.Eitaa.WebApp;

    if (!webApp) {
      return false;
    }

    if (typeof webApp.ready === "function") {
      try {
        webApp.ready();
      } catch (error) {
        showDiagnostic("خطا در اجرای ready: " + error.message);
      }
    }

    const backButton = webApp.BackButton;

    if (!backButton) {
      showDiagnostic(
        "SDK ایتا پیدا شد، اما BackButton در دسترس نیست."
      );
      return false;
    }

    const path = window.location.pathname.toLowerCase();

    const isMainPage =
      path.endsWith("/index.html") ||
      path.endsWith("/");

    if (isMainPage) {
      backButton.hide();
      return true;
    }

    if (typeof backButton.show !== "function") {
      showDiagnostic("متد BackButton.show پیدا نشد.");
      return false;
    }

    if (typeof backButton.onClick !== "function") {
      showDiagnostic("متد BackButton.onClick پیدا نشد.");
      return false;
    }

    backButton.onClick(function () {
      window.location.href = "./index.html";
    });

    try {
      backButton.show();

      setTimeout(function () {
        showDiagnostic(
          "SDK: موجود ✓\n" +
          "BackButton: موجود ✓\n" +
          "دستور show اجرا شد ✓\n" +
          "isVisible: " + backButton.isVisible
        );
      }, 500);

    } catch (error) {
      showDiagnostic("خطا در نمایش دکمه: " + error.message);
    }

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
      showDiagnostic(
        "پس از ۶ ثانیه SDK یا BackButton پیدا نشد."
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
