// Stage 1: fonts, icons and copy. Load LAST
(() => {
document.head.insertAdjacentHTML("beforeend",
  '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=Red+Hat+Mono:wght@500;600&family=Wix+Madefor+Display:wght@600;700&display=swap">' +
  '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined">');

const icons = ["smartphone", "photo_camera", "memory", "battery_charging_full"];
const swap = () => $("deviceGrid").querySelectorAll(".quick").forEach(list => {
  if (list.dataset.done) return;
  list.dataset.done = 1;
  [...list.children].forEach((li, i) => {
    const text = li.textContent.split(" ").slice(1).join(" ").replace("n/a", "Not disclosed");
    li.innerHTML = `<span class="material-symbols-outlined" aria-hidden="true">${icons[i]}</span> ${text}`;
  });
});
new MutationObserver(swap).observe($("deviceGrid"), { childList: true, subtree: true });
swap();

document.querySelector(".stats div span").textContent = "Devices indexed";
document.querySelector("#news .section-head .muted").textContent = "Short guides to help you choose.";
document.querySelectorAll(".news-body .muted").forEach(m => m.textContent = m.textContent.replace("Editorial demo · ", ""));
document.querySelector('#mainNav a[href="#news"]').textContent = "Guides";
$("heroSearch").placeholder = "Search model, brand or chipset...";
})();
