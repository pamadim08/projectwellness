// src/utils/googleMaps.js
// ตรวจสอบว่าลิงก์เป็น URL ที่ถูกต้องจาก Google Maps (ตามเอกสาร: googleMapsLink ต้องเป็นรูปแบบ URL ที่ถูกต้องจาก Google Maps)
// รองรับ:
//   https://www.google.com/maps/...        https://www.google.co.th/maps/...
//   https://maps.google.com/...            https://maps.google.co.th/...
//   https://maps.app.goo.gl/xxxx           https://goo.gl/maps/xxxx
export function isGoogleMapsUrl(value) {
  const text = String(value ?? "").trim();
  if (!text || /\s/.test(text)) return false;

  let parsedUrl;
  try {
    parsedUrl = new URL(text);
  } catch (error) {
    return false;
  }

  if (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") {
    return false;
  }

  const hostname = parsedUrl.hostname.toLowerCase().replace(/^www\./, "");
  const path = parsedUrl.pathname.toLowerCase();

  // google.com / google.co.th / google.<tld> ต้องเป็นหน้า /maps เท่านั้น
  if (/^google\.[a-z.]+$/.test(hostname)) {
    return path === "/maps" || path.startsWith("/maps/");
  }

  // maps.google.com / maps.google.co.th
  if (/^maps\.google\.[a-z.]+$/.test(hostname)) {
    return true;
  }

  // ลิงก์ย่อสำหรับแชร์ตำแหน่ง
  if (hostname === "maps.app.goo.gl") {
    return path.length > 1;
  }
  if (hostname === "goo.gl") {
    return path.startsWith("/maps/");
  }

  return false;
}
