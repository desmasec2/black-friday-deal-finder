// deal-verdict.js — FridayLoot's honest "is it really a deal?" signal.
//
// The verdict is computed from the deal's own two prices and nothing else:
// the deeper the cut under the usual price, the stronger the verdict. The
// wording stays honest — a small cut is called a routine sale, because that
// is what it is.

export function discountPercent(deal) {
  if (!deal.usualPrice || deal.usualPrice <= 0) return 0;
  return Math.round((1 - deal.salePrice / deal.usualPrice) * 100);
}

export function savingAmount(deal) {
  return Math.max(0, Math.round((deal.usualPrice - deal.salePrice) * 100) / 100);
}

const TIERS = [
  { min: 50, key: "deep", label: "True deal", css: "v-deep" },
  { min: 35, key: "strong", label: "Strong deal", css: "v-strong" },
  { min: 20, key: "fair", label: "Fair deal", css: "v-fair" },
  { min: 0, key: "routine", label: "Routine sale", css: "v-routine" },
];

export function verdictFor(deal) {
  const pct = discountPercent(deal);
  const tier = TIERS.find((t) => pct >= t.min) ?? TIERS[TIERS.length - 1];
  return { ...tier, percent: pct, rank: TIERS.length - TIERS.indexOf(tier) };
}

export function verdictWhy(deal) {
  const pct = discountPercent(deal);
  const save = savingAmount(deal);
  const money = "$" + save.toLocaleString("en-US");
  if (pct >= 50) return `${money} under the usual price — half price or better is as low as this gets all year.`;
  if (pct >= 35) return `${money} under the usual price — a cut well beyond the everyday promo level.`;
  if (pct >= 20) return `${money} under the usual price — a genuine saving, just not a headline one.`;
  return `Only ${money} under the usual price — this size of cut shows up outside Black Friday too.`;
}

export function formatPrice(amount) {
  return "$" + amount.toLocaleString("en-US", { minimumFractionDigits: amount % 1 ? 2 : 0, maximumFractionDigits: 2 });
}
