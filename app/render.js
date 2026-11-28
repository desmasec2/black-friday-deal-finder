// render.js — turns deal records into the card grid and the detail page.
// All prices and verdicts are computed here from the deal's own numbers via
// deal-verdict.js, so what a shopper reads always matches the two prices.

import { discountPercent, formatPrice, savingAmount, verdictFor, verdictWhy } from "./deal-verdict.js";

function esc(text) {
  return String(text).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

export function dealCardHtml(deal) {
  const v = verdictFor(deal);
  const pct = discountPercent(deal);
  return `<article class="card">
    <div class="store-line">
      <span class="store-name">${esc(deal.store)}</span>
      <span class="disc-chip">−${pct}%</span>
    </div>
    <h3><a href="#/deal/${esc(deal.slug)}">${esc(deal.product)}</a></h3>
    <p class="cat-line">${esc(deal.category)}</p>
    <div class="price-row">
      <span class="sale-price">${formatPrice(deal.salePrice)}</span>
      <span class="usual-price">${formatPrice(deal.usualPrice)}</span>
    </div>
    <p class="save-line">You save ${formatPrice(savingAmount(deal))}</p>
    <p><span class="badge ${v.css}">${v.label}</span></p>
    <p class="verdict-why">${esc(verdictWhy(deal))}</p>
    <p class="checked-line">Price checked ${esc(deal.checkedAt)} · Source: ${esc(deal.sourceName)}</p>
    <a class="store-link" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} →</a>
  </article>`;
}

export function gridHtml(deals) {
  return deals.map(dealCardHtml).join("");
}

export function detailHtml(deal) {
  const v = verdictFor(deal);
  const pct = discountPercent(deal);
  return `<a class="back-link" href="#/">← All deals</a>
  <article class="detail-card">
    <div class="store-line">
      <span class="store-name">${esc(deal.store)}</span>
      <span class="badge ${v.css}">${v.label}</span>
    </div>
    <h2>${esc(deal.product)}</h2>
    <p class="cat-line">${esc(deal.category)}</p>
    <div class="detail-prices">
      <div class="cell"><span class="k">Sale price</span><span class="v sale">${formatPrice(deal.salePrice)}</span></div>
      <div class="cell"><span class="k">Usual price</span><span class="v">${formatPrice(deal.usualPrice)}</span></div>
      <div class="cell"><span class="k">Discount</span><span class="v">−${pct}%</span></div>
      <div class="cell"><span class="k">You save</span><span class="v">${formatPrice(savingAmount(deal))}</span></div>
    </div>
    <p>${esc(deal.blurb)}</p>
    <p class="detail-note"><strong>Verdict — ${v.label}.</strong> ${esc(verdictWhy(deal))}${deal.note ? " " + esc(deal.note) : ""}</p>
    <a class="store-link" href="${esc(deal.url)}" target="_blank" rel="noopener">See this deal at ${esc(deal.store)} →</a>
    <p class="source-line">Price checked ${esc(deal.checkedAt)} (US Eastern). Read at: ${esc(deal.sourceName)} — ${esc(deal.sourceUrl)}. Black Friday prices change quickly; confirm the live price at the store before buying.</p>
  </article>`;
}
