(function () {
  "use strict";

  function setStatus(message, color) {
    var node = document.getElementById("eitaaAuthStatus");
    if (!node) return;
    node.textContent = message;
    node.style.color = color || "#6d7c92";
  }

  function start() {
    var webApp = window.Eitaa && window.Eitaa.WebApp;
    if (!webApp) {
      setStatus("برای ورود، اندیشه‌نگار را از داخل برنامک ایتا باز کنید.");
      return;
    }

    try {
      if (typeof webApp.ready === "function") webApp.ready();
      if (typeof webApp.expand === "function") webApp.expand();
    } catch (e) {}

    var initData = webApp.initData;
    if (!initData || typeof initData !== "string") {
      setStatus("اطلاعات ورود ایتا دریافت نشد؛ برنامک را دوباره از داخل ایتا باز کنید.", "#b45309");
      return;
    }

    setStatus("در حال تأیید امن حساب ایتا…");
    fetch("/api/eitaa-auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
      body: JSON.stringify({ initData: initData })
    })
      .then(function (response) {
        return response.json().then(function (data) {
          if (!response.ok) throw new Error(data && data.error ? data.error : "تأیید ورود انجام نشد.");
          return data;
        });
      })
      .then(function (data) {
        var user = data.user || {};
        var name = [user.first_name, user.last_name].filter(Boolean).join(" ");
        setStatus("ورود تأیید شد" + (name ? "؛ " + name : "") + " ✓", "#13835d");
        document.dispatchEvent(new CustomEvent("andisha:eitaa-authenticated", {
          detail: { user: user }
        }));
      })
      .catch(function (error) {
        setStatus(error.message || "خطا در تأیید ورود؛ دوباره تلاش کنید.", "#b42318");
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
