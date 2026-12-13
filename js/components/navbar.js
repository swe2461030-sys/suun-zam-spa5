import { t, toggleLanguage } from "../i18n/i18n.js";
import { cartCount } from "../services/cartService.js";

const links = [
  ["home", "#/home"],
  ["products", "#/products"],
  ["about", "#/about"],
  ["tradition", "#/tradition"],
  ["contact", "#/contact"],
  ["nutrition", "#/nutrition"],
  ["recipes", "#/recipes"],
];

export function renderNavbar() {
  return `
    <header class="navbar sticky">
      <div class="container navbar-inner">
        <a class="brand" href="#/home">
          <span class="brand-logo">🥛</span>
          <span><strong>${t("nav.brand")}</strong><small>${t("nav.tagline")}</small></span>
        </a>
        <button class="burger" id="burger" aria-label="menu" aria-expanded="false"><span></span><span></span><span></span></button>
        <nav class="menu" id="menu">
          ${links.map(([k, href]) => `<a class="menu-link" data-route="${href}" href="${href}">${t("nav." + k)}</a>`).join("")}
          <a class="menu-link cart-link" data-route="#/cart" href="#/cart">🛒 ${t("nav.cart")} <span class="badge" id="cartBadge" hidden>0</span></a>
          <a class="menu-link lang" href="#" id="langToggle">${t("nav.language")}</a>
        </nav>
      </div>
    </header>
    <div class="account-strip"><div class="container account-inner"><span>🗓️ <strong id="systemDate">--</strong></span><span>👤 Account: <strong>Student</strong> <small>(өөрийн нэрээр солино)</small></span></div></div>`;
}

export function updateCartBadge() {
  const badge = document.getElementById("cartBadge");
  if (!badge) return;
  const n = cartCount();
  badge.textContent = n;
  badge.hidden = n === 0;
}

export function updateActiveLink() {
  const key = "#/" + (location.hash.slice(2).split("/")[0] || "home");
  const active = key === "#/product" ? "#/products" : key;
  document.querySelectorAll(".menu-link[data-route]").forEach((a) => a.classList.toggle("is-active", a.dataset.route === active));
}

export function mountNavbar(root) {
  if (!root) return;
  root.innerHTML = renderNavbar();
  const burger = document.getElementById("burger");
  const menu = document.getElementById("menu");
  const setMenu = (open) => {
    burger.classList.toggle("is-active", open);
    menu.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
  };
  burger.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
  menu.querySelectorAll("a[href^='#/']").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.getElementById("langToggle").addEventListener("click", (e) => {
    e.preventDefault();
    toggleLanguage(); // reload хийхгүй - "languagechange" үйл явдал бүгдийг дахин зурна
  });
  updateCartBadge();
  updateActiveLink();
  const dateNode = document.getElementById("systemDate");
  if (dateNode) dateNode.textContent = new Intl.DateTimeFormat("mn-MN", { year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}

// Нэг удаа бүртгэнэ (mount дахин дуудагдсан ч давхардахгүй)
window.addEventListener("cartchange", updateCartBadge);
window.addEventListener("hashchange", updateActiveLink);
