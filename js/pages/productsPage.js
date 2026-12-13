import { t } from "../i18n/i18n.js";
import { renderPageLayout } from "../layouts/pageLayout.js";
import { renderProductCard } from "../components/productCard.js";
import { showToast } from "../components/toast.js";
import { getCategories, getCategory, findProducts, tr } from "../services/productService.js";
import { addToCart } from "../services/cartService.js";

export function renderProductsPage(catId = "") {
  if (catId && !getCategory(catId)) return false; // буруу ангилал → 404
  const app = document.getElementById("app");
  const chip = (id, label) => `<a class="chip ${catId === id ? "is-active" : ""}" href="#/products${id ? "/" + id : ""}">${label}</a>`;

  app.innerHTML = renderPageLayout({
    id: "products",
    title: catId ? tr(getCategory(catId).name) : t("products.title"),
    subtitle: t("products.subtitle"),
    content: `
      <div class="toolbar">
        <div class="chips">${chip("", t("products.all"))}${getCategories().map((c) => chip(c.id, `${c.emoji} ${tr(c.name)}`)).join("")}</div>
        <input class="input search" id="searchInput" type="search" placeholder="${t("products.search")}" />
      </div>
      <div class="grid grid-3" id="productGrid"></div>`,
  });

  const grid = document.getElementById("productGrid");
  const draw = (query = "") => {
    const list = findProducts({ cat: catId, query });
    grid.innerHTML = list.length ? list.map(renderProductCard).join("") : `<p class="empty">${t("products.empty")}</p>`;
  };
  draw();
  document.getElementById("searchInput").addEventListener("input", (e) => draw(e.target.value));
  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add]");
    if (!btn) return;
    addToCart(btn.dataset.add);
    showToast(t("common.added"));
  });
}
