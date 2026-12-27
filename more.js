// More phones, drawn pictures, quick specs and brand buttons.
// Load AFTER script.js and BEFORE features.js
(() => {
// Prices and scores are demo values
const add = (id, brand, name, type, price, year, s) => devices.push(Object.assign({
  id, brand, name, type, price, year, network: "5G", refresh: "120Hz", water: "IP68",
  usb: "USB-C", nfc: "Yes", audio: "Stereo speakers"
}, s));
const apple = { os: "iOS 26", build: "Aluminium unibody, Ceramic Shield", wifi: "Wi-Fi 7", bluetooth: "6",
  sensors: "Face ID, LiDAR, barometer, gyro", front: "18MP", video: "4K up to 120fps",
  charging: "Fast wired / 25W MagSafe", battery: "Not published by Apple", chip: "Apple A19 Pro", ram: "12GB",
  rear: "48MP main + 48MP ultrawide + 48MP 4x telephoto" };

add(10, "Samsung", "Galaxy S26 Ultra", "Flagship", 2600000, 2026, {
  chip: "Snapdragon 8 Elite Gen 5", display: "6.9-inch Dynamic AMOLED 2X", resolution: "1440 × 3120 pixels",
  ram: "12GB / 16GB", storage: "256GB / 512GB / 1TB", rear: "200MP main + 50MP ultrawide + 10MP tele + 50MP tele",
  front: "12MP", video: "8K recording", battery: "5000mAh", charging: "60W wired / 25W wireless",
  os: "Android 16", weight: "214g", build: "Gorilla Glass, aluminium frame", wifi: "Wi-Fi 7", bluetooth: "6.0",
  sensors: "Ultrasonic fingerprint, gyro, compass, barometer", score: 99, cameraScore: 99, batteryScore: 89, displayScore: 99 });
add(11, "Apple", "iPhone 17 Pro Max", "Flagship", 2800000, 2025, { ...apple,
  display: "6.9-inch Super Retina XDR OLED", resolution: "1320 × 2868 pixels", storage: "256GB to 2TB",
  weight: "233g", score: 98, cameraScore: 97, batteryScore: 94, displayScore: 98 });
add(12, "Apple", "iPhone 17 Pro", "Flagship", 2400000, 2025, { ...apple,
  display: "6.3-inch Super Retina XDR OLED", resolution: "1206 × 2622 pixels", storage: "256GB / 512GB / 1TB",
  weight: "206g", score: 97, cameraScore: 97, batteryScore: 88, displayScore: 97 });
add(13, "Apple", "iPhone 17", "Flagship", 1600000, 2025, { ...apple,
  chip: "Apple A19", ram: "8GB", display: "6.3-inch Super Retina XDR OLED", resolution: "1206 × 2622 pixels",
  storage: "256GB / 512GB", rear: "48MP main + 48MP ultrawide", weight: "177g", build: "Glass, aluminium frame",
  score: 92, cameraScore: 90, batteryScore: 85, displayScore: 95 });
add(14, "Google", "Pixel 10 Pro", "Flagship", 1900000, 2025, {
  chip: "Google Tensor G5", display: "6.3-inch LTPO OLED", resolution: "1280 × 2856 pixels", ram: "16GB",
  storage: "128GB to 1TB", rear: "50MP main + 48MP ultrawide + 48MP 5x telephoto", front: "42MP",
  video: "4K recording", battery: "4870mAh", charging: "30W wired / 15W wireless", os: "Android 16",
  weight: "207g", build: "Glass, aluminium frame", wifi: "Wi-Fi 7", bluetooth: "6",
  sensors: "Fingerprint, gyro, compass, barometer", score: 95, cameraScore: 98, batteryScore: 87, displayScore: 96 });

// id|brand|name|type|price|year|chip|screen|resolution|hz|ram|storage|rear|front|mAh|watts|grams|water|os|score|camera|battery|display
`15|Samsung|Galaxy S25|Flagship|1300000|2025|Snapdragon 8 Elite|6.2|1080 × 2340|120|12GB|128GB to 512GB|50MP + 12MP + 10MP|12MP|4000|25|162|IP68|Android 15|91|90|80|92
16|Google|Pixel 9a|Mid-range|750000|2025|Google Tensor G4|6.3|1080 × 2424|120|8GB|128GB / 256GB|48MP + 13MP|13MP|5100|23|186|IP68|Android 15|86|90|91|88
17|Samsung|Galaxy A36 5G|Mid-range|480000|2025|Snapdragon 6 Gen 3|6.7|1080 × 2340|120|8GB|128GB / 256GB|50MP + 8MP + 5MP|12MP|5000|45|195|IP67|Android 15|78|76|88|86
18|OnePlus|13|Flagship|1500000|2025|Snapdragon 8 Elite|6.82|1440 × 3168|120|12GB|256GB / 512GB|50MP + 50MP + 50MP|32MP|6000|100|213|IP68/IP69|Android 15|95|93|97|96
19|Nothing|Phone (3a)|Mid-range|520000|2025|Snapdragon 7s Gen 3|6.77|1080 × 2392|120|8GB|128GB / 256GB|50MP + 50MP + 8MP|32MP|5000|50|201|IP64|Android 15|81|82|88|88
20|Samsung|Galaxy A16 5G|Budget|260000|2024|Exynos 1330 / Dimensity 6300|6.7|1080 × 2340|90|4GB|128GB|50MP + 5MP + 2MP|13MP|5000|25|200|IP54|Android 14|68|66|87|78
21|Apple|iPhone 16|Flagship|1350000|2024|Apple A18|6.1|1179 × 2556|60|8GB|128GB to 512GB|48MP + 12MP|12MP|0|0|170|IP68|iOS 18|89|89|80|86
22|Xiaomi|15|Flagship|1250000|2025|Snapdragon 8 Elite|6.36|1200 × 2670|120|12GB|256GB / 512GB|50MP + 50MP + 50MP|32MP|5240|90|191|IP68|Android 15|93|92|90|93`
.split("\n").forEach(row => {
  const [id, brand, name, type, price, year, chip, inch, res, hz, ram, storage, rear, front, mah, w, g, water, os, ...sc] = row.split("|");
  const [score, cameraScore, batteryScore, displayScore] = sc.map(Number);
  const see = "See maker's specs";
  add(+id, brand, name, type, +price, +year, { chip, display: inch + "-inch OLED", resolution: res + " pixels",
    refresh: hz + "Hz", ram, storage, rear, front, water, os, weight: g + "g", video: see, build: see,
    wifi: see, bluetooth: see, sensors: see, battery: +mah ? mah + "mAh" : "Not published by Apple",
    charging: +w ? w + "W wired" : "Wired / MagSafe wireless", score, cameraScore, batteryScore, displayScore });
});

// Original drawn phone, coloured by brand
const colour = { Apple: "#a9b4c4", Samsung: "#4f6bd8", Google: "#3fa985", Xiaomi: "#e8833a", Tecno: "#2f9fd0", Infinix: "#8a63d2", OnePlus: "#d9485f", Nothing: "#c9ced6" };
const phone = c => `<svg viewBox="0 0 70 130" height="115" aria-hidden="true"><rect x="2" y="2" width="66" height="126" rx="12" fill="${c}"/><rect x="6" y="6" width="58" height="118" rx="9" fill="#0d1728"/><path d="M6 90 64 30v85q0 9-9 9H15q-9 0-9-9z" fill="${c}" opacity=".45"/><circle cx="35" cy="14" r="3.5" fill="#56657a"/></svg>`;

const decorate = () => $("deviceGrid").querySelectorAll(".device-card").forEach(card => {
  if (card.querySelector(".quick")) return;
  const d = devices.find(x => x.id === Number(card.querySelector("[data-fav]").dataset.fav));
  card.querySelector(".device-placeholder").innerHTML = phone(colour[d.brand] || "#667487");
  if (/^\d+$/.test(d.name)) card.querySelector("h3").textContent = `${d.brand} ${d.name}`;
  const mah = d.battery.match(/\d+mAh/);
  card.querySelector(".device-price").insertAdjacentHTML("beforebegin",
    `<ul class="quick"><li>📱 ${d.display.split("-")[0]}″</li><li>📷 ${d.rear.split(" ")[0]}</li><li>⚙️ ${d.ram.split(" ")[0]} RAM</li><li>🔋 ${mah ? mah[0] : "n/a"}</li></ul>`);
});
new MutationObserver(decorate).observe($("deviceGrid"), { childList: true });

// Brand buttons
const bar = document.createElement("div");
bar.className = "category-pills";
["all", ...new Set(devices.map(d => d.brand))].forEach(b => {
  const btn = document.createElement("button");
  btn.textContent = b === "all" ? "Every brand" : b;
  btn.onclick = () => { $("brandFilter").value = b; render(); };
  bar.append(btn);
});
$("categoryPills").before(bar);

// News pictures
const art = [
  '<circle cx="90" cy="45" r="26"/><path d="m109 64 22 22"/><path d="m79 45 8 8 15-16"/>',
  '<path d="M90 80V45M72 80h36"/><circle cx="90" cy="38" r="6"/><path d="M73 55q-14-17 0-34M107 55q14-17 0-34M59 66q-27-28 0-56M121 66q27-28 0-56"/>',
  '<rect x="45" y="18" width="38" height="66" rx="7"/><rect x="97" y="18" width="38" height="66" rx="7"/><path d="M52 70 76 32M106 36h20M106 50h20M106 64h20"/>'
];
document.querySelectorAll(".news-art").forEach((el, i) => {
  el.innerHTML = `<svg viewBox="0 0 180 100" width="100%" height="120" fill="none" stroke="#d9faff" stroke-width="3" stroke-linecap="round" aria-hidden="true">${art[i]}</svg>`;
});

document.head.insertAdjacentHTML("beforeend",
  "<style>.quick{list-style:none;padding:0;margin:8px 0;display:grid;grid-template-columns:1fr 1fr;gap:4px;font-size:11px;color:var(--muted)}</style>");

brands();
render();
})();
