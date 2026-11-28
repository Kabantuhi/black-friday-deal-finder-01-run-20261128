// views.js — one job: turn deals into HTML. No data fetching, no routing.
import { deals, discount, saved, totalSaved, newLows, groupDeals } from "./data.js";

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function pill(v) {
  const cls = v === "NEW LOW" ? "newlow" : v === "STRONG" ? "strong" : "routine";
  return `<span class="pill ${cls}">${v}</span>`;
}

function checkedLine(d) {
  const t = new Date(d.checked);
  const s = t.toISOString().slice(0, 16).replace("T", " ") + " UTC";
  return `Checked ${s} · ${d.source}`;
}

export function statsHtml() {
  const cats = new Set(deals.map((d) => d.category)).size;
  const stores = new Set(deals.map((d) => d.store)).size;
  return `
    <div class="stat"><b>${deals.length}</b><span>verified deals</span></div>
    <div class="stat"><b>${stores}</b><span>stores</span></div>
    <div class="stat"><b>${cats}</b><span>categories</span></div>
    <div class="stat"><b>${newLows()}</b><span>new all-time lows</span></div>
    <div class="stat"><b>${money(totalSaved())}</b><span>total savings if you bought one of each</span></div>`;
}

export function cardHtml(d) {
  const others = groupDeals(d.group).filter((x) => x.id !== d.id);
  const compare = others.length
    ? `<p class="compare-note">Also at ${others.map((o) => `${o.store} ${money(o.price)}`).join(" · ")} — compare on the deal page.</p>`
    : "";
  return `<article class="card">
    <div>${pill(d.verdict)} <span class="meta">· ${d.category}</span></div>
    <h3><a href="#/deal/${d.id}">${d.title}</a></h3>
    <p class="meta"><span class="store">${d.store}</span></p>
    <div class="price-row">
      <span class="price">${money(d.price)}</span>
      <span class="was">${money(d.was)}</span>
      <span class="off">−${discount(d)}%</span>
    </div>
    <p class="save">You save ${money(saved(d))}</p>
    <p class="why">${d.why}</p>
    ${compare}
    <p class="src">${checkedLine(d)}</p>
    <div class="actions">
      <a class="btn" href="${d.url}" target="_blank" rel="noopener">View at ${d.store} →</a>
      <a class="btn ghost" href="#/deal/${d.id}">Details</a>
    </div>
  </article>`;
}

export function gridHtml(list, sortLabel) {
  if (!list.length) return `<p class="empty">No deals match those filters. Try clearing the search or lowering the discount.</p>`;
  return `<p class="count">Showing <b>${list.length}</b> of ${deals.length} deals — ${sortLabel}.</p>
  <div class="grid">${list.map(cardHtml).join("")}</div>`;
}

export function detailHtml(d) {
  const group = groupDeals(d.group).slice().sort((a, b) => a.price - b.price);
  const rows = group.map((g, i) => `<tr class="${i === 0 ? "best" : ""}">
      <td>${g.store}${i === 0 ? " — cheapest" : ""}</td>
      <td>${money(g.price)}</td>
      <td>${money(g.was)}</td>
      <td>−${discount(g)}%</td>
      <td><a href="${g.url}" target="_blank" rel="noopener">Open at ${g.store} →</a></td>
    </tr>`).join("");
  const compare = group.length > 1 ? `
    <h3>Same product, every store's price</h3>
    <table class="compare">
      <tr><th>Store</th><th>Sale price</th><th>Usual price</th><th>Discount</th><th>Link</th></tr>
      ${rows}
    </table>
    <p class="fact">Best price: <b>${group[0].store} at ${money(group[0].price)}</b> — ${money(group[group.length - 1].price - group[0].price)} less than the dearest store.</p>`
    : "";
  return `<a class="back" href="#/">← Back to all ${deals.length} deals</a>
  <article class="detail">
    <div>${pill(d.verdict)} <span class="meta">· ${d.category}</span></div>
    <h2>${d.title}</h2>
    <p class="meta"><span class="store">${d.store}</span></p>
    <div class="price-row">
      <span class="price">${money(d.price)}</span>
      <span class="was">${money(d.was)}</span>
      <span class="off">−${discount(d)}%</span>
    </div>
    <p class="save">You save ${money(saved(d))}</p>
    <p><strong>Is it really a deal?</strong> ${d.why}</p>
    <p class="fact"><b>Checked:</b> ${new Date(d.checked).toISOString().slice(0, 16).replace("T", " ")} UTC</p>
    <p class="fact"><b>Source:</b> ${d.source}</p>
    <p class="fact"><b>Usual price:</b> ${money(d.was)} — the store's list price before this sale.</p>
    ${compare}
    <div class="actions"><a class="btn" href="${d.url}" target="_blank" rel="noopener">View at ${d.store} →</a></div>
  </article>`;
}
