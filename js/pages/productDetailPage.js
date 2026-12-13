import { t } from "../i18n/i18n.js";
import { renderPageLayout } from "../layouts/pageLayout.js";
import { renderProductCard } from "../components/productCard.js";
import { showToast } from "../components/toast.js";
import { getProduct, getCategory, findProducts, tr } from "../services/productService.js";
import { addToCart } from "../services/cartService.js";
import { formatPrice } from "../fn/format.js";

export function renderProductDetailPage(id = "") {
  const p = getProduct(id);
  if (!p) return false; // олдохгүй бол 404
  const cat = getCategory(p.cat);
  const related = findProducts({ cat: p.cat }).filter((x) => x.id !== p.id).slice(0, 3);
  const app = document.getElementById("app");

  app.innerHTML = renderPageLayout({
    id: "product",
    title: tr(p.name),
    content: `
      <a class="back" href="#/products/${p.cat}">${t("product.back")}</a>
      <div class="detail">
        <div class="detail-img" style="background:linear-gradient(135deg,${cat.colors[0]},${cat.colors[1]})"><span>${p.emoji}</span></div>
        <div class="detail-info">
          <p class="lead">${tr(p.desc)}</p>
          <table class="facts">
            <tr><th>${t("product.category")}</th><td>${tr(cat.name)}</td></tr>
            <tr><th>${t("product.unit")}</th><td>${tr(p.unit)}</td></tr>
            <tr><th>${t("product.shelf")}</th><td>${p.shelf} ${t("product.days")}</td></tr>
            <tr><th>${t("product.price")}</th><td><strong class="price">${formatPrice(p.price)}</strong></td></tr>
          </table>
          <div class="buy-row">
            <label for="qty">${t("product.qty")}</label>
            <input class="input qty" id="qty" type="number" min="1" max="99" value="1" />
            <button class="btn" id="addBtn">${t("common.addToCart")}</button>
          </div>
        </div>
      </div>
      ${related.length ? `<h2 class="section-title">${t("product.related")}</h2><div class="grid grid-3" id="relatedGrid">${related.map(renderProductCard).join("")}</div>` : ""}`,
  });

  document.getElementById("addBtn").addEventListener("click", () => {
    const qty = Math.max(1, Math.min(99, parseInt(document.getElementById("qty").value, 10) || 1));
    addToCart(p.id, qty);
    showToast(t("common.added"));
  });
  document.getElementById("relatedGrid")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add]");
    if (!btn) return;
    addToCart(btn.dataset.add);
    showToast(t("common.added"));
  });
}
