import { SW_SECTORS, LICENCE_TYPES, SOFTWARES } from "../data/softwares.js";

const state = {
  query: "",
  activeSector: null,
  licenceFilter: "",
  viewMode: "sector",
  selectedIndex: null
};

const dom = {
  search: document.getElementById("sq"),
  chips: document.getElementById("schips"),
  btnSector: document.getElementById("svg"),
  btnYear: document.getElementById("svy"),
  licSelect: document.getElementById("slic"),
  count: document.getElementById("scnt"),
  grid: document.getElementById("sm"),
  drawer: document.getElementById("sp")
};

function esc(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function getSector(id) {
  return SW_SECTORS.find((s) => s.id === id);
}

function getLicenceLabel(code) {
  return LICENCE_TYPES.find((l) => l.code === code)?.label || code;
}

function matches(sw) {
  if (state.activeSector && sw.sector !== state.activeSector) return false;
  if (state.licenceFilter && sw.licence !== state.licenceFilter) return false;

  const q = state.query.trim().toLowerCase();
  if (!q) return true;

  const blob = [
    sw.symbol, sw.name, sw.year, sw.freeAlt, sw.summary,
    ...sw.usedBy, ...sw.usedIn
  ].join(" ").toLowerCase();

  return blob.includes(q);
}

function renderChips() {
  dom.chips.innerHTML = SW_SECTORS.map((sec) => `
    <button class="chip" style="--c:var(${sec.colorVar})" aria-pressed="${state.activeSector === sec.id}" data-sec="${sec.id}">
      <i></i>${esc(sec.short)}
    </button>
  `).join("");

  dom.chips.querySelectorAll("[data-sec]").forEach((btn) => {
    btn.onclick = () => {
      const target = btn.dataset.sec;
      const clearing = state.activeSector === target;
      state.activeSector = clearing ? null : target;
      state.viewMode = "sector";
      render();

      if (!clearing) {
        const el = dom.grid.querySelector(`section.grp[data-sec-id="${target}"]`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
  });
}

function renderTile(sw, idx, isMatch) {
  const color = `var(${getSector(sw.sector).colorVar})`;
  const current = state.selectedIndex === idx ? 'aria-current="true"' : "";

  return `
    <div class="t${isMatch ? "" : " off"}" style="--c:${color || "#94a3b8"}" ${current}>
      <button type="button" class="t-main" data-idx="${idx}">
        <small>${sw.year}</small>
        <span class="sym">${esc(sw.symbol)}</span>
        <span class="nm">${esc(sw.name)}</span>
      </button>
    </div>
  `;
}

function render() {
  renderChips();

  let shown = 0;
  const indexed = SOFTWARES.map((sw, idx) => ({ sw, idx }));

  const buildTiles = (list) => list.map(({ sw, idx }) => {
    const ok = matches(sw);
    if (ok) shown++;
    return renderTile(sw, idx, ok);
  }).join("");

  if (state.viewMode === "year") {
    const sorted = [...indexed].sort((a, b) => a.sw.year - b.sw.year || a.idx - b.idx);
    dom.grid.innerHTML = `
      <section class="grp" style="--c:var(--ink)">
        <div>
          <h2>Oldest to newest</h2>
          <p>Year each software platform was introduced. Tile colour shows its sector.</p>
        </div>
        <div class="tiles">${buildTiles(sorted)}</div>
      </section>
    `;
  } else {
    dom.grid.innerHTML = SW_SECTORS.map((sec) => {
      const items = indexed.filter(({ sw }) => sw.sector === sec.id);
      return `
        <section class="grp" data-sec-id="${sec.id}" style="--c:var(${sec.colorVar})">
          <div>
            <h2>${esc(sec.name)}</h2>
            <p>${esc(sec.description)}</p>
          </div>
          <div class="tiles">${buildTiles(items)}</div>
        </section>
      `;
    }).join("");
  }

  if (shown === 0) {
    dom.grid.innerHTML += `<p class="empty">No software matches that search. Try another keyword or clear filters.</p>`;
  }

  dom.count.textContent = `${shown} of ${SOFTWARES.length} shown`;
  dom.btnSector.setAttribute("aria-pressed", state.viewMode === "sector");
  dom.btnYear.setAttribute("aria-pressed", state.viewMode === "year");

  dom.grid.querySelectorAll(".t-main").forEach((btn) => {
    btn.onclick = () => openDrawer(Number(btn.dataset.idx));
  });
}

function openDrawer(idx) {
  state.selectedIndex = idx;
  const sw = SOFTWARES[idx];
  const sec = getSector(sw.sector);

  history.replaceState(null, "", "#" + encodeURIComponent(sw.symbol));
  dom.drawer.style.setProperty("--c", `var(${sec.colorVar})`);
  dom.drawer.classList.add("open");

  const siblings = SOFTWARES
    .map((item, i) => ({ item, i }))
    .filter(({ item, i }) => item.sector === sw.sector && i !== idx);

  dom.drawer.innerHTML = `
    <button class="x" id="closeSwBtn">Close</button>
    <div class="big sym">${esc(sw.symbol)}</div>
    <h2 style="margin:6px 0 0;font-size:26px">${esc(sw.name)}</h2>
    <p style="color:var(--dim)">${esc(sec.name)} · released ${sw.year}</p>

    <div style="margin:10px 0">
      <span class="pill" style="border-color:var(--c);color:var(--c)">${esc(getLicenceLabel(sw.licence))}</span>
    </div>

    <div class="sw-links">
      ${sw.officialUrl ? `<a class="sw-link-btn" href="${esc(sw.officialUrl)}" target="_blank" rel="noopener noreferrer">Official Site ↗</a>` : ""}
      ${sw.docsUrl ? `<a class="sw-link-btn" href="${esc(sw.docsUrl)}" target="_blank" rel="noopener noreferrer">Learn / Docs ↗</a>` : ""}
    </div>

    <h3>What it does</h3>
    <p>${esc(sw.summary)}</p>

    <h3>Free / Open-Source alternative</h3>
    <p><strong>${esc(sw.freeAlt)}</strong></p>

    <h3>Who uses it</h3>
    <p>${sw.usedBy.map((role) => `<span class="pill">${esc(role)}</span>`).join("")}</p>

    <h3>Where it is used</h3>
    <p>${sw.usedIn.map((use) => `<span class="pill">${esc(use)}</span>`).join("")}</p>

    <h3>When to choose it</h3>
    <p>${esc(sw.when)}</p>

    <h3>Others in ${esc(sec.short)}</h3>
    <p>${siblings.map(({ item, i }) => `<button class="pill" data-sib="${i}">${esc(item.name)}</button>`).join("")}</p>
  `;

  document.getElementById("closeSwBtn").onclick = closeDrawer;
  dom.drawer.querySelectorAll("[data-sib]").forEach((btn) => {
    btn.onclick = () => openDrawer(Number(btn.dataset.sib));
  });

  render();
}

function closeDrawer() {
  state.selectedIndex = null;
  dom.drawer.classList.remove("open");
  history.replaceState(null, "", location.pathname);
  render();
}

function init() {
  dom.licSelect.innerHTML =
    `<option value="">All licence types</option>` +
    LICENCE_TYPES.map((l) => `<option value="${l.code}">${esc(l.label)}</option>`).join("");

  dom.search.oninput = (e) => { state.query = e.target.value; render(); };
  dom.btnSector.onclick = () => { state.viewMode = "sector"; render(); };
  dom.btnYear.onclick = () => { state.viewMode = "year"; render(); };
  dom.licSelect.onchange = (e) => { state.licenceFilter = e.target.value; render(); };

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.selectedIndex !== null) closeDrawer();
    if (e.key === "/" && document.activeElement !== dom.search) {
      e.preventDefault();
      dom.search.focus();
    }
  });

  const topBtn = document.createElement("button");
  topBtn.type = "button";
  topBtn.className = "top-btn";
  topBtn.textContent = "↑ Top";
  topBtn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
  document.body.appendChild(topBtn);
  window.addEventListener("scroll", () => topBtn.classList.toggle("show", window.scrollY > 320), { passive: true });

  render();

  let initial = "";
  try { initial = decodeURIComponent(location.hash.slice(1)); } catch {}
  if (initial) {
    const found = SOFTWARES.findIndex((s) => s.symbol === initial);
    if (found >= 0) openDrawer(found);
  }
}

init();




