import { products, categories } from "../data/products.js";
import { getCurrentLanguage } from "../i18n/i18n.js";

// {mn, en} объектоос идэвхтэй хэлний утгыг авна
export const tr = (obj) => obj[getCurrentLanguage()] ?? obj.mn;

export const getCategories = () => categories;
export const getCategory = (id) => categories.find((c) => c.id === id);
export const getProduct = (id) => products.find((p) => p.id === id);

export function findProducts({ cat = "", query = "" } = {}) {
  const q = query.trim().toLowerCase();
  return products.filter(
    (p) =>
      (!cat || p.cat === cat) &&
      (!q || p.name.mn.toLowerCase().includes(q) || p.name.en.toLowerCase().includes(q))
  );
}
