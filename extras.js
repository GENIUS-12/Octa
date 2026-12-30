// Stage 3: share saved phones, smarter finder, keyboard search. Load LAST
(() => {
// 1. Share saved phones on WhatsApp
const share = document.createElement("button");
share.className = "text-btn";
share.textContent = "Share saved on WhatsApp";
$("favoritesOnly").after(share);
const updateShare = () => share.hidden = !devices.some(d => favorites.includes(d.id));
new MutationObserver(updateShare).observe($("deviceGrid"), { childList: true });
updateShare();
share.onclick = () => {
  const base = location.origin + location.pathname;
  const list = devices.filter(d => favorites.includes(d.id))
    .map(d => `${d.name}, about ${money(d.price)} (demo price)\n${base}#phone-${d.id}`).join("\n\n");
  window.open("https://wa.me/?text=" + encodeURIComponent("My phone shortlist:\n\n" + list), "_blank", "noopener");
};

// 2. Finder: brand choice, top 3 and reasons
const brand = document.createElement("label");
brand.innerHTML = 'Brand<select id="finderBrand"><option value="all">Any</option>' +
  [...new Set(devices.map(d => d.brand))].sort().map(b => `<option>${b}</option>`).join("") + "</select>";
$("findDevices").before(brand);
document.head.insertAdjacentHTML("beforeend",
  "<style>@media (min-width:651px){.finder-panel{grid-template-columns:repeat(2,1fr)}}.why{width:100%;display:grid;gap:8px}.why button{text-align:left}.why small{display:block;color:var(--muted)}</style>");

$("findDevices").onclick = () => {
  const p = $("priority").value, net = $("finderNetwork").value, b = $("finderBrand").value;
  const max = Number($("budget").value);
  const key = { camera: "cameraScore", battery: "batteryScore", display: "displayScore" }[p] || "score";
  const list = devices.filter(d => d.price <= max && (net === "all" || d.network === net) && (b === "all" || d.brand === b))
    .sort((x, y) => y[key] - x[key] || x.price - y.price).slice(0, 3);
  const why = (d, i) => [
    `${key === "score" ? "Overall" : p} demo score ${d[key]}/100`,
    max < 99999999 ? `${money(max - d.price)} under budget` : money(d.price),
    i > 0 && d.price < list[0].price ? `${money(list[0].price - d.price)} cheaper than the top pick` : ""
  ].filter(Boolean).join(" · ");
  $("finderResults").innerHTML = list.length
    ? '<div class="why">' + list.map((d, i) =>
        `<button class="finder-chip" data-view="${d.id}"><b>${i + 1}. ${d.name}</b><small>${why(d, i)}</small></button>`).join("") + "</div>"
    : '<p class="muted">No phones match. Try a higher budget or any brand.</p>';
};

// 3. Keyboard search and suggestions
document.body.insertAdjacentHTML("beforeend",
  '<datalist id="phoneNames">' + devices.map(d => `<option value="${d.name}">`).join("") + "</datalist>");
$("heroSearch").setAttribute("list", "phoneNames");
addEventListener("keydown", e => {
  if (e.key === "Escape") $("deviceModal").classList.add("hidden");
  if (e.key === "/" && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) {
    e.preventDefault();
    $("heroSearch").focus();
  }
});
})();
