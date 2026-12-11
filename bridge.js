
(function () {
  "use strict";

  const KEY = "andisha_pending_activity";

  // ساخت دکمه
  function makeButton(text, className) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = text;
    button.className = className || "secondary";
    return button;
  }

  // تشخیص صفحه کارگاه
  function isWorkshopPage() {
    return location.pathname.endsWith("/workshop.html");
  }

  // دکمه ورود به کارگاه در صفحه اصلی
  function addWorkshopButton() {
    if (document.getElementById("andishaWorkshopButton")) return;

    const link = document.createElement("a");
    link.id = "andishaWorkshopButton";
    link.href = "./workshop.html";
    link.textContent = "🎨 ورود به کارگاه خلاقیت";

    link.style.cssText = [
      "position:fixed",
      "top:85px",
      "right:12px",
      "z-index:999998",
      "background:#173b68",
      "color:#fff",
      "padding:13px 18px",
      "border:2px solid #d5a94c",
      "border-radius:14px",
      "font-family:Tahoma,sans-serif",
      "font-size:14px",
      "font-weight:bold",
      "text-decoration:none",
      "box-shadow:0 4px 14px #0003",
      "direction:rtl",
      "text-align:center"
    ].join(";");

    document.body.appendChild(link);
  }

  // افزودن دکمه انتقال فعالیت در کارگاه
  function initWorkshop() {
    const result = document.getElementById("result");
    const output = document.getElementById("output");

    if (!result || !output) return;

    if (document.getElementById("sendToLesson")) return;

    let actions = result.querySelector(".actions");

    if (!actions) {
      actions = document.createElement("div");
      actions.className = "actions";
      result.appendChild(actions);
    }

    const button = makeButton(
      "📘 افزودن به طرح درس",
      "primary"
    );

    button.id = "sendToLesson";

    button.addEventListener("click", function () {
      const activity = output.innerText.trim();

      if (!activity) {
        alert("ابتدا یک فعالیت طراحی کن.");
        return;
      }

      try {
        localStorage.setItem(
          KEY,
          JSON.stringify({
            text: activity,
            date: new Date().toISOString()
          })
        );

        alert("فعالیت با موفقیت برای اندیشه‌نگار آماده شد.");
      } catch (error) {
        alert("ذخیره فعالیت انجام نشد.");
      }
    });

    actions.appendChild(button);
  }

  // نمایش فعالیت ذخیره‌شده در صفحه اصلی
  function initTransferPanel() {
    let saved;

    try {
      saved = JSON.parse(
        localStorage.getItem(KEY) || "null"
      );
    } catch (error) {
      return;
    }

    if (!saved || !saved.text) return;

    if (document.getElementById("andishaTransferPanel")) {
      return;
    }

    const panel = document.createElement("section");

    panel.id = "andishaTransferPanel";

    panel.style.cssText = [
      "position:fixed",
      "bottom:15px",
      "right:12px",
      "left:12px",
      "z-index:999999",
      "background:#fff",
      "color:#243449",
      "border:2px solid #d5a94c",
      "border-radius:16px",
      "padding:16px",
      "box-shadow:0 5px 25px #0003",
      "font-family:Tahoma,sans-serif",
      "direction:rtl",
      "text-align:right"
    ].join(";");

    const title = document.createElement("strong");
    title.textContent = "🌱 فعالیت آماده افزودن به طرح درس";

    const description = document.createElement("p");
    description.textContent =
      "فعالیت طراحی‌شده در کارگاه خلاقیت دریافت شد. برای انتقال آن به طرح درس، متن را کپی کن.";

    const copy = makeButton("📋 کپی فعالیت", "primary");

    copy.style.background = "#173b68";
    copy.style.color = "#fff";

    copy.addEventListener("click", function () {
      const area = document.createElement("textarea");

      area.value = saved.text;
      area.style.cssText =
        "width:100%;min-height:120px;direction:rtl;margin-top:10px;";

      panel.appendChild(area);
      area.select();

      try {
        const success = document.execCommand("copy");

        if (success) {
          alert("فعالیت کپی شد. آن را در بخش مناسب طرح درس جای‌گذاری کن.");
        } else {
          alert("متن نمایش داده شد؛ آن را انتخاب و کپی کن.");
        }
      } catch (error) {
        alert("متن نمایش داده شد؛ آن را انتخاب و کپی کن.");
      }
    });

    const close = makeButton("بستن");

    close.addEventListener("click", function () {
      panel.remove();
    });

    const clear = makeButton(
      "حذف فعالیت منتقل‌شده",
      "secondary"
    );

    clear.addEventListener("click", function () {
      localStorage.removeItem(KEY);
      panel.remove();
    });

    panel.append(
      title,
      description,
      copy,
      close,
      clear
    );

    document.body.appendChild(panel);
  }

  // اجرای برنامه
  function start() {
    if (isWorkshopPage()) {
      initWorkshop();
    } else {
      addWorkshopButton();
      initTransferPanel();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }

})();
