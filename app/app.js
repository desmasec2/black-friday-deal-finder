// app.js — FridayLoot's wiring: toolbar state, hash routing, rendering.
// Routes: "#/" is the searchable board; "#/deal/<slug>" is one deal's page.

import { DEALS, CHECKED_LABEL } from "./deals-data.js";
import { allCategories, allStores, applyFilters, sortDeals } from "./filters.js";
import { detailHtml, gridHtml } from "./render.js";

const state = { query: "", category: "All", store: "All", minDiscount: 0, sort: "verdict" };

const grid = document.getElementById("grid");
const emptyNote = document.getElementById("empty-note");
const board = document.getElementById("board");
const toolbar = document.getElementById("toolbar");
const legend = document.getElementById("verdict-legend");
const detail = document.getElementById("deal-detail");
const resultCount = document.getElementById("result-count");

function buildToolbar() {
  document.getElementById("stat-deals").textContent = String(DEALS.length);
  document.getElementById("stat-stores").textContent = String(allStores(DEALS).length);
  document.getElementById("stat-checked").textContent = CHECKED_LABEL;

  // A filtered view can be linked: ?q=oled&cat=TVs&disc=40&sort=saving
  const params = new URLSearchParams(location.search);
  if (params.get("q")) { state.query = params.get("q"); document.getElementById("q").value = state.query; }
  if (params.get("disc")) { state.minDiscount = Number(params.get("disc")) || 0; document.getElementById("disc-sel").value = String(state.minDiscount); }
  if (params.get("sort")) { state.sort = params.get("sort"); document.getElementById("sort-sel").value = state.sort; }

  const chips = document.getElementById("cat-chips");
  if (params.get("cat") && allCategories(DEALS).includes(params.get("cat"))) state.category = params.get("cat");
  chips.innerHTML = ["All", ...allCategories(DEALS)]
    .map((c) => `<button class="chip" data-cat="${c}" aria-pressed="${c === state.category}">${c}</button>`)
    .join("");
  chips.addEventListener("click", (ev) => {
    const btn = ev.target.closest(".chip");
    if (!btn) return;
    state.category = btn.dataset.cat;
    chips.querySelectorAll(".chip").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    renderBoard();
  });

  const storeSel = document.getElementById("store-sel");
  storeSel.innerHTML = ["All", ...allStores(DEALS)].map((s) => `<option value="${s}">${s === "All" ? "All stores" : s}</option>`).join("");
  if (params.get("store") && allStores(DEALS).includes(params.get("store"))) { state.store = params.get("store"); storeSel.value = state.store; }
  storeSel.addEventListener("change", () => { state.store = storeSel.value; renderBoard(); });

  document.getElementById("disc-sel").addEventListener("change", (ev) => { state.minDiscount = Number(ev.target.value); renderBoard(); });
  document.getElementById("sort-sel").addEventListener("change", (ev) => { state.sort = ev.target.value; renderBoard(); });
  document.getElementById("q").addEventListener("input", (ev) => { state.query = ev.target.value; renderBoard(); });
}

function renderBoard() {
  const shown = sortDeals(applyFilters(DEALS, state), state.sort);
  grid.innerHTML = gridHtml(shown);
  emptyNote.hidden = shown.length > 0;
  resultCount.textContent = shown.length === DEALS.length
    ? `Showing all ${shown.length} checked deals`
    : `Showing ${shown.length} of ${DEALS.length} deals`;
}

function showBoard() {
  detail.hidden = true;
  board.hidden = false;
  toolbar.hidden = false;
  legend.hidden = false;
  renderBoard();
}

function showDetail(slug) {
  const deal = DEALS.find((d) => d.slug === slug);
  if (!deal) { location.hash = "#/"; return; }
  detail.innerHTML = detailHtml(deal);
  detail.hidden = false;
  board.hidden = true;
  toolbar.hidden = true;
  legend.hidden = true;
  window.scrollTo(0, 0);
}

function route() {
  const match = location.hash.match(/^#\/deal\/(.+)$/);
  if (match) showDetail(decodeURIComponent(match[1]));
  else showBoard();
}

buildToolbar();
window.addEventListener("hashchange", route);
route();
