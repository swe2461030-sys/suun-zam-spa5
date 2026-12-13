import { renderHomePage } from "./pages/homePage.js";
import { renderProductsPage } from "./pages/productsPage.js";
import { renderProductDetailPage } from "./pages/productDetailPage.js";
import { renderCartPage } from "./pages/cartPage.js";
import { renderAboutPage } from "./pages/aboutPage.js";
import { renderContactPage } from "./pages/contactPage.js";
import { renderNutritionPage } from "./pages/nutritionPage.js";
import { renderTraditionPage } from "./pages/traditionPage.js";
import { renderRecipesPage } from "./pages/recipesPage.js";
import { renderNotFoundPage } from "./pages/notFoundPage.js";

export const routes = {
  "#/home": renderHomePage,
  "#/products": renderProductsPage,     // #/products/cheese
  "#/product": renderProductDetailPage, // #/product/aaruul
  "#/cart": renderCartPage,
  "#/about": renderAboutPage,
  "#/contact": renderContactPage,
  "#/nutrition": renderNutritionPage,
  "#/tradition": renderTraditionPage,
  "#/recipes": renderRecipesPage,
  "#/404": renderNotFoundPage,
};
