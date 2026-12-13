import { mountNavbar } from "./components/navbar.js";
import { mountFooter } from "./components/footer.js";
import { initRouter } from "./router.js";
import { routes } from "./routes.js";

mountNavbar(document.getElementById("navbar"));
mountFooter(document.getElementById("footer"));
initRouter(routes);

// Хэл солигдоход navbar, footer-ийг дахин угсарна (router өөрөө хуудсыг дахин зурна)
window.addEventListener("languagechange", () => {
  mountNavbar(document.getElementById("navbar"));
  mountFooter(document.getElementById("footer"));
});
