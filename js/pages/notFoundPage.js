import { t } from "../i18n/i18n.js";
import { renderPageLayout } from "../layouts/pageLayout.js";

export function renderNotFoundPage() {
  document.getElementById("app").innerHTML = renderPageLayout({
    id: "notFound", title: t("notFound.title"),
    content: `<div class="empty-box"><div class="big">🥛</div><p>${t("notFound.text")}</p><a class="btn" href="#/home">${t("notFound.back")}</a></div>`,
  });
}
