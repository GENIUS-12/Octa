// Octa add-ons. Load AFTER script.js
(() => {
const byName = n => devices.find(d => d.name === n);
const watch = (el, fn) => new MutationObserver(fn).observe(el, { childList: true, subtree: true });

// Phone images: upload images/1.jpg, images/2.jpg ... (number = device id)
const addImages = () => $("deviceGrid").querySelectorAll(".device-visual").forEach(v => {
  if (v.dataset.done) return;
  v.dataset.done = 1;
  const d = devices.find(x => x.id === Number(v.querySelector("[data-fav]").dataset.fav));
  const img = new Image();
  img.alt = d.name;
  img.onload = () => v.querySelector(".device-placeholder").replaceWith(img);
  img.src = `images/${d.id}.jpg`;
});
watch($("deviceGrid"), addImages);

// Highlight differences
$("comparisonTable").insertAdjacentHTML("beforebegin",
  '<label class="diff-toggle"><input type="checkbox" id="diffOn"> Highlight differences</label>');
$("diffOn").onchange = e => $("comparisonTable").classList.toggle("show-diff", e.target.checked);
const markDiff = () => $("comparisonTable").querySelectorAll("tbody tr").forEach(r => {
  const vals = [...r.cells].slice(1).map(c => c.textContent);
  r.classList.toggle("diff", new Set(vals).size > 1);
});
watch($("comparisonTable"), markDiff);

// Score bars and share button in the specs popup
watch($("modalContent"), () => {
  const h = $("modalContent").querySelector(".detail-top h2");
  if (!h || $("modalContent").querySelector(".scores")) return;
  const d = byName(h.textContent);
  const bars = [["Camera", d.cameraScore], ["Battery", d.batteryScore], ["Display", d.displayScore]]
    .map(([k, v]) => `<div><span>${k}</span><meter min="0" max="100" value="${v}"></meter><b>${v}</b></div>`).join("");
  $("modalContent").querySelector(".detail-top").insertAdjacentHTML("afterend",
    `<div class="scores">${bars}<small class="muted">Demo scores</small><button class="outline">Share this phone</button></div>`);
  $("modalContent").querySelector(".scores button").onclick = async () => {
    const url = location.origin + location.pathname + "#phone-" + d.id;
    try {
      if (navigator.share) await navigator.share({ title: d.name, url });
      else { await navigator.clipboard.writeText(url); toast("Link copied"); }
    } catch (e) {}
  };
});

// Device finder with a top match and the reason
$("findDevices").onclick = () => {
  const p = $("priority").value, net = $("finderNetwork").value;
  const key = { camera: "cameraScore", battery: "batteryScore", display: "displayScore" }[p] || "score";
  const list = devices.filter(d => d.price <= Number($("budget").value) && (net === "all" || d.network === net))
    .sort((a, b) => b[key] - a[key]).slice(0, 5);
  const label = key === "score" ? "overall" : p;
  $("finderResults").innerHTML = list.length
    ? `<p class="best">Best match: <b>${list[0].name}</b>, with the highest ${label} demo score (${list[0][key]}/100) in your budget and network.</p>` +
      list.map(d => `<button class="finder-chip" data-view="${d.id}">${d.name} · ${money(d.price)}</button>`).join("")
    : '<p class="muted">No phones match. Try a higher budget or any network.</p>';
};

// Readable articles
const articles = [
  "Check battery health, screen burn-in, cameras, speakers and charging port. Confirm the IMEI is not blacklisted and that the seller has signed out of their Apple or Google account.",
  "A 5G phone only works well if it supports the bands your network uses. Check the exact model number, since versions sold in different countries can support different bands.",
  "AMOLED pixels make their own light, giving deep blacks and strong contrast. LCD uses a backlight and is often cheaper. Refresh rate (60Hz or 120Hz) controls how smooth scrolling looks."
];
document.querySelectorAll(".news-card").forEach((c, i) => {
  c.tabIndex = 0;
  const open = () => {
    $("modalContent").innerHTML = `<h2>${c.querySelector("h3").textContent}</h2><p>${articles[i]}</p>`;
    $("deviceModal").classList.remove("hidden");
  };
  c.onclick = open;
  c.onkeydown = e => { if (e.key === "Enter") open(); };
});

// Light / dark mode
const themeBtn = document.createElement("button");
themeBtn.className = "icon-btn";
themeBtn.setAttribute("aria-label", "Switch light or dark mode");
document.querySelector(".header-actions").prepend(themeBtn);
const setTheme = light => {
  document.body.classList.toggle("light", light);
  themeBtn.textContent = light ? "🌙" : "☀️";
  localStorage.setItem("octatech-theme", light ? "light" : "dark");
};
themeBtn.onclick = () => setTheme(!document.body.classList.contains("light"));
setTheme(localStorage.getItem("octatech-theme") === "light");

// Remember comparisons
try {
  compareIds = JSON.parse(localStorage.getItem("octatech-compare") || "[]")
    .filter(id => devices.some(d => d.id === id));
} catch (e) {}
watch($("compareCount"), () => localStorage.setItem("octatech-compare", JSON.stringify(compareIds)));
render();
renderComparison();

// Open shared links
const openShared = () => {
  const m = location.hash.match(/^#phone-(\d+)$/);
  if (m) openDetail(Number(m[1]));
};
addEventListener("hashchange", openShared);
openShared();

// Installable and offline
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
})();
// Show more button
(() => {
  const step = 8;
  let limit = step, lastFilters = "";
  const more = document.createElement("button");
  more.className = "outline";
  more.style.cssText = "display:block;margin:24px auto 0";
  $("deviceGrid").after(more);

  const apply = () => {
    const filters = ["deviceSearch", "brandFilter", "networkFilter", "priceFilter", "sortSelect"]
      .map(id => $(id).value).join() + category + onlyFavorites;
    if (filters !== lastFilters) { limit = step; lastFilters = filters; }

    const cards = [...$("deviceGrid").children];
    cards.forEach((c, i) => c.style.display = i < limit ? "" : "none");

    const left = cards.length - limit;
    more.hidden = left <= 0;
    more.textContent = `Show more (${left} left)`;
    $("resultCount").textContent = `Showing ${Math.min(limit, cards.length)} of ${cards.length} devices`;
  };

  more.onclick = () => { limit += step; apply(); };
  new MutationObserver(apply).observe($("deviceGrid"), { childList: true });
  apply();
})();
