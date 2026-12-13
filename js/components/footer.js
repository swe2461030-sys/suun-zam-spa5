import { t } from "../i18n/i18n.js";
export function mountFooter(root) {
 if (!root) return;
 root.innerHTML = `<footer class="footer"><div class="container footer-grid"><div><strong class="footer-brand">🥛 ${t("nav.brand")}</strong><p>Монголын уламжлалт цагаан идээг танилцуулах, сонгох онлайн орчин.</p></div><div><strong>Холбоос</strong><a href="#/products">Бүтээгдэхүүн</a><a href="#/nutrition">Шим тэжээлийн тооцоолуур</a><a href="#/recipes">Жорын сан</a></div><div><strong>Холбоо барих</strong><span>Улаанбаатар хот</span><span>info@suunzam.example</span><span>Даваа–Бямба · 09:00–20:00</span></div><div class="footer-bottom">© ${new Date().getFullYear()} · ${t("footer.rights")} · ${t("footer.demo")}</div></div></footer>`;
}
