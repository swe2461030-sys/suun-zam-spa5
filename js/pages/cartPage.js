import { t } from "../i18n/i18n.js";
import { renderPageLayout } from "../layouts/pageLayout.js";
import { tr } from "../services/productService.js";
import { getCartItems, cartSubtotal, deliveryFee, setQty, removeItem, clearCart } from "../services/cartService.js";
import { formatPrice, escapeHtml } from "../fn/format.js";

export function renderCartPage() {
  const app = document.getElementById("app");
  const items = getCartItems();

  if (!items.length) {
    app.innerHTML = renderPageLayout({
      id: "cart", title: t("cart.title"),
      content: `<div class="empty-box"><div class="big">🛒</div><p>${t("cart.empty")}</p><a class="btn" href="#/products">${t("cart.goShop")}</a></div>`,
    });
    return;
  }

  const sub = cartSubtotal();
  const fee = deliveryFee(sub);
  app.innerHTML = renderPageLayout({
    id: "cart", title: t("cart.title"),
    content: `
      <div class="cart-layout">
        <div class="table-wrap">
          <table class="cart-table">
            <thead><tr><th>${t("cart.product")}</th><th>${t("cart.price")}</th><th>${t("cart.qty")}</th><th>${t("cart.sum")}</th><th></th></tr></thead>
            <tbody>
              ${items.map(({ product: p, qty }) => `
                <tr>
                  <td><span class="mini">${p.emoji}</span> <a href="#/product/${p.id}">${tr(p.name)}</a></td>
                  <td>${formatPrice(p.price)}</td>
                  <td><div class="stepper">
                    <button data-dec="${p.id}" aria-label="-">−</button><span>${qty}</span><button data-inc="${p.id}" aria-label="+">+</button>
                  </div></td>
                  <td><strong>${formatPrice(p.price * qty)}</strong></td>
                  <td><button class="link-btn" data-del="${p.id}">${t("cart.remove")}</button></td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
        <aside class="summary">
          <div class="sum-row"><span>${t("cart.subtotal")}</span><span>${formatPrice(sub)}</span></div>
          <div class="sum-row"><span>${t("cart.delivery")}</span><span>${fee ? formatPrice(fee) : t("cart.free")}</span></div>
          <div class="sum-row total"><span>${t("cart.total")}</span><span>${formatPrice(sub + fee)}</span></div>
          <form id="orderForm" novalidate>
            <h3>${t("cart.formTitle")}</h3>
            <label>${t("cart.name")}<input class="input" name="name" autocomplete="name" /></label>
            <small class="err" data-err="name"></small>
            <label>${t("cart.phone")}<input class="input" name="phone" inputmode="numeric" autocomplete="tel" /></label>
            <small class="err" data-err="phone"></small>
            <label>${t("cart.address")}<textarea class="input" name="address" rows="2"></textarea></label>
            <small class="err" data-err="address"></small>
            <button class="btn btn-block" type="submit">${t("cart.submit")}</button>
          </form>
        </aside>
      </div>`,
  });

  // Тоо өөрчлөх, устгах - event delegation
  app.querySelector(".cart-table").addEventListener("click", (e) => {
    const inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]"), del = e.target.closest("[data-del]");
    const cur = (id) => items.find((i) => i.product.id === id).qty;
    if (inc) setQty(inc.dataset.inc, cur(inc.dataset.inc) + 1);
    else if (dec) setQty(dec.dataset.dec, cur(dec.dataset.dec) - 1);
    else if (del) removeItem(del.dataset.del);
    else return;
    renderCartPage();
  });

  // Захиалгын форм: шалгалт
  document.getElementById("orderForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target;
    const val = (k) => f.elements[k].value.trim();
    const name = val("name"), phone = val("phone"), address = val("address");
    const errors = {
      name: name ? "" : t("cart.errName"),
      phone: /^\d{8}$/.test(phone) ? "" : t("cart.errPhone"),
      address: address ? "" : t("cart.errAddress"),
    };
    Object.entries(errors).forEach(([k, msg]) => (f.querySelector(`[data-err="${k}"]`).textContent = msg));
    if (Object.values(errors).some(Boolean)) return;

    const orderNo = "SZ-" + Math.floor(1000 + Math.random() * 9000);
    clearCart();
    app.innerHTML = renderPageLayout({
      id: "cart", title: t("cart.successTitle"),
      content: `<div class="empty-box success"><div class="big">✅</div>
        <p>${t("cart.successText").replace("{name}", escapeHtml(name))} <strong>${orderNo}</strong></p>
        <p class="muted">${t("cart.successNote")}</p>
        <a class="btn" href="#/products">${t("cart.continue")}</a></div>`,
    });
  });
}
