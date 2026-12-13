import { t } from "../i18n/i18n.js";
import { renderPageLayout } from "../layouts/pageLayout.js";

export function renderContactPage() {
  const rows = [["📍", "address", t("contact.addressVal")], ["📞", "phone", "+976 7700-0000"], ["✉️", "email", "info@suunzam.example"], ["🕘", "hours", t("contact.hoursVal")]];
  document.getElementById("app").innerHTML = renderPageLayout({
    id: "contact", title: t("contact.title"), subtitle: t("contact.subtitle"),
    content: `
      <div class="grid grid-2 contact-grid">
        ${rows.map(([i, k, v]) => `<div class="feature"><div class="feature-icon">${i}</div><h3>${t("contact." + k)}</h3><p>${v}</p></div>`).join("")}
      </div>
      <p class="center muted">${t("contact.demo")}</p>`,
  });
}
