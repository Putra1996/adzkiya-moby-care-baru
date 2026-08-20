/**
 * Proxy ke Google Apps Script Web App.
 * Menghindari CORS / preflight saat situs di-host di Netlify,
 * dan mengikuti redirect 302 milik Apps Script.
 *
 * Env (opsional): GOOGLE_APPS_SCRIPT_URL
 */
const DEFAULT_GAS_URL =
  "https://script.google.com/macros/s/AKfycbz6IW84Qd12nL-aKMTj1s_EOxD2GJnhm5K1BFp2LIJqu90-YbYobxSJx-Dp6MuoiJ3VxQ/exec";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};

exports.handler = async (event) => {
  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers: CORS_HEADERS, body: "" };
  }

  const gasBase = process.env.GOOGLE_APPS_SCRIPT_URL || DEFAULT_GAS_URL;

  try {
    const url = new URL(gasBase);
    const params = event.queryStringParameters || {};
    for (const [key, value] of Object.entries(params)) {
      if (value != null) url.searchParams.set(key, value);
    }

    const init = {
      method: event.httpMethod,
      redirect: "follow",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
    };

    if (event.httpMethod !== "GET" && event.httpMethod !== "HEAD") {
      let body = event.body || "";
      if (event.isBase64Encoded && body) {
        body = Buffer.from(body, "base64").toString("utf8");
      }
      if (body) init.body = body;
    }

    const response = await fetch(url.toString(), init);
    const text = await response.text();
    const contentType = response.headers.get("content-type") || "application/json; charset=utf-8";

    return {
      statusCode: response.ok ? 200 : response.status,
      headers: {
        ...CORS_HEADERS,
        "Content-Type": contentType.includes("json") ? "application/json; charset=utf-8" : contentType,
        "Cache-Control": "no-store",
      },
      body: text,
    };
  } catch (err) {
    return {
      statusCode: 502,
      headers: {
        ...CORS_HEADERS,
        "Content-Type": "application/json; charset=utf-8",
      },
      body: JSON.stringify({
        success: false,
        error: "Gagal menghubungi cloud Google Apps Script",
        detail: err && err.message ? err.message : String(err),
      }),
    };
  }
};
