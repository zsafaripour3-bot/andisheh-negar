
(function () {
  "use strict";

  let webApp = null;
  let backButton = null;
  let initialized = false;
  let clickRegistered = false;

  const panel = document.createElement("div");

  panel.style.cssText = [
    "position:fixed",
    "bottom:12px",
    "left:10px",
    "right:10px",
    "z-index:999999",
    "background:#173b68",
    "color:white",
    "padding:14px",
    "border-radius:12px",
    "font:13px Tahoma,sans-serif",
    "direction:rtl",
    "text-align:right",
    "box-shadow:0 3px 15px #0005",
    "max-height:45vh",
    "overflow:auto"
  ].join(";");

  const heading = document.createElement("strong");
  heading.textContent = "🔍 آزمایش دکمه بازگشت اندیشا";

  const output = document.createElement("pre");
  output.style.cssText =
    "white-space:pre-wrap;line-height:2;font-family:Tahoma,sans-serif";

  const refresh = document.createElement("button");
  refresh.textContent = "به‌روزرسانی وضعیت";
  refresh.style.cssText =
    "padding:8px 12px;border:0;border-radius:7px;margin:5px;";

  const close = document.createElement("button");
  close.textContent = "بستن پنل";
  close.style.cssText =
    "padding:8px 12px;border:0;border-radius:7px;margin:5px;";

  panel.append(heading, output, refresh, close);

  function getVisibility() {
    try {
      return backButton
        ? String(backButton.isVisible)
        : "در دسترس نیست";
    } catch (error) {
      return "خطا در خواندن";
    }
  }

  function showStatus(extra) {
    output.textContent =
      "صفحه: " + location.pathname + "\n" +
      "SDK: " + (webApp ? "شناسایی شد" : "شناسایی نشد") + "\n" +
      "نسخه SDK: " +
      (webApp && webApp.version
        ? webApp.version
        : "نامشخص") + "\n" +
      "BackButton: " +
      (backButton ? "موجود" : "موجود نیست") + "\n" +
      "ready(): " + (webApp ? "اجرا شد" : "اجرا نشده") + "\n" +
      "show(): " +
      (initialized ? "اجرا شد" : "اجرا نشده") + "\n" +
      "onClick(): " +
      (clickRegistered ? "ثبت شد" : "ثبت نشده") + "\n" +
      "isVisible: " + getVisibility() + "\n" +
      (extra || "");
  }

  function setup() {
    webApp = window.Eitaa && window.Eitaa.WebApp;

    if (!webApp) {
      showStatus("منتظر بارگذاری SDK هستیم...");
      return false;
    }

    try {
      if (typeof webApp.ready === "function") {
        webApp.ready();
      }
    } catch (error) {
      showStatus("خطای ready(): " + error.message);
    }

    backButton = webApp.BackButton;

    if (!backButton) {
      showStatus("شیء BackButton پیدا نشد.");
      return false;
    }

    if (
      typeof backButton.show !== "function" ||
      typeof backButton.hide !== "function" ||
      typeof backButton.onClick !== "function"
    ) {
      showStatus("متدهای موردنیاز BackButton کامل نیستند.");
      return false;
    }

    if (!clickRegistered) {
      try {
        backButton.onClick(function () {
          showStatus("رویداد کلیک بازگشت اجرا شد.");

          setTimeout(function () {
            location.href = "./index.html";
          }, 800);
        });

        clickRegistered = true;
      } catch (error) {
        showStatus("خطای ثبت onClick: " + error.message);
      }
    }

    try {
      backButton.show();
      initialized = true;
      showStatus("دستور show اجرا شد.");
    } catch (error) {
      showStatus("خطای show(): " + error.message);
    }

    setTimeout(function () {
      showStatus("بررسی مجدد پس از نیم ثانیه.");
    }, 500);

    setTimeout(function () {
      showStatus("بررسی مجدد پس از یک‌ونیم ثانیه.");
    }, 1500);

    return true;
  }

  refresh.addEventListener("click", function () {
    showStatus("وضعیت دستی به‌روزرسانی شد.");
  });

  close.addEventListener("click", function () {
    panel.remove();
  });

  function start() {
    document.body.appendChild(panel);

    let attempts = 0;

    const timer = setInterval(function () {
      attempts++;

      if (setup() || attempts >= 30) {
        clearInterval(timer);

        if (!webApp) {
          showStatus("پس از ۶ ثانیه SDK شناسایی نشد.");
        }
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
