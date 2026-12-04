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
  document.querySelectorAll(".tile[data-sym], [data-symbol], [data-id]").forEach(el => {
    const s = el.dataset.sym || el.dataset.symbol || el.dataset.id;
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

async function copyTextSafe(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {}
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.cssText = "position:fixed;left:-9999px;top:-9999px";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

// Intercept clicks on any "Copy link" button inside #savedPopover
document.addEventListener("click", async (e) => {
  const btn = e.target.closest("#savedPopover button, #copyStackLinkBtn");
  if (!btn) return;
  const label = (btn.textContent || "").trim();
  if (!/copy\s*link/i.test(label) && btn.id !== "copyStackLinkBtn") return;

  e.preventDefault();
  e.stopImmediatePropagation();

  const current = readSaved();
  const url = current.length
    ? `${location.origin}${location.pathname}?stack=${encodeURIComponent(current.join(","))}`
    : `${location.origin}${location.pathname}`;

  const ok = await copyTextSafe(url);
  if (ok) {
    const orig = btn.dataset.origLabel || label || "Copy link ↗";
    btn.dataset.origLabel = orig;
    btn.textContent = "✓ Link copied!";
    btn.style.borderColor = "#34d399";
    btn.style.color = "#34d399";
    setTimeout(() => {
      btn.textContent = orig;
      btn.style.borderColor = "";
      btn.style.color = "";
    }, 1800);
  } else {
    prompt("Copy your stack link:", url);
  }
}, true);

window.addEventListener("DOMContentLoaded", () => {
  setTimeout(applySharedStackFromUrl, 150);
});
