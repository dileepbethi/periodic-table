import { LANGUAGES, GROUPS } from "../data/languages.js";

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

function openLanguageTile(symbol) {
  const tiles = [...document.querySelectorAll(".tile")];
  const target = tiles.find(t => {
    const s = t.dataset.sym || t.dataset.symbol || t.querySelector(".sym, .symbol, strong")?.textContent?.trim();
    return s === symbol;
  });
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    target.click();
  }
}

function initSharedStackModal() {
  const param = new URLSearchParams(location.search).get("stack");
  if (!param || document.getElementById("sharedStackOverlay")) return;

  const langMap = new Map(LANGUAGES.map(l => [l.symbol.toLowerCase(), l]));
  const groupMap = new Map(GROUPS.map(g => [g.id, g]));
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

  const alreadySavedAll = matchedLangs.every(l => readSaved().includes(l.symbol));

  const overlay = document.createElement("div");
  overlay.id = "sharedStackOverlay";
  overlay.style.cssText = "position:fixed;inset:0;z-index:1200;background:rgba(0,0,0,.62);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:16px;animation:fadeIn .16s ease";

  const cardsHtml = matchedLangs.map(lang => {
    const grp = groupMap.get(lang.group);
    const colorVar = grp?.colorVar || "--sys";
    const shortGrp = grp?.short || "LANG";
    return `
      <button type="button" class="shared-mini-tile" data-open-sym="${lang.symbol}"
        style="text-align:left;background:var(--bg);border:1px solid var(--line);border-top:2px solid var(${colorVar});border-radius:10px;padding:9px 10px;cursor:pointer;transition:transform .12s,border-color .12s;display:flex;flex-direction:column;gap:2px">
        <span style="font-size:10px;color:var(--dim);letter-spacing:.04em">${shortGrp} · ${lang.year}</span>
        <strong style="font-size:18px;line-height:1.15;color:var(--ink)">${lang.symbol}</strong>
        <span style="font-size:11.5px;color:var(--dim);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${lang.name}</span>
      </button>
    `;
  }).join("");

  overlay.innerHTML = `
    <div id="sharedStackCard" role="dialog" aria-modal="true" aria-label="Shared Stack Watchlist"
      style="width:100%;max-width:348px;background:var(--card);border:1px solid rgba(245,158,11,.42);border-radius:16px;padding:16px;box-shadow:0 24px 60px rgba(0,0,0,.75);color:var(--ink)">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px">
        <strong style="font-size:14px;color:#f59e0b">★ Shared Stack (${matchedLangs.length})</strong>
        <button type="button" id="closeSharedModalBtn" class="pill" style="padding:2px 8px;font-size:11px" aria-label="Close">✕</button>
      </div>
      <p style="margin:0 0 12px;font-size:12px;color:var(--dim);line-height:1.4">
        Tap any language to inspect its runtime, memory &amp; interview Q&amp;As.
      </p>
      <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;max-height:240px;overflow-y:auto;padding-right:2px">
        ${cardsHtml}
      </div>
      <div style="display:flex;gap:8px;margin-top:14px">
        <button type="button" id="saveSharedModalBtn" class="btn-solid" style="flex:1;padding:8px 10px;font-size:12px;border-radius:999px;font-weight:600">
          ${alreadySavedAll ? "✓ Saved in My Stack" : "+ Save to My Stack"}
        </button>
        <button type="button" id="dismissSharedModalBtn" class="pill" style="padding:8px 12px;font-size:12px">
          Close
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  const closeModal = (clearUrl = false) => {
    overlay.remove();
    document.removeEventListener("keydown", onEsc);
    if (clearUrl) history.replaceState(null, "", location.pathname);
  };

  const onEsc = (e) => {
    if (e.key === "Escape") closeModal(false);
  };
  document.addEventListener("keydown", onEsc);

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeModal(false);
  });

  overlay.querySelector("#closeSharedModalBtn").onclick = () => closeModal(true);
  overlay.querySelector("#dismissSharedModalBtn").onclick = () => closeModal(true);

  overlay.querySelectorAll(".shared-mini-tile").forEach(tileBtn => {
    tileBtn.onmouseenter = () => { tileBtn.style.borderColor = "rgba(245,158,11,.65)"; };
    tileBtn.onmouseleave = () => { tileBtn.style.borderColor = "var(--line)"; };
    tileBtn.onclick = () => {
      const sym = tileBtn.dataset.openSym;
      closeModal(false);
      openLanguageTile(sym);
    };
  });

  overlay.querySelector("#saveSharedModalBtn").onclick = (e) => {
    const btn = e.currentTarget;
    const merged = [...new Set([...readSaved(), ...matchedLangs.map(l => l.symbol)])];
    writeSaved(merged);
    btn.textContent = "✓ Saved in My Stack";
    btn.style.background = "#10b981";
    btn.style.color = "#06281e";
    const chip = document.getElementById("savedChip");
    if (chip) chip.textContent = `★ My Stack (${merged.length})`;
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
  window.addEventListener("DOMContentLoaded", () => setTimeout(initSharedStackModal, 120));
} else {
  setTimeout(initSharedStackModal, 120);
}
