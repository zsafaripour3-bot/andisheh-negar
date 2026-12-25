
const crypto = require("crypto");

const ALLOWED_ORIGINS = [
  "https://zsafaripour3-bot.github.io",
  "https://andisheh-negar-a2jl6hjor-zsafaripour3-9640.vercel.app",
  "https://andisheh-negar.vercel.app",
  "https://andisheh-negar-kx0bxjc8n-zsafaripour3-9640.vercel.app"
];
"https://andisheh-negar-kx0bxjc8n-zsafaripour3-9640.vercel.app",

function safeEqualHex(a, b) {
  if (typeof a !== "string" || typeof b !== "string") return false;
  if (!/^[a-f0-9]{64}$/i.test(a) || !/^[a-f0-9]{64}$/i.test(b)) return false;

  const left = Buffer.from(a, "hex");
  const right = Buffer.from(b, "hex");

  return left.length === right.length &&
    crypto.timingSafeEqual(left, right);
}

module.exports = async function handler(req, res) {
  const origin = req.headers.origin;

  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Vary", "Origin");

  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  } else if (origin) {
    return res.status(403).json({
      success: false,
      error: "مبدأ درخواست مجاز نیست."
    });
  }

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(405).json({
      success: false,
      error: "Method not allowed"
    });
  }

  const token = process.env.EITAA_BOT_TOKEN;

  if (!token) {
    return res.status(503).json({
      success: false,
      error: "توکن امن ایتا در سرور تنظیم نشده است."
    });
  }

  try {
    const body = typeof req.body === "string"
      ? JSON.parse(req.body)
      : (req.body || {});

    const initData = body.initData;

    if (typeof initData !== "string" || !initData || initData.length > 10000) {
      return res.status(400).json({
        success: false,
        error: "داده ورود معتبر نیست."
      });
    }

    const params = new URLSearchParams(initData);
    const receivedHash = params.get("hash");

    if (!receivedHash) {
      return res.status(401).json({
        success: false,
        error: "امضای ورود ایتا وجود ندارد."
      });
    }

    const pairs = [];

    for (const [key, value] of params.entries()) {
      if (key !== "hash") pairs.push(key + "=" + value);
    }

    pairs.sort((a, b) => {
      const ka = a.slice(0, a.indexOf("="));
      const kb = b.slice(0, b.indexOf("="));
      return ka < kb ? -1 : ka > kb ? 1 : 0;
    });

    const dataCheckString = pairs.join("\n");

    const secretKey = crypto
      .createHmac("sha256", "WebAppData")
      .update(token)
      .digest();

    const calculatedHash = crypto
      .createHmac("sha256", secretKey)
      .update(dataCheckString)
      .digest("hex");

    if (!safeEqualHex(receivedHash, calculatedHash)) {
      return res.status(401).json({
        success: false,
        error: "اعتبار امضای ایتا تأیید نشد."
      });
    }

    const authDate = Number(params.get("auth_date"));
    const now = Math.floor(Date.now() / 1000);

    if (
      !Number.isFinite(authDate) ||
      authDate > now + 30 ||
      now - authDate > 300
    ) {
      return res.status(401).json({
        success: false,
        error: "اطلاعات ورود منقضی شده است."
      });
    }

    let user = {};
    const rawUser = params.get("user");

    if (rawUser) {
      try {
        user = JSON.parse(rawUser);
      } catch (_) {
        return res.status(400).json({
          success: false,
          error: "اطلاعات کاربر معتبر نیست."
        });
      }
    }

    if (!user || user.id === undefined || user.id === null) {
      return res.status(401).json({
        success: false,
        error: "شناسه کاربر در اطلاعات ایتا موجود نیست."
      });
    }

    return res.status(200).json({
      success: true,
      authenticated: true,
      user: {
        id: String(user.id),
        first_name: typeof user.first_name === "string" ? user.first_name : "",
        last_name: typeof user.last_name === "string" ? user.last_name : "",
        username: typeof user.username === "string" ? user.username : ""
      }
    });

  } catch (error) {
    return res.status(400).json({
      success: false,
      error: "در پردازش اطلاعات ورود خطایی رخ داد."
    });
  }
};
