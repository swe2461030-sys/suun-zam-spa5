import { translations } from "./translations.js";

const DEFAULT_LANGUAGE = "mn";

export function getCurrentLanguage() {
  try { return localStorage.getItem("suunzam_lang") || DEFAULT_LANGUAGE; } catch { return DEFAULT_LANGUAGE; }
}
export function setLanguage(lang) {
  try { localStorage.setItem("suunzam_lang", lang); } catch { /* ignore */ }
  document.documentElement.lang = lang;
  window.dispatchEvent(new Event("languagechange")); // reload хийхгүйгээр бүгдийг дахин зурна
}
export function toggleLanguage() {
  setLanguage(getCurrentLanguage() === "mn" ? "en" : "mn");
}
// t("nav.home") → тухайн хэл дээрх орчуулга
export function t(path) {
  let value = translations[getCurrentLanguage()];
  for (const key of path.split(".")) value = value?.[key];
  return value ?? path;
}
document.documentElement.lang = getCurrentLanguage();
