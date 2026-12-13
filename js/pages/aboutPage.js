import { t } from "../i18n/i18n.js";
import { renderPageLayout } from "../layouts/pageLayout.js";

export function renderAboutPage() {
  document.getElementById("app").innerHTML = renderPageLayout({
    id: "about", title: t("about.title"), subtitle: t("about.subtitle"),
    content: `
      <div class="prose">
        <p>${t("about.p1")}</p><p>${t("about.p2")}</p><p>${t("about.p3")}</p>
        <div class="panel"><h3>${t("about.factsTitle")}</h3>
          <ul><li>${t("about.f1")}</li><li>${t("about.f2")}</li><li>${t("about.f3")}</li><li>${t("about.f4")}</li></ul>
        </div>
      </div>`,
  });
}
