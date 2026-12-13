import { t } from "../i18n/i18n.js";

// <section class="section"><div class="container"><h1>title</h1> content </div></section>
export function renderPageLayout({ id = "", title = "", subtitle = "", content = "", sectionClass = "section", containerClass = "container" }) {
  document.title = title ? `${title} | ${t("nav.brand")}` : t("nav.brand");
  return `
    <section ${id ? `id="${id}"` : ""} class="${sectionClass}">
      <div class="${containerClass}">
        ${title ? `<h1 class="page-title">${title}</h1>` : ""}
        ${subtitle ? `<p class="page-subtitle">${subtitle}</p>` : ""}
        ${content}
      </div>
    </section>
  `;
}
