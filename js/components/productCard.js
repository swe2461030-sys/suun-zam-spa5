import { t } from "../i18n/i18n.js";
import { tr, getCategory } from "../services/productService.js";
import { formatPrice } from "../fn/format.js";

export function renderProductCard(p) {
  const cat = getCategory(p.cat);
  return `
    <article class="card">
      <a class="card-img" href="#/product/${p.id}" style="background:linear-gradient(135deg,${cat.colors[0]},${cat.colors[1]})" aria-label="${tr(p.name)}">
        <span>${p.emoji}</span>
      </a>
      <div class="card-body">
        <span class="tag">${tr(cat.name)}</span>
        <h3><a href="#/product/${p.id}">${tr(p.name)}</a></h3>
        <p class="muted">${tr(p.desc)}</p>
        <div class="card-foot">
          <div><strong class="price">${formatPrice(p.price)}</strong><small class="muted"> / ${tr(p.unit)}</small></div>
          <button class="btn btn-sm" data-add="${p.id}">+ ${t("nav.cart")}</button>
        </div>
      </div>
    </article>`;
}
