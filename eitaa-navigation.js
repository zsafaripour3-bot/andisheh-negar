
(function () {
  "use strict";

  function setupEitaaBackButton() {
    const webApp = window.Eitaa && window.Eitaa.WebApp;
    if (!webApp || !webApp.BackButton) return;

    const backButton = webApp.BackButton;

    const isWorkshop =
      window.location.pathname.endsWith("/workshop.html");

    function returnToMain() {
      window.location.href = "./index.html";
    }

    if (isWorkshop) {
      backButton.onClick(returnToMain);
      backButton.show();
    } else {
      backButton.hide();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupEitaaBackButton);
  } else {
    setupEitaaBackButton();
  }
})();
