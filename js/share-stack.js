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

function openLanguageDrawerBySymbol(symbol) {
  // Match tile by data attribute, symbol text, or index in LANGUAGES
  const candidates = [...document.querySelectorAll("#grid button, #grid [role='button'], #grid > div > div, .tile, [data-sym], [data-symbol], [data-index]")];
  let target = candidates.find(el => {
    const ds = el.dataset.sym || el.dataset.symbol;
    if (ds === symbol) return true;
    const lines = (el.innerText || "").split(/\r?\n/).map(s => s.trim()).filter(Boolean);
    return lines.includes(symbol);
  });

  if (!target) {
    const idx = LANGUAGES.findIndex(l => l.symbol === symbol);
    if (idx >= 0) {
      target = document.querySelector(`[data-index="${idx}"], [data-idx="${idx}"]`);
    }
  }

  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    target.click();
  }
}

function initSharedStackModal() {
  // Remove any legacy inline sharedStackBanner if present
  document.getElementById("sharedStackBanner")?.remove();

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

  // Track which items user wants to save (all pre-selected by default, toggleable individually)
  const selectedToSave = new Set(matchedLangs.map(l => l.symbol));

  const overlay = document.createElement("div");
  overlay.id = "sharedStackOverlay";
  overlay.style.cssText = "position:fixed;inset:0;z-index:1200;background:rgba(0,0,0,.64);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:16px";

  const renderCard = () => {
    const savedNow = new Set(readSaved());
    const cardsHtml = matchedLangs.map(lang => {
      const grp = groupMap.get(lang.group);
      const colorVar = grp?.colorVar || "--sys";
      const shortGrp = grp?.short || "LANG";
      const isPicked = selectedToSave.has(lang.symbol);
      const isAlreadySaved = savedNow.has(lang.symbol);

      return `
        <div class="shared-mini-tile" data-open-sym="${lang.symbol}" role="button" tabindex="0"
          style="position:relative;text-align:left;background:var(--bg);border:1px solid ${isPicked ? "rgba(245,158,11,.55)" : "var(--line)"};border-top:2px solid var(${colorVar});border-radius:10px;padding:9px 10px;cursor:pointer;transition:border-color .14s,background .14s;display:flex;flex-direction:column;gap:2px">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:4px">
            <span style="font-size:10px;color:var(--dim);letter-spacing:.04em">${shortGrp} · ${lang.year}</span>
            <button type="button" class="shared-pick-toggle" data-pick-sym="${lang.symbol}"
              title="${isPicked ? "Unselect" : "Select to save"}"
              aria-pressed="${isPicked}"
              style="width:20px;height:20px;border-radius:6px;border:1px solid ${isPicked ? "rgba(245,158,11,.6)" : "var(--line)"};background:${isPicked ? "rgba(245,158,11,.16)" : "transparent"};color:${isPicked ? "#fbbf24" : "var(--dim)"};font-size:11px;line-height:1;display:inline-flex;align-items:center;justify-content:center;cursor:pointer">
              ${isAlreadySaved ? "★" : (isPicked ? "✓" : "+")}
            </button>
          </div>
          <strong style="font-size:18px;line-height:1.15;color:var(--ink)">${lang.symbol}</strong>
          <span style="font-size:11.5px;color:var(--dim);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${lang.name}</span>
        </div>
      `;
    }).join("");

    const pickCount = selectedToSave.size;
    const allAlreadySaved = matchedLangs.every(l => savedNow.has(l.symbol));

    overlay.innerHTML = `
      <div id="sharedStackCard" role="dialog" aria-modal="true" aria-label="Shared Stack Watchlist"
        style="width:100%;max-width:356px;background:var(--card);border:1px solid rgba(245,158,11,.38);border-radius:16px;padding:16px;box-shadow:0 24px 60px rgba(0,0,0,.78);color:var(--ink)">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px">
          <strong style="font-size:14px;color:#f59e0b">★ Shared Stack (${matchedLangs.length})</strong>
          <button type="button" id="closeSharedModalBtn" class="pill" style="padding:2px 8px;font-size:11px" aria-label="Close">✕</button>
        </div>
        <p style="margin:0 0 12px;font-size:12px;color:var(--dim);line-height:1.4">
          Click a card to inspect details, or toggle <span style="color:#fbbf24">✓</span> to pick what you want to save.
        </p>
        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;max-height:248px;overflow-y:auto;padding-right:2px">
          ${cardsHtml}
        </div>
        <div style="display:flex;gap:8px;margin-top:14px">
          <button type="button" id="saveSharedModalBtn" class="btn-solid"
            ${pickCount === 0 && !allAlreadySaved ? "disabled" : ""}
            style="flex:1;padding:8px 12px;font-size:12px;border-radius:999px;font-weight:600;transition:background .15s,color .15s;${pickCount === 0 && !allAlreadySaved ? "opacity:.45;cursor:not-allowed" : ""}">
            ${allAlreadySaved ? "★ Saved in My Stack" : (pickCount === matchedLangs.length ? `+ Save all (${pickCount})` : `+ Save selected (${pickCount})`)}
          </button>
          <button type="button" id="dismissSharedModalBtn" class="pill" style="padding:8px 13px;font-size:12px">
            Close
          </button>
        </div>
      </div>
    `;

    overlay.querySelector("#closeSharedModalBtn").onclick = () => closeModal(true);
    overlay.querySelector("#dismissSharedModalBtn").onclick = () => closeModal(true);

    overlay.querySelectorAll(".shared-pick-toggle").forEach(pickBtn => {
      pickBtn.onclick = (e) => {
        e.stopPropagation();
        const sym = pickBtn.dataset.pickSym;
        if (selectedToSave.has(sym)) selectedToSave.delete(sym);
        else selectedToSave.add(sym);
        renderCard();
      };
    });

    overlay.querySelectorAll(".shared-mini-tile").forEach(tileEl => {
      tileEl.onclick = (e) => {
        if (e.target.closest(".shared-pick-toggle")) return;
        const sym = tileEl.dataset.openSym;
        closeModal(false);
        openLanguageDrawerBySymbol(sym);
      };
    });

    const saveBtn = overlay.querySelector("#saveSharedModalBtn");
    saveBtn.onclick = () => {
      if (!selectedToSave.size) return;
      const merged = [...new Set([...readSaved(), ...selectedToSave])];
      writeSaved(merged);
      saveBtn.textContent = `★ Saved (${selectedToSave.size}) to My Stack`;
      saveBtn.style.background = "#f59e0b";
      saveBtn.style.color = "#14110a";
      const chip = document.getElementById("savedChip");
      if (chip) chip.textContent = `★ My Stack (${merged.length})`;
      setTimeout(() => renderCard(), 650);
    };
  };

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

  renderCard();
  document.body.appendChild(overlay);
}

// Intercept clicks on any "Copy link" button inside .stack-popover with warm gold feedback (no neon green)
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
    btn.textContent = "✓ Link copied";
    btn.style.borderColor = "rgba(245,158,11,.75)";
    btn.style.color = "#fbbf24";
    btn.style.background = "rgba(245,158,11,.12)";
    setTimeout(() => {
      btn.textContent = orig;
      btn.style.borderColor = "";
      btn.style.color = "";
      btn.style.background = "";
    }, 1600);
  } else {
    prompt("Copy your stack link:", url);
  }
}, true);

if (document.readyState === "loading") {
  window.addEventListener("DOMContentLoaded", () => setTimeout(initSharedStackModal, 120));
} else {
  setTimeout(initSharedStackModal, 120);
}
