const compareItems = [];

function applyUrlQueryFilter() {
  const q = new URLSearchParams(location.search).get("q");
  if (!q) return;
  const input = document.getElementById("q") || document.querySelector("input[type='search'], input[type='text']");
  if (input) {
    input.value = q;
    input.dispatchEvent(new Event("input", { bubbles: true }));
  }
}

function ensureCompareBar() {
  let bar = document.getElementById("swCompareBar");
  if (!bar) {
    bar = document.createElement("div");
    bar.id = "swCompareBar";
    bar.style.cssText = "position:fixed;bottom:16px;right:16px;z-index:90;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px 14px;display:none;align-items:center;gap:10px;box-shadow:0 12px 32px rgba(0,0,0,.55);font-size:13px";
    document.body.appendChild(bar);
  }
  if (!compareItems.length) {
    bar.style.display = "none";
    return;
  }
  bar.style.display = "flex";
  bar.innerHTML = `
    <span style="color:var(--dim)">Compare (${compareItems.length}/2):</span>
    <strong style="color:var(--ink)">${compareItems.map(x => x.name).join(" vs ")}</strong>
    ${compareItems.length === 2 ? `<button type="button" id="openSwCompareModal" class="btn-solid" style="font-size:12px;padding:5px 10px">Compare now</button>` : ""}
    <button type="button" id="clearSwCompare" class="pill" style="font-size:12px;padding:4px 8px">✕</button>
  `;
  bar.querySelector("#clearSwCompare").onclick = () => {
    compareItems.length = 0;
    ensureCompareBar();
  };
  const openBtn = bar.querySelector("#openSwCompareModal");
  if (openBtn) openBtn.onclick = showCompareModal;
}

function showCompareModal() {
  if (compareItems.length < 2) return;
  const [a, b] = compareItems;
  let modal = document.getElementById("swCompareModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "swCompareModal";
    modal.style.cssText = "position:fixed;inset:0;z-index:120;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:16px";
    document.body.appendChild(modal);
  }
  modal.style.display = "flex";
  modal.innerHTML = `
    <div style="background:var(--card);border:1px solid var(--line);border-radius:14px;max-width:680px;width:100%;padding:20px;max-height:85vh;overflow:auto">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
        <h3 style="margin:0;font-size:18px;color:var(--ink)">${a.name} vs ${b.name}</h3>
        <button type="button" id="closeSwCompareModal" class="pill">Close ✕</button>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:13px;line-height:1.55">
        ${[a, b].map(item => `
          <div style="background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:14px">
            <div style="font-size:16px;font-weight:700;color:var(--ink);margin-bottom:6px">${item.name}</div>
            <div style="color:var(--dim);margin-bottom:10px">${item.meta || "Industry Software"}</div>
            <p style="margin:0;color:var(--ink);white-space:pre-line">${item.summary}</p>
          </div>
        `).join("")}
      </div>
    </div>
  `;
  modal.querySelector("#closeSwCompareModal").onclick = () => { modal.style.display = "none"; };
  modal.onclick = (e) => { if (e.target === modal) modal.style.display = "none"; };
}

function attachDrawerCompareButton() {
  const drawer = document.getElementById("drawer") || document.querySelector(".drawer");
  if (!drawer) return;

  const obs = new MutationObserver(() => {
    const titleEl = drawer.querySelector("h2");
    if (!titleEl || drawer.querySelector("#addSwCompareBtn")) return;

    const btn = document.createElement("button");
    btn.id = "addSwCompareBtn";
    btn.type = "button";
    btn.className = "pill";
    btn.style.cssText = "font-size:12px;margin-top:8px";
    btn.textContent = "+ Compare A vs B";

    btn.onclick = () => {
      const name = titleEl.textContent.trim();
      const meta = (drawer.querySelector(".d-sub, .pill")?.textContent || "").trim();
      const paragraphs = [...drawer.querySelectorAll("p")].map(p => p.textContent.trim()).filter(Boolean);
      const summary = paragraphs.slice(0, 3).join("\n\n") || "Selected for side-by-side comparison.";

      const existingIdx = compareItems.findIndex(x => x.name === name);
      if (existingIdx >= 0) {
        compareItems.splice(existingIdx, 1);
        btn.textContent = "+ Compare A vs B";
      } else {
        if (compareItems.length >= 2) compareItems.shift();
        compareItems.push({ name, meta, summary });
        btn.textContent = "✓ Added to Compare";
      }
      ensureCompareBar();
    };

    titleEl.parentNode.insertBefore(btn, titleEl.nextSibling);
  });

  obs.observe(drawer, { childList: true, subtree: true });
}

window.addEventListener("DOMContentLoaded", () => {
  setTimeout(applyUrlQueryFilter, 120);
  attachDrawerCompareButton();
});
