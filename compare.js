// Stage 2: starter matchup, share link, floating compare bar. Load LAST
(() => {
const valid = ids => [...new Set(ids)].filter(id => devices.some(d => d.id === id)).slice(0, 3);
const show = ids => { compareIds = valid(ids); render(); renderComparison(); };

// Floating bar
document.head.insertAdjacentHTML("beforeend", `<style>
#compareBar{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));max-width:560px;margin:auto;z-index:20;
display:flex;gap:10px;align-items:center;padding:10px 12px;border-radius:16px;background:var(--panel);color:var(--text);
border:1px solid var(--cyan);box-shadow:0 10px 30px #0006;font-size:13px}
#compareBar span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.toast{bottom:90px}
</style>`);
document.body.insertAdjacentHTML("beforeend",
  '<div id="compareBar" class="hidden"><span></span><button class="primary small">View</button><button class="outline" aria-label="Clear comparison">✕</button></div>');
const bar = $("compareBar");
const [view, clear] = bar.querySelectorAll("button");
view.onclick = () => $("compare").scrollIntoView();
clear.onclick = () => $("clearCompare").click();

let atCompare = false;
const update = () => {
  const names = compareIds.map(id => devices.find(d => d.id === id).name);
  bar.querySelector("span").textContent = `${names.length}/3: ${names.join(" vs ")}`;
  bar.classList.toggle("hidden", !names.length || atCompare);
};
new MutationObserver(update).observe($("compareCount"), { childList: true });
new IntersectionObserver(([e]) => { atCompare = e.isIntersecting; update(); }).observe($("compare"));

// Share this comparison
const share = document.createElement("button");
share.className = "outline";
share.textContent = "Share comparison";
$("clearCompare").before(share);
share.onclick = async () => {
  if (compareIds.length < 2) return toast("Pick at least two phones first.");
  const url = location.origin + location.pathname + "#compare-" + compareIds.join("-");
  try {
    if (navigator.share) await navigator.share({ title: "OCTATECH comparison", url });
    else { await navigator.clipboard.writeText(url); toast("Link copied"); }
  } catch (e) {}
};

// Shared link first, otherwise a starter matchup on the first visit
const openShared = () => {
  const m = location.hash.match(/^#compare-([\d-]+)$/);
  if (!m) return false;
  show(m[1].split("-").map(Number));
  $("compare").scrollIntoView();
  return true;
};
addEventListener("hashchange", openShared);
if (!openShared()) {
  if (!localStorage.getItem("octatech-seen") && !compareIds.length) show([10, 11]);
  else render();
}
localStorage.setItem("octatech-seen", "1");
update();
})();
