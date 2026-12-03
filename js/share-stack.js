const STORAGE_KEY = "cspt_saved_v1";

function readSaved() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(raw) ? raw.filter(Boolean) : [];
  } catch {
    return [];
  }
}

function writeSaved(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...new Set(list)]));
  } catch {}
}

function getValidSymbols() {
  const set = new Set();
  document.querySelectorAll(".tile[data-sym], [data-symbol]").forEach(el => {
    const s = el.dataset.sym || el.dataset.symbol;
    if (s) set.add(s);
  });
  return set;
}

function applySharedStackFromUrl() {
  const param = new URLSearchParams(location.search).get("stack");
  if (!param) return;

  const valid = getValidSymbols();
  const incoming = param
    .split(",")
    .map(s => s.trim())
    .filter(s => s && (!valid.size || valid.has(s)))
    .slice(0, 15);

  if (!incoming.length) return;

  const merged = [...new Set([...readSaved(), ...incoming])];
  writeSaved(merged);

  if (!sessionStorage.getItem("cspt_stack_reloaded")) {
    sessionStorage.setItem("cspt_stack_reloaded", "1");
    location.reload();
    return;
  }
  sessionStorage.removeItem("cspt_stack_reloaded");

  const grid = document.getElementById("grid") || document.querySelector("main");
  if (!grid || document.getElementById("sharedStackBanner")) return;

  const banner = document.createElement("div");
  banner.id = "sharedStackBanner";
  banner.style.cssText = "max-width:1320px;margin:0 auto 12px;padding:10px 14px;background:var(--card);border:1px solid rgba(245,158,11,.35);border-radius:10px;display:flex;flex-wrap:wrap;align-items:center;gap:10px;font-size:13px";
  banner.innerHTML = `
    <span class="pill" style="border-color:rgba(245,158,11,.4);color:#fbbf24;font-weight:600">★ Shared Stack</span>
    <span style="color:var(--dim)">Loaded ${incoming.length} starred language${incoming.length > 1 ? "s" : ""}: <strong style="color:var(--ink)">${incoming.join(", ")}</strong></span>
    <button type="button" id="dismissSharedStack" class="pill" style="margin-left:auto;font-size:12px">Dismiss</button>
  `;
  grid.parentNode.insertBefore(banner, grid);

  document.getElementById("dismissSharedStack").onclick = () => {
    banner.remove();
    history.replaceState(null, "", location.pathname);
  };
}

function attachCopyButtonToPopover() {
  const pop = document.getElementById("savedPopover");
  if (!pop) return;

  const inject = () => {
    const saved = readSaved();
    if (!saved.length || pop.querySelector("#copyStackLinkBtn")) return;

    const row = document.createElement("div");
    row.style.cssText = "margin-top:10px;padding-top:8px;border-top:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;gap:8px";
    row.innerHTML = `
      <span style="font-size:11.5px;color:var(--dim)">Shareable stack URL</span>
      <button type="button" id="copyStackLinkBtn" class="pill" style="font-size:11.5px;padding:4px 10px">Copy link ↗</button>
    `;
    pop.appendChild(row);

    row.querySelector("#copyStackLinkBtn").onclick = async (e) => {
      e.stopPropagation();
      const btn = e.currentTarget;
      const current = readSaved();
      const url = `${location.origin}${location.pathname}?stack=${encodeURIComponent(current.join(","))}`;
      try {
        await navigator.clipboard.writeText(url);
        btn.textContent = "Copied!";
        setTimeout(() => { btn.textContent = "Copy link ↗"; }, 1600);
      } catch {
        prompt("Copy your stack link:", url);
      }
    };
  };

  const obs = new MutationObserver(inject);
  obs.observe(pop, { childList: true, subtree: true });
  inject();
}

window.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    applySharedStackFromUrl();
    attachCopyButtonToPopover();
  }, 150);
});
