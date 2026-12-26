const devices = [
{
  id:1, brand:"Apple", name:"iPhone 16 Pro Max", type:"Flagship",
  price:2450000, year:2024, network:"5G",
  chip:"Apple A18 Pro", display:"6.9-inch LTPO Super Retina XDR OLED",
  resolution:"1320 × 2868 pixels", refresh:"120Hz", ram:"8GB",
  storage:"256GB / 512GB / 1TB",
  rear:"48MP main + 48MP ultrawide + 12MP 5x telephoto",
  front:"12MP", video:"4K up to 120fps", battery:"4685mAh (approx.)",
  charging:"Wired / MagSafe wireless", os:"iOS 18", water:"IP68",
  weight:"227g", build:"Glass front/back, titanium frame",
  usb:"USB-C 3", wifi:"Wi-Fi 7", bluetooth:"5.3", nfc:"Yes",
  sensors:"Face ID, accelerometer, gyro, compass, barometer",
  audio:"Stereo speakers", score:96, cameraScore:95,
  batteryScore:82, displayScore:97
},
{
  id:2, brand:"Samsung", name:"Galaxy S25 Ultra", type:"Flagship",
  price:2200000, year:2025, network:"5G",
  chip:"Snapdragon 8 Elite", display:"6.9-inch Dynamic LTPO AMOLED 2X",
  resolution:"1440 × 3120 pixels", refresh:"120Hz", ram:"12GB",
  storage:"256GB / 512GB / 1TB",
  rear:"200MP main + 50MP ultrawide + 10MP 3x + 50MP 5x",
  front:"12MP", video:"8K recording", battery:"5000mAh",
  charging:"45W wired / 15W wireless", os:"Android 15, One UI 7",
  water:"IP68", weight:"218g", build:"Glass, titanium frame",
  usb:"USB-C", wifi:"Wi-Fi 7", bluetooth:"5.4", nfc:"Yes",
  sensors:"Ultrasonic fingerprint, accelerometer, gyro, compass",
  audio:"Stereo speakers", score:98, cameraScore:98,
  batteryScore:88, displayScore:98
},
{
  id:3, brand:"Google", name:"Pixel 9 Pro", type:"Flagship",
  price:1650000, year:2024, network:"5G",
  chip:"Google Tensor G4", display:"6.3-inch LTPO OLED",
  resolution:"1280 × 2856 pixels", refresh:"120Hz", ram:"16GB",
  storage:"128GB / 256GB / 512GB / 1TB",
  rear:"50MP main + 48MP ultrawide + 48MP telephoto",
  front:"42MP", video:"4K recording", battery:"4700mAh",
  charging:"27W wired / wireless", os:"Android 14 (upgradable)",
  water:"IP68", weight:"199g", build:"Glass, aluminium frame",
  usb:"USB-C", wifi:"Wi-Fi 7", bluetooth:"5.3", nfc:"Yes",
  sensors:"Fingerprint, accelerometer, gyro, compass",
  audio:"Stereo speakers", score:93, cameraScore:97,
  batteryScore:84, displayScore:94
},
{
  id:4, brand:"Samsung", name:"Galaxy A56 5G", type:"Mid-range",
  price:620000, year:2025, network:"5G",
  chip:"Exynos 1580", display:"6.7-inch Super AMOLED",
  resolution:"1080 × 2340 pixels", refresh:"120Hz",
  ram:"8GB / 12GB", storage:"128GB / 256GB",
  rear:"50MP main + 12MP ultrawide + 5MP macro",
  front:"12MP", video:"4K recording", battery:"5000mAh",
  charging:"45W wired", os:"Android 15, One UI 7",
  water:"IP67", weight:"198g", build:"Glass, aluminium frame",
  usb:"USB-C", wifi:"Wi-Fi 6", bluetooth:"5.3", nfc:"Yes",
  sensors:"Optical fingerprint, accelerometer, gyro",
  audio:"Stereo speakers", score:82, cameraScore:80,
  batteryScore:90, displayScore:88
},
{
  id:5, brand:"Xiaomi", name:"Redmi Note 14 Pro+ 5G",
  type:"Mid-range", price:580000, year:2025, network:"5G",
  chip:"Snapdragon 7s Gen 3", display:"6.67-inch AMOLED",
  resolution:"1220 × 2712 pixels", refresh:"120Hz",
  ram:"8GB / 12GB", storage:"256GB / 512GB",
  rear:"200MP main + 8MP ultrawide + 2MP macro",
  front:"20MP", video:"4K recording", battery:"5110mAh",
  charging:"120W wired", os:"Android 14, HyperOS",
  water:"IP68/IP69", weight:"205g", build:"Glass, plastic frame",
  usb:"USB-C", wifi:"Wi-Fi 6", bluetooth:"5.4",
  nfc:"Yes (market dependent)",
  sensors:"Fingerprint, accelerometer, gyro, compass",
  audio:"Stereo speakers", score:85, cameraScore:86,
  batteryScore:94, displayScore:89
},
{
  id:6, brand:"Tecno", name:"Camon 30 Premier 5G",
  type:"Mid-range", price:490000, year:2024, network:"5G",
  chip:"MediaTek Dimensity 8200 Ultimate",
  display:"6.77-inch LTPO AMOLED",
  resolution:"1264 × 2780 pixels", refresh:"120Hz",
  ram:"12GB", storage:"512GB",
  rear:"50MP main + 50MP ultrawide + 50MP periscope telephoto",
  front:"50MP", video:"4K recording", battery:"5000mAh",
  charging:"70W wired", os:"Android 14, HiOS",
  water:"IP54", weight:"210g", build:"Glass back, plastic frame",
  usb:"USB-C", wifi:"Wi-Fi 6", bluetooth:"5.3",
  nfc:"Market dependent",
  sensors:"Fingerprint, accelerometer, gyro",
  audio:"Stereo speakers", score:84, cameraScore:89,
  batteryScore:88, displayScore:91
},
{
  id:7, brand:"Infinix", name:"Note 40 Pro", type:"Budget",
  price:310000, year:2024, network:"4G",
  chip:"MediaTek Helio G99 Ultimate",
  display:"6.78-inch AMOLED",
  resolution:"1080 × 2436 pixels", refresh:"120Hz",
  ram:"8GB", storage:"256GB",
  rear:"108MP main + 2MP + 2MP", front:"32MP",
  video:"1440p recording", battery:"5000mAh",
  charging:"70W wired / 20W wireless MagCharge",
  os:"Android 14, XOS 14", water:"IP54", weight:"190g",
  build:"Glass front, plastic frame", usb:"USB-C",
  wifi:"Wi-Fi 5", bluetooth:"5.2",
  nfc:"Yes (market dependent)",
  sensors:"Fingerprint, accelerometer, gyro",
  audio:"Stereo JBL speakers", score:75, cameraScore:76,
  batteryScore:88, displayScore:86
},
{
  id:8, brand:"Apple", name:"iPhone 15", type:"Mid-range",
  price:1050000, year:2023, network:"5G",
  chip:"Apple A16 Bionic",
  display:"6.1-inch Super Retina XDR OLED",
  resolution:"1179 × 2556 pixels", refresh:"60Hz",
  ram:"6GB", storage:"128GB / 256GB / 512GB",
  rear:"48MP main + 12MP ultrawide", front:"12MP",
  video:"4K recording", battery:"3349mAh (approx.)",
  charging:"Wired / MagSafe wireless",
  os:"iOS 17 (upgradable)", water:"IP68", weight:"171g",
  build:"Glass, aluminium frame", usb:"USB-C 2",
  wifi:"Wi-Fi 6", bluetooth:"5.3", nfc:"Yes",
  sensors:"Face ID, accelerometer, gyro, compass",
  audio:"Stereo speakers", score:86, cameraScore:88,
  batteryScore:76, displayScore:85
},
{
  id:9, brand:"Xiaomi", name:"Redmi 14C", type:"Budget",
  price:155000, year:2024, network:"4G",
  chip:"MediaTek Helio G81 Ultra",
  display:"6.88-inch IPS LCD",
  resolution:"720 × 1640 pixels", refresh:"120Hz",
  ram:"4GB / 6GB / 8GB", storage:"128GB / 256GB",
  rear:"50MP main + auxiliary lens", front:"13MP",
  video:"1080p recording", battery:"5160mAh",
  charging:"18W wired", os:"Android 14, HyperOS",
  water:"Not specified", weight:"204g",
  build:"Glass front, plastic frame", usb:"USB-C",
  wifi:"Wi-Fi 5", bluetooth:"5.4",
  nfc:"Market dependent",
  sensors:"Fingerprint, accelerometer, compass",
  audio:"3.5mm jack, loudspeaker", score:65,
  cameraScore:64, batteryScore:91, displayScore:66
}
];

const $ = id => document.getElementById(id);

let category = "All";
let favorites = JSON.parse(localStorage.getItem("octatech-favs") || "[]");
let compareIds = [];
let onlyFavorites = false;

const money = n => "₦" + n.toLocaleString("en-NG");

const toast = msg => {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 1800);
};

function brands() {
  const list = [...new Set(devices.map(d => d.brand))].sort();

  $("brandFilter").innerHTML =
    '<option value="all">All brands</option>' +
    list.map(b => `<option>${b}</option>`).join("");
}

function filteredDevices() {
  const q = $("deviceSearch").value.toLowerCase();
  const brand = $("brandFilter").value;
  const net = $("networkFilter").value;
  const price = $("priceFilter").value;

  let arr = devices.filter(d =>
    (category === "All" || d.type === category) &&
    (brand === "all" || d.brand === brand) &&
    (net === "all" || d.network === net) &&
    (!onlyFavorites || favorites.includes(d.id)) &&
    (!q || [d.name, d.brand, d.chip, d.type]
      .join(" ").toLowerCase().includes(q)) &&
    (
      price === "all" ||
      (price === "under500" && d.price < 500000) ||
      (price === "500to1m" && d.price >= 500000 && d.price <= 1000000) ||
      (price === "over1m" && d.price > 1000000)
    )
  );

  const sort = $("sortSelect").value;

  arr.sort((a, b) =>
    sort === "newest" ? b.year - a.year :
    sort === "priceLow" ? a.price - b.price :
    sort === "priceHigh" ? b.price - a.price :
    sort === "name" ? a.name.localeCompare(b.name) :
    b.score - a.score
  );

  return arr;
}

function render() {
  const arr = filteredDevices();

  $("deviceTotal").textContent = devices.length;
  $("resultCount").textContent =
    `Showing ${arr.length} device${arr.length === 1 ? "" : "s"}`;

  $("deviceGrid").innerHTML = arr.map(d => `
    <article class="device-card">
      <div class="device-visual">
        <button class="heart ${favorites.includes(d.id) ? "saved" : ""}"
          data-fav="${d.id}" aria-label="Save ${d.name}">
          ${favorites.includes(d.id) ? "♥" : "♡"}
        </button>
        <div class="device-placeholder">${d.brand.toUpperCase()}</div>
      </div>

      <div class="device-info">
        <span class="muted">${d.brand} · ${d.type} · ${d.year}</span>
        <h3>${d.name}</h3>
        <p class="muted">
          ${d.display.split(" ").slice(0, 4).join(" ")} · ${d.chip}
        </p>
        <div class="device-price">
          ${money(d.price)} <span class="muted">est.</span>
        </div>

        <div class="card-actions">
          <button class="view-btn" data-view="${d.id}">Full specs</button>
          <button class="compare-btn ${compareIds.includes(d.id) ? "added" : ""}"
            data-compare="${d.id}">
            ${compareIds.includes(d.id) ? "Added ✓" : "Compare +"}
          </button>
        </div>
      </div>
    </article>
  `).join("");

  $("emptyState").classList.toggle("hidden", arr.length !== 0);
  $("compareCount").textContent = compareIds.length;

  renderCompareSelectors();
}

function toggleFav(id) {
  favorites = favorites.includes(id)
    ? favorites.filter(x => x !== id)
    : [...favorites, id];

  localStorage.setItem("octatech-favs", JSON.stringify(favorites));
  render();
}

function toggleCompare(id) {
  if (compareIds.includes(id)) {
    compareIds = compareIds.filter(x => x !== id);
  } else if (compareIds.length < 3) {
    compareIds.push(id);
  } else {
    return toast("You can compare up to 3 devices.");
  }

  render();
  renderComparison();
}

function renderCompareSelectors() {
  $("compareSelectors").innerHTML = [0, 1, 2].map(n => `
    <select data-slot="${n}">
      <option value="">Choose device ${n + 1}</option>
      ${devices.map(d => `
        <option value="${d.id}" ${compareIds[n] === d.id ? "selected" : ""}>
          ${d.brand} ${d.name}
        </option>
      `).join("")}
    </select>
  `).join("");
}

const specs = [
  ["Network", "network"],
  ["Dimensions / weight", "weight"],
  ["Build", "build"],
  ["Display", "display"],
  ["Resolution", "resolution"],
  ["Refresh rate", "refresh"],
  ["Chipset", "chip"],
  ["Operating system", "os"],
  ["RAM", "ram"],
  ["Storage", "storage"],
  ["Rear cameras", "rear"],
  ["Front camera", "front"],
  ["Video", "video"],
  ["Battery", "battery"],
  ["Charging", "charging"],
  ["Water resistance", "water"],
  ["USB", "usb"],
  ["Wi-Fi", "wifi"],
  ["Bluetooth", "bluetooth"],
  ["NFC", "nfc"],
  ["Sensors", "sensors"],
  ["Audio", "audio"]
];

function renderComparison() {
  const chosen = compareIds
    .map(id => devices.find(d => d.id === id))
    .filter(Boolean);

  if (!chosen.length) {
    $("comparisonTable").innerHTML =
      '<p class="muted">Choose devices above to see their specifications side by side.</p>';
    return;
  }

  $("comparisonTable").innerHTML = `
    <table class="spec-table">
      <thead>
        <tr>
          <th>Specification</th>
          ${chosen.map(d => `<th>${d.name}</th>`).join("")}
        </tr>
      </thead>
      <tbody>
        ${
          [
            ["Estimated price", "price", d => money(d.price)],
            ...specs.map(([label, key]) => [label, key, d => d[key]])
          ].map(([label, key, fn]) => `
            <tr>
              <td>${label}</td>
              ${chosen.map(d => `<td>${fn(d) || "—"}</td>`).join("")}
            </tr>
          `).join("")
        }
      </tbody>
    </table>
  `;
}

function openDetail(id, tab = "Overview") {
  const d = devices.find(x => x.id === id);
  if (!d) return;

  const groups = {
    Overview: [
      ["Launch year", d.year],
      ["Network", d.network],
      ["Dimensions / weight", d.weight],
      ["Build", d.build],
      ["Water resistance", d.water]
    ],
    Display: [
      ["Display", d.display],
      ["Resolution", d.resolution],
      ["Refresh rate", d.refresh]
    ],
    Platform: [
      ["Chipset", d.chip],
      ["Operating system", d.os],
      ["RAM", d.ram],
      ["Storage", d.storage]
    ],
    Camera: [
      ["Rear cameras", d.rear],
      ["Front camera", d.front],
      ["Video", d.video]
    ],
    Battery: [
      ["Capacity", d.battery],
      ["Charging", d.charging]
    ],
    Connectivity: [
      ["USB", d.usb],
      ["Wi-Fi", d.wifi],
      ["Bluetooth", d.bluetooth],
      ["NFC", d.nfc],
      ["Sensors", d.sensors],
      ["Audio", d.audio]
    ]
  };

  $("modalContent").innerHTML = `
    <div class="detail-top">
      <div class="detail-art">${d.brand.toUpperCase()}</div>
      <div>
        <p class="eyebrow">${d.brand} · ${d.type}</p>
        <h2>${d.name}</h2>
        <p class="detail-price">
          ${money(d.price)}
          <span class="muted">estimated demo price</span>
        </p>
        <p class="muted">Overall demo score: ${d.score}/100</p>
        <button class="outline" id="detailCompare">＋ Add to comparison</button>
      </div>
    </div>

    <div class="detail-tabs">
      ${Object.keys(groups).map(g => `
        <button data-tab="${g}" class="${g === tab ? "active" : ""}">
          ${g}
        </button>
      `).join("")}
    </div>

    <table class="detail-table">
      ${groups[tab].map(([k, v]) => `
        <tr><td>${k}</td><td>${v}</td></tr>
      `).join("")}
    </table>
  `;

  $("deviceModal").classList.remove("hidden");

  $("detailCompare").onclick = () => toggleCompare(id);

  $("modalContent").querySelectorAll("[data-tab]").forEach(b => {
    b.onclick = () => openDetail(id, b.dataset.tab);
  });
}

function finder() {
  const max = Number($("budget").value);
  const priority = $("priority").value;
  const net = $("finderNetwork").value;

  let arr = devices.filter(d =>
    d.price <= max &&
    (net === "all" || d.network === net)
  );

  if (priority === "camera")
    arr.sort((a, b) => b.cameraScore - a.cameraScore);

  if (priority === "battery")
    arr.sort((a, b) => b.batteryScore - a.batteryScore);

  if (priority === "performance")
    arr.sort((a, b) => b.score - a.score);

  if (priority === "display")
    arr.sort((a, b) => b.displayScore - a.displayScore);

  $("finderResults").innerHTML = arr.length
    ? arr.slice(0, 5).map(d => `
        <button class="finder-chip" data-view="${d.id}">
          ${d.name} · ${money(d.price)}
        </button>
      `).join("")
    : '<p class="muted">No matching devices in this demo database.</p>';
}

// Device cards
$("deviceGrid").addEventListener("click", e => {
  const f = e.target.closest("[data-fav]");
  const v = e.target.closest("[data-view]");
  const c = e.target.closest("[data-compare]");

  if (f) toggleFav(Number(f.dataset.fav));
  if (v) openDetail(Number(v.dataset.view));
  if (c) toggleCompare(Number(c.dataset.compare));
});

// Finder results
$("finderResults").addEventListener("click", e => {
  const v = e.target.closest("[data-view]");
  if (v) openDetail(Number(v.dataset.view));
});

// Comparison selectors
$("compareSelectors").addEventListener("change", e => {
  if (!e.target.matches("[data-slot]")) return;

  const slot = Number(e.target.dataset.slot);
  const id = Number(e.target.value) || null;

  const next = [...compareIds];
  next[slot] = id;

  compareIds = [...new Set(next.filter(Boolean))].slice(0, 3);

  render();
  renderComparison();
});

// Category buttons
$("categoryPills").addEventListener("click", e => {
  const b = e.target.closest("[data-category]");
  if (!b) return;

  category = b.dataset.category;

  document.querySelectorAll("[data-category]").forEach(x => {
    x.classList.toggle("selected", x === b);
  });

  render();
});

// Search and filters
[
  "deviceSearch",
  "brandFilter",
  "networkFilter",
  "priceFilter",
  "sortSelect"
].forEach(id => {
  $(id).addEventListener(
    id === "deviceSearch" ? "input" : "change",
    render
  );
});

// Reset filters
$("clearFilters").onclick = () => {
  $("deviceSearch").value = "";
  $("brandFilter").value = "all";
  $("networkFilter").value = "all";
  $("priceFilter").value = "all";

  category = "All";
  onlyFavorites = false;

  document.querySelectorAll("[data-category]").forEach(x => {
    x.classList.toggle("selected", x.dataset.category === "All");
  });

  $("favoritesOnly").textContent = "♡ Show saved devices";
  render();
};

// Saved devices
$("favoritesOnly").onclick = () => {
  onlyFavorites = !onlyFavorites;

  $("favoritesOnly").textContent = onlyFavorites
    ? "♥ Showing saved devices"
    : "♡ Show saved devices";

  render();
};

$("favoritesNav").onclick = () => {
  $("favoritesOnly").click();
  $("devices").scrollIntoView();
};

// Device finder
$("findDevices").onclick = finder;

// Clear comparison
$("clearCompare").onclick = () => {
  compareIds = [];
  render();
  renderComparison();
};

// Navigation
$("compareNav").onclick = () => {
  $("compare").scrollIntoView();
};

// Modal controls
$("modalClose").onclick = () => {
  $("deviceModal").classList.add("hidden");
};

$("deviceModal").addEventListener("click", e => {
  if (e.target === $("deviceModal")) {
    $("deviceModal").classList.add("hidden");
  }
});

// Hero search
$("searchBtn").onclick = () => {
  $("deviceSearch").value = $("heroSearch").value;
  $("devices").scrollIntoView();
  render();
};

$("heroSearch").addEventListener("keydown", e => {
  if (e.key === "Enter") $("searchBtn").click();
});

// Popular search buttons
document.querySelectorAll("[data-query]").forEach(b => {
  b.onclick = () => {
    $("heroSearch").value = b.dataset.query;
    $("searchBtn").click();
  };
});

// Mobile menu
$("menuToggle").onclick = () => {
  $("mainNav").classList.toggle("open");
};

// Start website
brands();
render();
renderComparison();
