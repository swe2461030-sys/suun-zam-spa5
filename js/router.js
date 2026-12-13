// Hash router: "#/product/airag" → key "#/product", param "airag"
export function initRouter(routes) {
  function renderRoute() {
    const hash = window.location.hash || "#/home";
    const parts = hash.slice(2).split("/");
    const key = "#/" + parts[0];
    const param = decodeURIComponent(parts[1] || "");
    const handler = routes[key];
    // handler false буцаавал (жишээ нь бүтээгдэхүүн олдсонгүй) 404 харуулна
    if (!handler || handler(param) === false) routes["#/404"]();
    window.scrollTo(0, 0);
  }
  window.addEventListener("load", renderRoute);
  window.addEventListener("hashchange", renderRoute);
  window.addEventListener("languagechange", renderRoute); // хэл солиход дахин зурна
}
