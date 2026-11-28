// main.js — one job: state, hash routing, and wiring the toolbar to the views.
import { deals, categories, stores, discount, saved, CHECKED_AT } from "./data.js";
import { statsHtml, gridHtml, detailHtml } from "./views.js";

const app = document.getElementById("app");
const q = document.getElementById("q");
const fCat = document.getElementById("f-cat");
const fStore = document.getElementById("f-store");
const fDisc = document.getElementById("f-disc");
const fVerdict = document.getElementById("f-verdict");
const fSort = document.getElementById("f-sort");
const chips = document.getElementById("chips");

document.getElementById("checked-line").textContent =
  `All ${deals.length} prices checked ${new Date(CHECKED_AT).toISOString().slice(0, 16).replace("T", " ")} UTC, 28 Nov 2026.`;
document.getElementById("stats").innerHTML = statsHtml();

for (const c of categories) fCat.add(new Option(c, c));
for (const s of stores) fStore.add(new Option(s, s));

let activeChip = "";
for (const c of categories) {
  const b = document.createElement("button");
  b.className = "chip";
  b.textContent = c;
  b.onclick = () => {
    activeChip = activeChip === c ? "" : c;
    fCat.value = activeChip;
    document.querySelectorAll(".chip").forEach((x) => x.classList.toggle("on", x.textContent === activeChip));
    render();
  };
  chips.appendChild(b);
}

const VERDICT_RANK = { "NEW LOW": 0, STRONG: 1, ROUTINE: 2 };

function filtered() {
  const needle = q.value.trim().toLowerCase();
  const cat = fCat.value, store = fStore.value;
  const minDisc = fDisc.value ? +fDisc.value : 0;
  const verdict = fVerdict.value;
  let list = deals.filter((d) => {
    if (needle && !(d.title + " " + d.store + " " + d.category).toLowerCase().includes(needle)) return false;
    if (cat && d.category !== cat) return false;
    if (store && d.store !== store) return false;
    if (discount(d) < minDisc) return false;
    if (verdict && d.verdict !== verdict) return false;
    return true;
  });
  const sort = fSort.value;
  const by = {
    verdict: (a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || discount(b) - discount(a),
    discount: (a, b) => discount(b) - discount(a),
    saving: (a, b) => saved(b) - saved(a),
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
  }[sort];
  return list.sort(by);
}

function render() {
  const hash = location.hash || "#/";
  const m = hash.match(/^#\/deal\/([\w-]+)/);
  if (m) {
    const d = deals.find((x) => x.id === m[1]);
    app.innerHTML = d ? detailHtml(d) : `<p class="empty">That deal is not on this board.</p>`;
    window.scrollTo(0, 0);
    return;
  }
  const sortLabels = {
    verdict: "sorted by best verdict first",
    discount: "sorted by biggest discount",
    saving: "sorted by biggest saving ($)",
    "price-asc": "sorted by price, low to high",
    "price-desc": "sorted by price, high to low",
  };
  app.innerHTML = gridHtml(filtered(), sortLabels[fSort.value] || "sorted by best verdict first");
}

[q, fCat, fStore, fDisc, fVerdict, fSort].forEach((el) => el.addEventListener("input", render));
window.addEventListener("hashchange", render);

// A hash query presets the filters, so a view can be linked or screenshotted:
//   #/?disc=50&sort=discount   #/?cat=TVs   #/?verdict=NEW+LOW   #/?q=lego
(function presetFromHash() {
  const m = (location.hash || "").match(/\?(.+)$/);
  if (!m) return;
  const p = new URLSearchParams(m[1]);
  if (p.get("q")) q.value = p.get("q");
  if (p.get("cat")) fCat.value = p.get("cat");
  if (p.get("store")) fStore.value = p.get("store");
  if (p.get("disc")) fDisc.value = p.get("disc");
  if (p.get("verdict")) fVerdict.value = p.get("verdict");
  if (p.get("sort")) fSort.value = p.get("sort");
})();
render();
