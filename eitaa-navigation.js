// eitaa-navigation.js
(function () {
  "use strict";

  function setupEitaaBackButton() {
    const webApp = window.Eitaa && window.Eitaa.WebApp;
    if (!webApp || !webApp.BackButton) {
      console.warn("Eitaa BackButton is not ready yet.");
      return false;
    }

    // 🔑 فراخوانی ready() برای فعال‌سازی رابط کاربری SDK (الزامی طبق مستندات)
    if (typeof webApp.ready === "function") {
      webApp.ready();
    }

    const backButton = webApp.BackButton;

    // تشخیص صفحه اصلی: index.html یا ریشه دامنه
    const path = window.location.pathname.toLowerCase();
    const isMainPage =
      path.endsWith("/index.html") || path.endsWith("/") || path === "";

    // تابع بازگشت مطابق مستندات انتشار ایتا (استفاده از history.back)
    function goBack() {
      window.history.back();
    }

    if (isMainPage) {
      backButton.hide();
    } else {
      backButton.onClick(goBack);
      backButton.show();
    }

    console.log("Eitaa BackButton initialized:", {
      path: path,
      isMainPage: isMainPage,
      visible: backButton.isVisible,
    });

    return true;
  }

  let attempts = 0;

  function waitForEitaa() {
    attempts++;
    if (setupEitaaBackButton()) return;
    if (attempts < 30) {
      setTimeout(waitForEitaa, 200);
    } else {
      console.warn("Eitaa SDK not available after 6 seconds.");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", waitForEitaa);
  } else {
    waitForEitaa();
  }
})();
