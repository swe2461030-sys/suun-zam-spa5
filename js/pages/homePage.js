import { t } from "../i18n/i18n.js";
import { renderPageLayout } from "../layouts/pageLayout.js";
import { renderProductCard } from "../components/productCard.js";
import { showToast } from "../components/toast.js";
import { getCategories, tr, getProduct } from "../services/productService.js";
import { addToCart } from "../services/cartService.js";

const POPULAR = ["airag", "aaruul", "shar-tos"];

export function renderHomePage() {
  const app = document.getElementById("app");
  const features = [["🌿", "f1"], ["🚚", "f2"], ["📜", "f3"]];
  app.innerHTML = renderPageLayout({
    id: "home",
    sectionClass: "section hero-section",
    content: `
      <div class="hero">
        <div class="hero-text">
          <h1>${t("home.heroTitle")}</h1>
          <p>${t("home.heroText")}</p>
          <div class="hero-actions">
            <a class="btn" href="#/products">${t("home.ctaShop")}</a>
            <a class="btn btn-outline" href="#/about">${t("home.ctaAbout")}</a>
          </div>
        </div>
        <div class="hero-art"><img src="./images/dairy-hero.png" alt="Монголын уламжлалт цагаан идээ, сүү, ааруул, өрөм, шар тос" /></div>
      </div>
      <div class="grid grid-3 features">
        ${features.map(([i, k]) => `<div class="feature"><div class="feature-icon">${i}</div><h3>${t(`home.${k}t`)}</h3><p class="muted">${t(`home.${k}d`)}</p></div>`).join("")}
      </div>
      <h2 class="section-title">${t("home.catTitle")}</h2>
      <div class="grid grid-4">
        ${getCategories().map((c) => `
          <a class="cat-tile" href="#/products/${c.id}" style="background:linear-gradient(135deg,${c.colors[0]},${c.colors[1]})">
            <span>${c.emoji}</span><strong>${tr(c.name)}</strong>
          </a>`).join("")}
      </div>
      <h2 class="section-title">${t("home.popularTitle")}</h2>
      <div class="grid grid-3" id="popularGrid">${POPULAR.map((id) => renderProductCard(getProduct(id))).join("")}</div>
      <p class="center"><a class="btn btn-outline" href="#/products">${t("common.viewAll")}</a></p>`,
  });
  document.getElementById("popularGrid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add]");
    if (!btn) return;
    addToCart(btn.dataset.add);
    showToast(t("common.added"));
  });
}
