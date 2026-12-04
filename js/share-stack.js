import { LANGUAGES } from "../data/languages.js";

const STORAGE_KEY = "cspt_saved";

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

function filterTableToSharedStack(symbolSet) {
  const tiles = document.querySelectorAll(".tile");
  if (!tiles.length) return false;

  tiles.forEach(tile => {
    const sym = tile.dataset.sym || tile.dataset.symbol || tile.querySelector(".sym, .symbol, strong")?.textContent?.trim();
    const match = symbolSet.has(sym);
    tile.style.display = match ? "" : "none";
    if (match) {
      tile.style.boxShadow = "0 0 0 1.5px rgba(245,158,11,.75), 0 8px 24px rgba(245,158,11,.12)";
    }
  });

  // Hide empty category sections while viewing shared stack
  document.querySelectorAll(".group-row, .group-sec, section").forEach(sec => {
    const secTiles = sec.querySelectorAll(".tile");
    if (!secTiles.length) return;
    const anyVisible = [...secTiles].some(t => t.style.display !== "none");
    sec.style.display = anyVisible ? "" : "none";
  });

  const countEl = document.getElementById("count");
  if (countEl) countEl.textContent = `${symbolSet.size} of ${LANGUAGES.length} shown (shared stack)`;
  return true;
}

function clearSharedStackFilter() {
  document.querySelectorAll(".tile").forEach(tile => {
    tile.style.display = "";
    tile.style.boxShadow = "";
  });
  document.querySelectorAll(".group-row, .group-sec, section").forEach(sec => {
    if (sec.querySelectorAll(".tile").length) sec.style.display = "";
  });
  const countEl = document.getElementById("count");
  if (countEl) countEl.textContent = `${LANGUAGES.length} of ${LANGUAGES.length} shown`;
}

function initSharedStackView() {
  const param = new URLSearchParams(location.search).get("stack");
  if (!param) return;

  const langMap = new Map(LANGUAGES.map(l => [l.symbol.toLowerCase(), l]));
  const matchedLangs = [];
  const seen = new Set();

  for (const raw of param.split(",")) {
    const key = raw.trim().toLowerCase();
    const lang = langMap.get(key);
    if (lang && !seen.has(lang.symbol)) {
      seen.add(lang.symbol);
      matchedLangs.push(lang);
    }
    if (matchedLangs.length >= 15) break;
  }

  if (!matchedLangs.length) return;
  const symbolSet = new Set(matchedLangs.map(l => l.symbol));

  const applyFilter = () => filterTableToSharedStack(symbolSet);
  setTimeout(applyFilter, 80);
  setTimeout(applyFilter, 300);

  const grid = document.getElementById("grid") || document.querySelector("main");
  if (!grid || document.getElementById("sharedStackBanner")) return;

  const alreadySavedAll = matchedLangs.every(l => readSaved().includes(l.symbol));
  const namesList = matchedLangs.map(l => `${l.name} (${l.symbol})`).join(" · ");

  const banner = document.createElement("div");
  banner.id = "sharedStackBanner";
  banner.style.cssText = "max-width:1320px;margin:0 auto 14px;padding:10px 14px;background:var(--card);border:1px solid rgba(245,158,11,.42);border-radius:12px;display:flex;flex-wrap:wrap;align-items:center;gap:10px;font-size:13px";
  banner.innerHTML = `
    <span class="pill" style="border-color:rgba(245,158,11,.45);color:#fbbf24;font-weight:600">★ Shared Stack (${matchedLangs.length})</span>
    <span style="color:var(--ink);font-weight:500">${namesList}</span>
    <div style="margin-left:auto;display:flex;gap:8px;flex-wrap:wrap">
      <button type="button" id="saveSharedStackBtn" class="pill" style="font-size:12px;border-color:rgba(245,158,11,.5);color:#fbbf24">
        ${alreadySavedAll ? "✓ Saved in My Stack" : "+ Save to My Stack"}
      </button>
      <button type="button" id="showAllFromSharedBtn" class="pill" style="font-size:12px">Show all 63</button>
    </div>
  `;
  grid.parentNode.insertBefore(banner, grid);

  document.getElementById("saveSharedStackBtn").onclick = (e) => {
    const btn = e.currentTarget;
    const merged = [...new Set([...readSaved(), ...symbolSet])];
    writeSaved(merged);
    btn.textContent = "✓ Saved in My Stack";
    btn.style.borderColor = "#34d399";
    btn.style.color = "#34d399";
    const chip = document.getElementById("savedChip");
    if (chip) chip.textContent = `★ My Stack (${merged.length})`;
  };

  document.getElementById("showAllFromSharedBtn").onclick = () => {
    clearSharedStackFilter();
    banner.remove();
    history.replaceState(null, "", location.pathname);
  };
}

// Intercept clicks on any "Copy link" button inside .stack-popover with clean comma URL
document.addEventListener("click", async (e) => {
  const btn = e.target.closest(".stack-popover button, #copyStackLinkBtn");
  if (!btn) return;
  const label = (btn.textContent || "").trim();
  if (!/copy\s*link/i.test(label) && btn.id !== "copyStackLinkBtn") return;

  e.preventDefault();
  e.stopImmediatePropagation();

  const current = readSaved();
  const cleanList = current.map(s => encodeURIComponent(s)).join(",");
  const url = current.length
    ? `${location.origin}${location.pathname}?stack=${cleanList}`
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

if (document.readyState === "loading") {
  window.addEventListener("DOMContentLoaded", initSharedStackView);
} else {
  initSharedStackView();
}
