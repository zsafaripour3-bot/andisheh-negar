
(function () {
  "use strict";

  const KEY = "andisha_pending_activity";

  function makeButton(text, className) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = text;
    button.className = className || "secondary";
    return button;
  }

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
        localStorage.setItem(KEY, JSON.stringify({
          text: activity,
          date: new Date().toISOString()
        }));

        alert("فعالیت آماده انتقال به اندیشه‌نگار شد.");
      } catch (error) {
        alert("ذخیره فعالیت انجام نشد.");
      }
    });

    actions.appendChild(button);
  }

  function initMainPage() {
    let saved;

    try {
      saved = JSON.parse(localStorage.getItem(KEY) || "null");
    } catch (error) {
      return;
    }

    if (!saved || !saved.text) return;

    if (document.getElementById("andishaTransferPanel")) return;

    const panel = document.createElement("section");
    panel.id = "andishaTransferPanel";

    panel.style.cssText = [
      "position:fixed",
      "bottom:15px",
      "right:12px",
      "left:12px",
      "z-index:99999",
      "background:#fff",
      "border:2px solid #d5a94c",
      "border-radius:16px",
      "padding:16px",
      "box-shadow:0 5px 25px #0002",
      "font-family:Tahoma,sans-serif",
      "direction:rtl"
    ].join(";");

    const title = document.createElement("strong");
    title.textContent = "🌱 فعالیت آماده افزودن به طرح درس";

    const description = document.createElement("p");
    description.textContent =
      "فعالیت از کارگاه خلاقیت دریافت شده است.";

    const copy = makeButton("کپی فعالیت");
    copy.style.background = "#173b68";
    copy.style.color = "#fff";

    copy.addEventListener("click", function () {
      const area = document.createElement("textarea");
      area.value = saved.text;
      panel.appendChild(area);
      area.select();

      try {
        document.execCommand("copy");
        alert("فعالیت کپی شد. آن را در طرح درس جای‌گذاری کن.");
      } catch (error) {
        alert("متن را انتخاب و کپی کن.");
      }

      area.remove();
    });

    const close = makeButton("بستن");
    close.addEventListener("click", function () {
      panel.remove();
    });

    const clear = makeButton("حذف فعالیت منتقل‌شده");
    clear.addEventListener("click", function () {
      localStorage.removeItem(KEY);
      panel.remove();
    });

    panel.append(title, description, copy, close, clear);
    document.body.appendChild(panel);
  }

  function start() {
    if (
      document.getElementById("result") &&
      document.getElementById("output")
    ) {
      initWorkshop();
    } else {
      initMainPage();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
