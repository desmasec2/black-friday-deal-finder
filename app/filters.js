// filters.js — search, filter and sort logic for the deal board.
// Pure functions over the deals array; app.js holds the state and calls these.

import { discountPercent, savingAmount, verdictFor } from "./deal-verdict.js";

export function allCategories(deals) {
  return [...new Set(deals.map((d) => d.category))].sort();
}

export function allStores(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}

export function searchText(deal) {
  return [deal.product, deal.store, deal.category, deal.blurb].join(" ").toLowerCase();
}

export function applyFilters(deals, state) {
  const q = state.query.trim().toLowerCase();
  return deals.filter((deal) => {
    if (state.category !== "All" && deal.category !== state.category) return false;
    if (state.store !== "All" && deal.store !== state.store) return false;
    if (discountPercent(deal) < state.minDiscount) return false;
    if (q && !searchText(deal).includes(q)) return false;
    return true;
  });
}

const SORTERS = {
  verdict: (a, b) => verdictFor(b).rank - verdictFor(a).rank || discountPercent(b) - discountPercent(a),
  discount: (a, b) => discountPercent(b) - discountPercent(a),
  saving: (a, b) => savingAmount(b) - savingAmount(a),
  "price-low": (a, b) => a.salePrice - b.salePrice,
  "price-high": (a, b) => b.salePrice - a.salePrice,
};

export function sortDeals(deals, sortKey) {
  const sorter = SORTERS[sortKey] ?? SORTERS.verdict;
  return [...deals].sort(sorter);
}
