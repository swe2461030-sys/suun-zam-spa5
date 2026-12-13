import { getProduct } from "./productService.js";

const KEY = "suunzam_cart";

function read() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
}
function write(cart) {
  try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch { /* storage хаалттай */ }
  window.dispatchEvent(new Event("cartchange")); // navbar-ийн тоог шинэчилнэ
}

export function getCartItems() {
  return Object.entries(read())
    .map(([id, qty]) => ({ product: getProduct(id), qty }))
    .filter((i) => i.product && i.qty > 0);
}
export const cartCount = () => getCartItems().reduce((s, i) => s + i.qty, 0);
export const cartSubtotal = () => getCartItems().reduce((s, i) => s + i.qty * i.product.price, 0);

export function addToCart(id, qty = 1) {
  const cart = read();
  cart[id] = Math.min((cart[id] || 0) + qty, 99);
  write(cart);
}
export function setQty(id, qty) {
  const cart = read();
  if (qty <= 0) delete cart[id]; else cart[id] = Math.min(qty, 99);
  write(cart);
}
export const removeItem = (id) => setQty(id, 0);
export const clearCart = () => write({});

export const FREE_DELIVERY_FROM = 50000;
export const DELIVERY_FEE = 5000;
export const deliveryFee = (subtotal) => (subtotal === 0 || subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE);
