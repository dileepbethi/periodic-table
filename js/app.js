import { GROUPS, BRANCHES, PLATFORMS, LANGUAGES } from "../data/languages.js";
import { GOALS, getRoadmapFor } from "../data/roadmaps.js";
import {
  ensureSession,
  fetchAllVotes,
  toggleLanguageVote,
  fetchReviewsForSymbol,
  fetchUpvotesForReviews,
  toggleReviewUpvote,
  fetchRecentReviews,
  submitLanguageReview,
  updateLanguageReview,
  deleteLanguageReview,
  subscribeToLive
} from "../data/supabase.js";

const state = {
  searchQuery: "",
  activeGroup: null,
  selectedBranch: "",
  selectedPlatform: "",
  highlightedSymbols: null,
  viewMode: "group",
  selectedIndex: null,
  compareIndices: [],
  savedSymbols: new Set(JSON.parse(localStorage.getItem("cspt_saved") || "[]")),
  onlySaved: false,
  userId: null,
  votes: {},
  userVotes: new Set(),
  liveNotes: [],
  liveVotes: [],
  expandedThreads: new Set(),
  focusTarget: null
};

const dom = {
  searchInput: document.getElementById("q"),
  groupChips: document.getElementById("chips"),
  viewGroupBtn: document.getElementById("vg"),
  viewYearBtn: document.getElementById("vy"),
  viewVotesBtn: document.getElementById("vv"),
  branchSelect: document.getElementById("br"),
  platformSelect: document.getElementById("pl"),
  openPathBtn: document.getElementById("openPathBtn"),
  countLabel: document.getElementById("cnt"),
  toolsBanner: document.getElementById("tl"),
  liveNotesTrack: null,
  liveVotesTrack: null,
  mainGrid: document.getElementById("m"),
  compareTray: document.getElementById("tray"),
  sideDrawer: document.getElementById("p"),
  deepBackdrop: document.getElementById("deepBackdrop"),
  deepModal: document.getElementById("deepModal"),
  deepContent: document.getElementById("deepContent")
};

const VOTE_CATEGORIES = [
  { id: "beg", label: "Best for beginners" },
  { id: "job", label: "Best for jobs" },
  { id: "use", label: "I use this" }
];

let lastFocusedElement = null;
let stackPopoverEl = null;

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

function getGroupById(groupId) {
  return GROUPS.find((g) => g.id === groupId);
}

function getGroupCssColor(groupId) {
  const group = getGroupById(groupId);
  return group ? `var(${group.colorVar})` : "var(--ink)";
}

function getActiveBranchKey() {
  return state.selectedBranch || "all";
}

function getVoteCount(symbol, category) {
  const key = `${symbol}:${category}:${getActiveBranchKey()}`;
  return state.votes[key] || 0;
}

function hasUserVoted(symbol, category) {
  const key = `${symbol}:${category}:${getActiveBranchKey()}`;
  return state.userVotes.has(key);
}

function getTotalVotes(lang) {
  return VOTE_CATEGORIES.reduce((sum, cat) => sum + getVoteCount(lang.symbol, cat.id), 0);
}

function closeStackPopover() {
  if (stackPopoverEl) stackPopoverEl.classList.remove("open");
}

function toggleStackPopover(anchorBtn) {
  if (!stackPopoverEl) {
    stackPopoverEl = document.createElement("div");
    stackPopoverEl.id = "myStackPopover";
    stackPopoverEl.className = "stack-popover";
    stackPopoverEl.setAttribute("role", "dialog");
    stackPopoverEl.setAttribute("aria-label", "My Saved Stack");
    document.body.appendChild(stackPopoverEl);

    document.addEventListener("click", (e) => {
      if (!stackPopoverEl.classList.contains("open")) return;
      if (stackPopoverEl.contains(e.target) || e.target.closest("#savedChip")) return;
      closeStackPopover();
    });
  }

  if (stackPopoverEl.classList.contains("open")) {
    closeStackPopover();
    return;
  }

  renderStackPopover();

  const rect = anchorBtn.getBoundingClientRect();
  const popWidth = Math.min(340, window.innerWidth - 24);
  const left = Math.max(12, Math.min(rect.right - popWidth, window.innerWidth - popWidth - 12));
  stackPopoverEl.style.top = `${rect.bottom + 8}px`;
  stackPopoverEl.style.left = `${left}px`;
  stackPopoverEl.classList.add("open");
}

function renderStackPopover() {
  if (!stackPopoverEl) return;

  const savedList = [...state.savedSymbols]
    .map((sym) => ({ sym, index: LANGUAGES.findIndex((l) => l.symbol === sym) }))
    .filter((item) => item.index >= 0);

  stackPopoverEl.innerHTML = `
    <div class="stack-pop-head">
      <strong style="font-size:13px;color:#f59e0b">★ My Stack (${savedList.length})</strong>
      <button type="button" class="pill" id="closeStackPopBtn" style="padding:2px 8px;font-size:11px" aria-label="Close">✕</button>
    </div>

    ${savedList.length === 0 ? `
      <p style="margin:4px 0 8px;font-size:12.5px;color:var(--dim);line-height:1.5">
        No languages saved yet. Open any tile and click <b>☆ Save to My Stack</b> to pin it here.
      </p>
    ` : `
      <div class="stack-pop-grid">
        ${savedList.map(({ index }) => {
          const lang = LANGUAGES[index];
          const group = getGroupById(lang.group);
          return `
            <div class="stack-mini-tile" style="--c:${getGroupCssColor(lang.group)}">
              <button type="button" class="stack-mini-open" data-pop-open="${index}">
                <span class="stack-mini-top">${escapeHtml(group ? group.short : "")} · ${lang.year}</span>
                <span class="stack-mini-sym">${escapeHtml(lang.symbol)}</span>
                <span class="stack-mini-nm">${escapeHtml(lang.name)}</span>
              </button>
              <button type="button" class="stack-mini-del" data-pop-del="${escapeHtml(lang.symbol)}" title="Remove">✕</button>
            </div>
          `;
        }).join("")}
      </div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button type="button" class="btn-solid" id="popFilterTableBtn" style="flex:1;padding:7px 10px;font-size:12px">
          ${state.onlySaved ? "Show all 63 languages" : "Highlight saved on table"}
        </button>
      </div>
    `}
  `;

  document.getElementById("closeStackPopBtn").onclick = closeStackPopover;

  stackPopoverEl.querySelectorAll("[data-pop-open]").forEach((btn) => {
    btn.onclick = () => {
      const idx = Number(btn.dataset.popOpen);
      closeStackPopover();
      openSideDrawer(idx);
    };
  });

  stackPopoverEl.querySelectorAll("[data-pop-del]").forEach((btn) => {
    btn.onclick = (e) => {
      e.stopPropagation();
      state.savedSymbols.delete(btn.dataset.popDel);
      localStorage.setItem("cspt_saved", JSON.stringify([...state.savedSymbols]));
      if (state.savedSymbols.size === 0) state.onlySaved = false;
      renderApp();
      renderStackPopover();
    };
  });

  const filterBtn = document.getElementById("popFilterTableBtn");
  if (filterBtn) {
    filterBtn.onclick = () => {
      state.onlySaved = !state.onlySaved;
      renderApp();
      closeStackPopover();
    };
  }
}

function mountLiveFeedBars() {
  const existingOld = document.getElementById("liveBar");
  if (existingOld) existingOld.remove();

  if (document.getElementById("liveStack") || !dom.toolsBanner) return;

  const stack = document.createElement("div");
  stack.id = "liveStack";
  stack.className = "live-stack";
  stack.innerHTML = `
    <div class="live-bar" aria-live="polite">
      <span class="live-badge"><i class="live-dot"></i>NOTES</span>
      <div id="liveNotesTrack" class="live-track">
        <span style="color:var(--dim)">Loading live student notes…</span>
      </div>
    </div>
    <div class="live-bar" aria-live="polite">
      <span class="live-badge votes"><i class="live-dot"></i>VOTES</span>
      <div id="liveVotesTrack" class="live-track">
        <span style="color:var(--dim)">Loading live student votes…</span>
      </div>
    </div>
  `;
  dom.toolsBanner.insertAdjacentElement("afterend", stack);
  dom.liveNotesTrack = document.getElementById("liveNotesTrack");
  dom.liveVotesTrack = document.getElementById("liveVotesTrack");
}

function jumpToSymbolAndNote(symbol, authorKey = null, reviewId = null) {
  const idx = LANGUAGES.findIndex((l) => l.symbol === symbol);
  if (idx < 0) return;

  if (state.highlightedSymbols && !state.highlightedSymbols.includes(symbol)) {
    state.highlightedSymbols = null;
  }
  if (state.activeGroup && LANGUAGES[idx].group !== state.activeGroup) {
    state.activeGroup = null;
  }

  if (authorKey) {
    state.expandedThreads.add(`${symbol}:${authorKey.trim().toLowerCase()}`);
  }
  state.focusTarget = { symbol, authorKey: authorKey ? authorKey.trim().toLowerCase() : null, reviewId };

  updateToolsBanner();
  openSideDrawer(idx);

  const tileBtn = dom.mainGrid.querySelector(`.t-main[data-index="${idx}"]`);
  if (tileBtn) {
    tileBtn.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

function pushLiveNote(item) {
  state.liveNotes = [item, ...state.liveNotes].slice(0, 12);
  renderLiveBars();
}

function pushLiveVote(item) {
  state.liveVotes = [item, ...state.liveVotes].slice(0, 12);
  renderLiveBars();
}

function renderLiveBars() {
  if (dom.liveNotesTrack) {
    if (state.liveNotes.length === 0) {
      dom.liveNotesTrack.innerHTML = `<span style="color:var(--dim)">No notes yet — open any language tile to share your lab or project note.</span>`;
    } else {
      dom.liveNotesTrack.innerHTML = state.liveNotes.map((item, idx) => `
        <button type="button" class="live-item" data-note-idx="${idx}">
          <b>${escapeHtml(item.symbol)}</b>
          <span>${escapeHtml(item.author)}: "${escapeHtml(item.preview)}"</span>
        </button>
      `).join("");

      dom.liveNotesTrack.querySelectorAll("[data-note-idx]").forEach((btn) => {
        btn.onclick = () => {
          const item = state.liveNotes[Number(btn.dataset.noteIdx)];
          if (item) jumpToSymbolAndNote(item.symbol, item.author, item.reviewId);
        };
      });
    }
  }

  if (dom.liveVotesTrack) {
    if (state.liveVotes.length === 0) {
      dom.liveVotesTrack.innerHTML = `<span style="color:var(--dim)">No votes yet — vote on any language inside its drawer.</span>`;
    } else {
      dom.liveVotesTrack.innerHTML = state.liveVotes.map((item) => `
        <button type="button" class="live-item" data-vote-sym="${escapeHtml(item.symbol)}">
          <b>${escapeHtml(item.symbol)}</b>
          <span>${escapeHtml(item.text)}</span>
        </button>
      `).join("");

      dom.liveVotesTrack.querySelectorAll("[data-vote-sym]").forEach((btn) => {
        btn.onclick = () => jumpToSymbolAndNote(btn.dataset.voteSym);
      });
    }
  }
}

async function syncVotesFromServer() {
  const rows = await fetchAllVotes();
  const nextCounts = {};
  const nextUserVotes = new Set();

  for (const row of rows) {
    const key = `${row.symbol}:${row.category}:${row.branch}`;
    nextCounts[key] = (nextCounts[key] || 0) + 1;
    if (state.userId && row.user_id === state.userId) {
      nextUserVotes.add(key);
    }
  }

  state.votes = nextCounts;
  state.userVotes = nextUserVotes;
  return rows;
}

function updateToolsBanner() {
  const parts = [];
  if (state.selectedBranch) {
    const branchObj = BRANCHES.find((b) => b.code === state.selectedBranch);
    if (branchObj) parts.push(`Common tools: ${branchObj.tools}`);
  }
  if (state.highlightedSymbols && state.highlightedSymbols.length > 0) {
    parts.push(`Path active: ${state.highlightedSymbols.join(" → ")}`);
  }

  dom.openPathBtn.classList.toggle("active", Boolean(state.highlightedSymbols));

  if (parts.length > 0) {
    dom.toolsBanner.innerHTML = `
      <span>${escapeHtml(parts.join(" · "))}</span>
      ${state.highlightedSymbols ? `<button type="button" class="pill" id="clearPathFilterBtn">Clear path</button>` : ""}
    `;
    const clearBtn = document.getElementById("clearPathFilterBtn");
    if (clearBtn) {
      clearBtn.onclick = () => {
        state.highlightedSymbols = null;
        history.replaceState(null, "", location.pathname + location.hash);
        updateToolsBanner();
        renderApp();
      };
    }
  } else {
    dom.toolsBanner.innerHTML = "";
  }
}

function matchesFilters(lang) {
  if (state.onlySaved && !state.savedSymbols.has(lang.symbol)) return false;
  if (state.highlightedSymbols && !state.highlightedSymbols.includes(lang.symbol)) return false;
  if (state.activeGroup && lang.group !== state.activeGroup) return false;
  if (state.selectedBranch && !lang.branches.includes(state.selectedBranch)) return false;
  if (state.selectedPlatform && !lang.platforms.includes(state.selectedPlatform)) return false;

  const query = state.searchQuery.trim().toLowerCase();
  if (!query) return true;

  const searchableText = [
    lang.symbol,
    lang.name,
    lang.year,
    lang.memory,
    lang.interop,
    ...lang.usedIn,
    lang.guide.full,
    ...lang.guide.capabilities
  ].join(" ").toLowerCase();

  return searchableText.includes(query);
}

function renderGroupChips() {
  const groupHtml = GROUPS.map((group) => `
    <button class="chip" style="--c:var(${group.colorVar})" aria-pressed="${state.activeGroup === group.id}" data-group="${group.id}">
      <i></i>${escapeHtml(group.short)}
    </button>
  `).join("");

  const savedHtml = `
    <button class="chip" style="--c:#f59e0b" aria-pressed="${state.onlySaved || state.savedSymbols.size > 0}" id="savedChip">
      ★ My Stack (${state.savedSymbols.size})
    </button>
  `;

  dom.groupChips.innerHTML = groupHtml + savedHtml;

  dom.groupChips.querySelectorAll(".chip[data-group]").forEach((btn) => {
    btn.onclick = () => {
      const targetGroup = btn.dataset.group;
      const isClearing = state.activeGroup === targetGroup;
      state.activeGroup = isClearing ? null : targetGroup;
      state.viewMode = "group";
      renderApp();

      if (!isClearing) {
        const section = dom.mainGrid.querySelector(`section.grp[data-group-id="${targetGroup}"]`);
        if (section) {
          section.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    };
  });

  const savedChip = document.getElementById("savedChip");
  if (savedChip) {
    savedChip.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleStackPopover(savedChip);
    };
  }
}

function renderTileHtml(lang, index, isMatch) {
  const topLabel = state.viewMode === "votes" ? `+${getTotalVotes(lang)}` : lang.year;
  const isCurrent = state.selectedIndex === index ? 'aria-current="true"' : "";

  return `
    <div class="t${isMatch ? "" : " off"}" style="--c:${getGroupCssColor(lang.group)}" ${isCurrent}>
      <button type="button" class="t-main" data-index="${index}">
        <small>${topLabel}</small>
        <span class="sym">${escapeHtml(lang.symbol)}</span>
        <span class="nm">${escapeHtml(lang.name)}</span>
      </button>
      <button type="button" class="q-btn" data-deep="${index}" aria-label="Learn more about ${escapeHtml(lang.name)}">?</button>
    </div>
  `;
}

function renderApp() {
  renderGroupChips();

  let visibleCount = 0;
  const indexedLanguages = LANGUAGES.map((lang, index) => ({ lang, index }));

  const buildTiles = (list) => list.map(({ lang, index }) => {
    const isMatch = matchesFilters(lang);
    if (isMatch) visibleCount++;
    return renderTileHtml(lang, index, isMatch);
  }).join("");

  if (state.viewMode !== "group") {
    const sorted = [...indexedLanguages].sort((a, b) => {
      if (state.viewMode === "year") {
        return a.lang.year - b.lang.year || a.index - b.index;
      }
      return getTotalVotes(b.lang) - getTotalVotes(a.lang) || a.index - b.index;
    });

    const heading = state.viewMode === "year" ? "Oldest to newest" : "Most voted";
    const subtext = state.viewMode === "year"
      ? "Year each language first appeared. Tile colour shows its group."
      : "Total votes in the selected branch. Tile colour shows its group.";

    dom.mainGrid.innerHTML = `
      <section class="grp" style="--c:var(--ink)">
        <div>
          <h2>${heading}</h2>
          <p>${subtext}</p>
        </div>
        <div class="tiles">${buildTiles(sorted)}</div>
      </section>
    `;
  } else {
    dom.mainGrid.innerHTML = GROUPS.map((group) => {
      const groupItems = indexedLanguages.filter(({ lang }) => lang.group === group.id);
      return `
        <section class="grp" data-group-id="${group.id}" style="--c:var(${group.colorVar})">
          <div>
            <h2>${escapeHtml(group.name)}</h2>
            <p>${escapeHtml(group.description)}</p>
          </div>
          <div class="tiles">${buildTiles(groupItems)}</div>
        </section>
      `;
    }).join("");
  }

  if (visibleCount === 0) {
    dom.mainGrid.innerHTML += `<p class="empty">No language matches that filter. Try a shorter word, or clear active filters.</p>`;
  }

  dom.countLabel.textContent = `${visibleCount} of ${LANGUAGES.length} shown`;
  dom.viewGroupBtn.setAttribute("aria-pressed", state.viewMode === "group");
  dom.viewYearBtn.setAttribute("aria-pressed", state.viewMode === "year");
  dom.viewVotesBtn.setAttribute("aria-pressed", state.viewMode === "votes");

  dom.mainGrid.querySelectorAll(".t-main").forEach((btn) => {
    btn.onclick = () => openSideDrawer(Number(btn.dataset.index));
  });

  dom.mainGrid.querySelectorAll(".q-btn").forEach((btn) => {
    btn.onclick = (event) => {
      event.stopPropagation();
      openDeepModal(Number(btn.dataset.deep));
    };
  });
}

function openPathFinder(initialBranch = null, initialGoal = null) {
  lastFocusedElement = document.activeElement;
  let chosenBranch = initialBranch || state.selectedBranch || "cs";
  let chosenGoal = initialGoal || "first_job";

  dom.deepModal.style.setProperty("--c", "var(--ink)");

  function syncPathUrl() {
    const params = new URLSearchParams();
    params.set("branch", chosenBranch);
    params.set("goal", chosenGoal);
    history.replaceState(null, "", `${location.pathname}?${params.toString()}`);
  }

  function renderPathBody() {
    syncPathUrl();
    const roadmap = getRoadmapFor(chosenBranch, chosenGoal, BRANCHES);

    dom.deepContent.innerHTML = `
      <div class="deep-head">
        <div>
          <div style="color:var(--dim);font-weight:700;font-size:11px;letter-spacing:.08em;text-transform:uppercase">
            Branch & Goal Path Finder
          </div>
          <h2 class="deep-title">${escapeHtml(roadmap.title)}</h2>
          <div class="deep-sub">${escapeHtml(roadmap.summary)}</div>
        </div>
        <button class="deep-close" id="closeDeepBtn" aria-label="Close">✕</button>
      </div>

      <div class="path-selectors">
        <div class="path-field">
          <label for="pfBranch">Your branch</label>
          <select id="pfBranch">
            ${BRANCHES.map((b) => `<option value="${b.code}" ${b.code === chosenBranch ? "selected" : ""}>${escapeHtml(b.name)}</option>`).join("")}
          </select>
        </div>
        <div class="path-field">
          <label for="pfGoal">Target goal</label>
          <select id="pfGoal">
            ${GOALS.map((g) => `<option value="${g.id}" ${g.id === chosenGoal ? "selected" : ""}>${escapeHtml(g.label)}</option>`).join("")}
          </select>
        </div>
      </div>

      <div class="deep-section">
        <h4>Recommended learning sequence</h4>
        <div class="path-steps">
          ${roadmap.picks.map((pick) => {
            const langIndex = LANGUAGES.findIndex((l) => l.symbol === pick.symbol);
            const lang = LANGUAGES[langIndex];
            const colorVar = lang ? getGroupCssColor(lang.group) : "var(--ink)";
            const yearLabel = lang ? lang.year : "";
            const nameLabel = lang ? lang.name : pick.symbol;

            return `
              <div class="path-step" style="--c:${colorVar}">
                <div class="path-tile-badge" aria-hidden="true">
                  <small>${yearLabel}</small>
                  <span class="path-step-sym">${escapeHtml(pick.symbol)}</span>
                </div>
                <div class="path-step-body">
                  <h5>${escapeHtml(pick.step)} — ${escapeHtml(nameLabel)}</h5>
                  <p>${escapeHtml(pick.reason)}</p>
                </div>
                ${langIndex >= 0 ? `<button type="button" class="pill" data-inspect="${langIndex}">Guide</button>` : ""}
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <div class="deep-section">
        <h4>Core tools for ${escapeHtml(roadmap.branchName)}</h4>
        <div>
          ${roadmap.tools.split(",").map((tool) => `<span class="deep-chip">${escapeHtml(tool.trim())}</span>`).join("")}
        </div>
      </div>

      <div class="path-footer">
        <button type="button" class="btn-solid" id="highlightPathBtn">Highlight on table</button>
        <button type="button" class="pill" id="copyPathLinkBtn">Copy share link</button>
        <button type="button" class="pill" id="resetPathBtn">Show all languages</button>
      </div>
    `;

    document.getElementById("closeDeepBtn").onclick = closeDeepModal;
    document.getElementById("pfBranch").onchange = (e) => {
      chosenBranch = e.target.value;
      renderPathBody();
    };
    document.getElementById("pfGoal").onchange = (e) => {
      chosenGoal = e.target.value;
      renderPathBody();
    };

    dom.deepContent.querySelectorAll("[data-inspect]").forEach((btn) => {
      btn.onclick = () => openDeepModal(Number(btn.dataset.inspect));
    });

    document.getElementById("highlightPathBtn").onclick = () => {
      state.highlightedSymbols = roadmap.picks.map((p) => p.symbol);
      state.activeGroup = null;
      state.selectedBranch = "";
      state.selectedPlatform = "";
      dom.branchSelect.value = "";
      dom.platformSelect.value = "";
      updateToolsBanner();
      renderApp();
      closeDeepModal();
    };

    document.getElementById("copyPathLinkBtn").onclick = async () => {
      const btn = document.getElementById("copyPathLinkBtn");
      try {
        await navigator.clipboard.writeText(location.href);
        btn.textContent = "Link copied!";
        setTimeout(() => { btn.textContent = "Copy share link"; }, 1800);
      } catch {
        prompt("Copy this roadmap link:", location.href);
      }
    };

    document.getElementById("resetPathBtn").onclick = () => {
      state.highlightedSymbols = null;
      history.replaceState(null, "", location.pathname);
      updateToolsBanner();
      renderApp();
      closeDeepModal();
    };
  }

  renderPathBody();
  dom.deepModal.classList.add("open");
  dom.deepBackdrop.classList.add("on");
  document.body.style.overflow = "hidden";
  document.getElementById("closeDeepBtn").focus();
  dom.deepBackdrop.onclick = closeDeepModal;
}

function renderSingleNoteHtml(rev, upvoteCount, hasUpvoted) {
  const branchName = BRANCHES.find((b) => b.code === rev.branch)?.name || rev.branch;
  const dateStr = new Date(rev.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  const isOwner = state.userId && rev.user_id === state.userId;

  return `
    <div class="rev-single" data-rev-id="${rev.id}">
      <div class="rev-meta">
        <span>${escapeHtml(branchName)}${rev.updated_at ? " · edited" : ""}</span>
        <span>${escapeHtml(dateStr)}</span>
      </div>
      <p class="rev-text">${escapeHtml(rev.note)}</p>
      <div class="rev-actions">
        <button type="button" class="rev-upvote" data-upvote-rev="${rev.id}" aria-pressed="${hasUpvoted}">
          ▲ Helpful ${upvoteCount > 0 ? `(${upvoteCount})` : ""}
        </button>
        ${isOwner ? `
          <button type="button" class="rev-act-btn" data-edit-rev="${rev.id}">Edit</button>
          <button type="button" class="rev-act-btn del" data-del-rev="${rev.id}">Delete</button>
        ` : ""}
      </div>
    </div>
  `;
}

async function loadDrawerReviews(symbol) {
  const container = document.getElementById("drawerReviewsList");
  if (!container) return;

  const reviews = await fetchReviewsForSymbol(symbol);
  if (reviews.length === 0) {
    container.innerHTML = `<p style="font-size:13px;color:var(--dim)">No student notes yet. Add how you used ${escapeHtml(symbol)} in labs, projects, or interviews.</p>`;
    return;
  }

  const upvoteRows = await fetchUpvotesForReviews(reviews.map((r) => r.id));
  const upvoteCounts = new Map();
  const userUpvotedSet = new Set();

  for (const u of upvoteRows) {
    upvoteCounts.set(u.review_id, (upvoteCounts.get(u.review_id) || 0) + 1);
    if (state.userId && u.user_id === state.userId) {
      userUpvotedSet.add(u.review_id);
    }
  }

  const grouped = [];
  const byAuthor = new Map();

  for (const rev of reviews) {
    const key = rev.author_name.trim().toLowerCase();
    if (!byAuthor.has(key)) {
      const entry = { key, authorName: rev.author_name.trim(), items: [rev] };
      byAuthor.set(key, entry);
      grouped.push(entry);
    } else {
      byAuthor.get(key).items.push(rev);
    }
  }

  grouped.sort((a, b) => {
    const aVotes = a.items.reduce((s, r) => s + (upvoteCounts.get(r.id) || 0), 0);
    const bVotes = b.items.reduce((s, r) => s + (upvoteCounts.get(r.id) || 0), 0);
    return bVotes - aVotes;
  });

  container.innerHTML = grouped.map((group) => {
    const latest = group.items[0];
    const extraItems = group.items.slice(1);
    const threadKey = `${symbol}:${group.key}`;
    const isExpanded = state.expandedThreads.has(threadKey);
    const isFocused = state.focusTarget &&
      state.focusTarget.symbol === symbol &&
      state.focusTarget.authorKey === group.key;

    return `
      <div class="rev-card${isFocused ? " pulse-hit" : ""}" data-thread-key="${escapeHtml(threadKey)}">
        <div class="rev-meta" style="margin-bottom:6px">
          <strong>${escapeHtml(group.authorName)}</strong>
          ${extraItems.length > 0 ? `
            <button type="button" class="rev-group-pill" data-toggle-thread="${escapeHtml(threadKey)}">
              ${isExpanded ? "Hide extra" : `${group.items.length} posts · tap/hold`}
            </button>
          ` : ""}
        </div>
        ${renderSingleNoteHtml(latest, upvoteCounts.get(latest.id) || 0, userUpvotedSet.has(latest.id))}
        ${extraItems.length > 0 && isExpanded ? `
          <div class="rev-thread-extra">
            ${extraItems.map((item) => renderSingleNoteHtml(item, upvoteCounts.get(item.id) || 0, userUpvotedSet.has(item.id))).join("")}
          </div>
        ` : ""}
      </div>
    `;
  }).join("");

  if (state.focusTarget && state.focusTarget.symbol === symbol) {
    const hitCard = container.querySelector(".rev-card.pulse-hit");
    if (hitCard) {
      hitCard.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => hitCard.classList.remove("pulse-hit"), 1800);
    }
    state.focusTarget = null;
  }

  container.querySelectorAll("[data-upvote-rev]").forEach((btn) => {
    btn.onclick = async () => {
      if (!state.userId) {
        state.userId = (await ensureSession())?.id || null;
      }
      if (!state.userId) return;

      const revId = btn.dataset.upvoteRev;
      const alreadyUpvoted = userUpvotedSet.has(revId);
      await toggleReviewUpvote({ reviewId: revId, userId: state.userId, alreadyUpvoted });
      await loadDrawerReviews(symbol);
    };
  });

  container.querySelectorAll("[data-toggle-thread]").forEach((btn) => {
    const tKey = btn.dataset.toggleThread;
    btn.onclick = () => {
      if (state.expandedThreads.has(tKey)) state.expandedThreads.delete(tKey);
      else state.expandedThreads.add(tKey);
      loadDrawerReviews(symbol);
    };
  });

  container.querySelectorAll(".rev-card[data-thread-key]").forEach((card) => {
    let pressTimer = null;
    const tKey = card.dataset.threadKey;
    card.addEventListener("touchstart", () => {
      pressTimer = setTimeout(() => {
        if (state.expandedThreads.has(tKey)) state.expandedThreads.delete(tKey);
        else state.expandedThreads.add(tKey);
        loadDrawerReviews(symbol);
      }, 450);
    }, { passive: true });
    card.addEventListener("touchend", () => clearTimeout(pressTimer));
    card.addEventListener("touchmove", () => clearTimeout(pressTimer));
  });

  container.querySelectorAll("[data-edit-rev]").forEach((btn) => {
    btn.onclick = async () => {
      const revId = btn.dataset.editRev;
      const target = reviews.find((r) => String(r.id) === String(revId));
      if (!target || !state.userId) return;

      const updated = prompt("Edit your note (10 to 280 characters):", target.note);
      if (updated === null) return;
      const trimmed = updated.trim();
      if (trimmed.length < 10 || trimmed.length > 280) {
        alert("Please enter between 10 and 280 characters.");
        return;
      }

      const { error } = await updateLanguageReview({ id: revId, userId: state.userId, note: trimmed });
      if (error) {
        alert(error.message || "Could not update note.");
        return;
      }
      await loadDrawerReviews(symbol);
    };
  });

  container.querySelectorAll("[data-del-rev]").forEach((btn) => {
    btn.onclick = async () => {
      const revId = btn.dataset.delRev;
      if (!state.userId) return;
      if (!confirm("Delete your note permanently?")) return;

      const { error } = await deleteLanguageReview({ id: revId, userId: state.userId });
      if (error) {
        alert(error.message || "Could not delete note.");
        return;
      }
      await loadDrawerReviews(symbol);
    };
  });
}

function openSideDrawer(index) {
  state.selectedIndex = index;
  const lang = LANGUAGES[index];
  const group = getGroupById(lang.group);

  history.replaceState(null, "", "#" + encodeURIComponent(lang.symbol));

  dom.sideDrawer.style.setProperty("--c", getGroupCssColor(lang.group));
  dom.sideDrawer.classList.add("open");

  const branchNames = lang.branches.map((code) => BRANCHES.find((b) => b.code === code)?.name || code);
  const platformNames = lang.platforms.map((code) => PLATFORMS.find((p) => p.code === code)?.name || code);
  const siblings = LANGUAGES
    .map((item, idx) => ({ item, idx }))
    .filter(({ item, idx }) => item.group === lang.group && idx !== index);

  const activeBranchLabel = state.selectedBranch
    ? (BRANCHES.find((b) => b.code === state.selectedBranch)?.name || state.selectedBranch)
    : "All branches";

  dom.sideDrawer.innerHTML = `
    <button class="x" id="closeDrawerBtn">Close</button>
    <div class="big sym">${escapeHtml(lang.symbol)}</div>
    <h2 style="margin:6px 0 0;font-size:26px">${escapeHtml(lang.name)}</h2>
    <p style="color:var(--dim)">${escapeHtml(group.name)} · first released ${lang.year}</p>

    <button class="pill" id="compareToggleBtn" aria-pressed="${state.compareIndices.includes(index)}">
      ${state.compareIndices.includes(index) ? "Remove from compare" : "Add to compare"}
    </button>
    <button class="pill" id="openDeepFromDrawerBtn">Full guide & example</button>
    <button class="pill" id="saveStackBtn" aria-pressed="${state.savedSymbols.has(lang.symbol)}">
      ${state.savedSymbols.has(lang.symbol) ? "★ Saved in My Stack" : "☆ Save to My Stack"}
    </button>

    <h3>Student votes (${escapeHtml(activeBranchLabel)})</h3>
    <div class="vote-row">
      ${VOTE_CATEGORIES.map((cat) => {
        const count = getVoteCount(lang.symbol, cat.id);
        const voted = hasUserVoted(lang.symbol, cat.id);
        return `
          <button type="button" class="vote-pill" data-vote-cat="${cat.id}" aria-pressed="${voted}">
            <span>${escapeHtml(cat.label)}</span>
            <b>${count}</b>
          </button>
        `;
      }).join("")}
    </div>

    <h3>How it manages memory</h3>
    <p>${escapeHtml(lang.memory)}</p>

    <h3>How it connects to other code</h3>
    <p>${escapeHtml(lang.interop)}</p>

    <h3>Where it shows up</h3>
    <p>${lang.usedIn.map((item) => `<span class="pill">${escapeHtml(item)}</span>`).join("")}</p>

    <h3>Commonly used in</h3>
    <p>${branchNames.map((b) => `<span class="pill">${escapeHtml(b)}</span>`).join("")}</p>

    <h3>Runs on</h3>
    <p>${platformNames.map((p) => `<span class="pill">${escapeHtml(p)}</span>`).join("")}</p>

    <h3>Student career notes</h3>
    <div class="disclaimer-board" role="note">
      <strong>Disclaimer:</strong> Please post responsibly. Share genuine lab, project, or placement insights only — abusive, spam, or misleading posts are strictly prohibited.
    </div>
    <form class="rev-form" id="reviewForm">
      <div class="rev-form-row">
        <input id="revName" type="text" maxlength="40" placeholder="Your name (e.g. Dileep)" required>
        <select id="revBranch" aria-label="Your branch">
          ${BRANCHES.map((b) => `<option value="${b.code}" ${b.code === (state.selectedBranch || "cs") ? "selected" : ""}>${escapeHtml(b.name)}</option>`).join("")}
        </select>
      </div>
      <textarea id="revNote" maxlength="280" placeholder="Where did you use ${escapeHtml(lang.name)}? (lab, internship, placement prep...)" required></textarea>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
        <span class="rev-status" id="revStatus"></span>
        <button type="submit" class="btn-solid">Post note</button>
      </div>
    </form>
    <div class="rev-list" id="drawerReviewsList">
      <p style="font-size:13px;color:var(--dim)">Loading notes…</p>
    </div>

    <h3>Others in this group</h3>
    <p>${siblings.map(({ item, idx }) => `<button class="pill" data-sibling="${idx}">${escapeHtml(item.name)}</button>`).join("")}</p>
  `;

  document.getElementById("closeDrawerBtn").onclick = closeSideDrawer;
  document.getElementById("compareToggleBtn").onclick = () => {
    toggleCompare(index);
    openSideDrawer(index);
  };
  document.getElementById("openDeepFromDrawerBtn").onclick = () => openDeepModal(index);
  document.getElementById("saveStackBtn").onclick = () => {
    if (state.savedSymbols.has(lang.symbol)) {
      state.savedSymbols.delete(lang.symbol);
    } else {
      state.savedSymbols.add(lang.symbol);
    }
    localStorage.setItem("cspt_saved", JSON.stringify([...state.savedSymbols]));
    openSideDrawer(index);
  };

  dom.sideDrawer.querySelectorAll("[data-vote-cat]").forEach((btn) => {
    btn.onclick = async () => {
      if (!state.userId) {
        state.userId = (await ensureSession())?.id || null;
      }
      if (!state.userId) return;

      const category = btn.dataset.voteCat;
      const branch = getActiveBranchKey();
      const key = `${lang.symbol}:${category}:${branch}`;
      const alreadyVoted = state.userVotes.has(key);

      if (alreadyVoted) {
        state.userVotes.delete(key);
        state.votes[key] = Math.max(0, (state.votes[key] || 1) - 1);
      } else {
        state.userVotes.add(key);
        state.votes[key] = (state.votes[key] || 0) + 1;
      }

      openSideDrawer(index);
      renderApp();

      const { error } = await toggleLanguageVote({
        userId: state.userId,
        symbol: lang.symbol,
        category,
        branch,
        alreadyVoted
      });

      if (error) {
        await syncVotesFromServer();
        if (state.selectedIndex === index) openSideDrawer(index);
        renderApp();
      }
    };
  });

  const reviewForm = document.getElementById("reviewForm");
  reviewForm.onsubmit = async (e) => {
    e.preventDefault();
    const statusEl = document.getElementById("revStatus");
    const authorName = document.getElementById("revName").value.trim();
    const branch = document.getElementById("revBranch").value;
    const note = document.getElementById("revNote").value.trim();

    if (authorName.length < 2 || note.length < 10) {
      statusEl.textContent = "Please enter your name and at least 10 characters.";
      return;
    }

    if (!state.userId) {
      state.userId = (await ensureSession())?.id || null;
    }
    if (!state.userId) {
      statusEl.textContent = "Could not connect. Check Anonymous Sign-Ins in Supabase.";
      return;
    }

    statusEl.textContent = "Posting…";
    const { error } = await submitLanguageReview({
      userId: state.userId,
      symbol: lang.symbol,
      branch,
      authorName,
      note
    });

    if (error) {
      statusEl.textContent = error.message || "Could not post note.";
      return;
    }

    document.getElementById("revNote").value = "";
    statusEl.textContent = "Posted.";
    await loadDrawerReviews(lang.symbol);
  };

  dom.sideDrawer.querySelectorAll("[data-sibling]").forEach((btn) => {
    btn.onclick = () => openSideDrawer(Number(btn.dataset.sibling));
  });

  loadDrawerReviews(lang.symbol);
  renderApp();
}

function closeSideDrawer() {
  state.selectedIndex = null;
  dom.sideDrawer.classList.remove("open");
  history.replaceState(null, "", location.pathname);
  renderApp();
}

function openDeepModal(index) {
  lastFocusedElement = document.activeElement;
  const lang = LANGUAGES[index];
  const group = getGroupById(lang.group);
  const guide = lang.guide;

  const branchNames = lang.branches.map((code) => BRANCHES.find((b) => b.code === code)?.name || code);
  const platformNames = lang.platforms.map((code) => PLATFORMS.find((p) => p.code === code)?.name || code);

  dom.deepModal.style.setProperty("--c", getGroupCssColor(lang.group));
  dom.deepContent.innerHTML = `
    <div class="deep-head">
      <div>
        <div style="color:var(--c);font-weight:800;font-size:11px;letter-spacing:.08em;text-transform:uppercase">
          ${escapeHtml(group.name)} · ${lang.year}
        </div>
        <h2 class="deep-title" style="color:var(--c)">${escapeHtml(guide.full)}</h2>
        <div class="deep-sub">${escapeHtml(lang.symbol)} · ${escapeHtml(lang.name)} · ${branchNames.join(" · ")}</div>
      </div>
      <button class="deep-close" id="closeDeepBtn" aria-label="Close details">✕</button>
    </div>

    <div class="deep-section">
      <h4>What it is</h4>
      <p>${escapeHtml(guide.what)}</p>
    </div>

    <div class="deep-section">
      <h4>What it exactly does</h4>
      <p>${escapeHtml(guide.does)}</p>
    </div>

    <div class="deep-section">
      <h4>What you can build with it</h4>
      <ul class="deep-list">
        ${guide.capabilities.map((cap) => `<li>${escapeHtml(cap)}</li>`).join("")}
      </ul>
    </div>

    <div class="deep-section">
      <h4>Quick example</h4>
      <div class="deep-code">${escapeHtml(guide.example)}</div>
    </div>

    <div class="deep-section">
      <h4>When to use / When not</h4>
      <p>${escapeHtml(guide.when)}</p>
    </div>

    <div class="deep-section">
      <h4>Stack details</h4>
      <div>
        ${branchNames.map((b) => `<span class="deep-chip">${escapeHtml(b)}</span>`).join("")}
        ${platformNames.map((p) => `<span class="deep-chip">${escapeHtml(p)}</span>`).join("")}
      </div>
      <p style="margin-top:10px;font-size:11.5px;color:var(--dim)">
        Memory: ${escapeHtml(lang.memory)}<br>
        Connects: ${escapeHtml(lang.interop)}
      </p>
    </div>
  `;

  dom.deepModal.classList.add("open");
  dom.deepBackdrop.classList.add("on");
  document.body.style.overflow = "hidden";

  const closeBtn = document.getElementById("closeDeepBtn");
  closeBtn.onclick = closeDeepModal;
  closeBtn.focus();
  dom.deepBackdrop.onclick = closeDeepModal;
}

function closeDeepModal() {
  dom.deepModal.classList.remove("open");
  dom.deepBackdrop.classList.remove("on");
  document.body.style.overflow = "";
  if (lastFocusedElement && lastFocusedElement.focus) {
    lastFocusedElement.focus();
  }
}

function toggleCompare(index) {
  if (state.compareIndices.includes(index)) {
    state.compareIndices = state.compareIndices.filter((i) => i !== index);
  } else {
    state.compareIndices = [...state.compareIndices.slice(-1), index];
  }
  renderCompareTray();
}

function renderCompareTray() {
  const count = state.compareIndices.length;
  dom.compareTray.classList.toggle("on", count > 0);

  if (count === 0) {
    dom.compareTray.innerHTML = "";
    return;
  }

  const names = state.compareIndices.map((i) => escapeHtml(LANGUAGES[i].name)).join(" vs ");
  const promptText = count < 2 ? " (pick one more)" : "";
  const compareBtn = count === 2 ? `<button id="runCompareBtn">Compare</button>` : "";

  dom.compareTray.innerHTML = `${names}${promptText}${compareBtn}<button id="clearCompareBtn">Clear</button>`;

  document.getElementById("clearCompareBtn").onclick = () => {
    state.compareIndices = [];
    renderCompareTray();
    if (state.selectedIndex !== null) openSideDrawer(state.selectedIndex);
  };

  if (count === 2) {
    document.getElementById("runCompareBtn").onclick = openCompareView;
  }
}

function openCompareView() {
  const [langA, langB] = state.compareIndices.map((i) => LANGUAGES[i]);
  const rows = [
    ["Group", (l) => getGroupById(l.group).name],
    ["Released", (l) => l.year],
    ["Memory", (l) => l.memory],
    ["Connects via", (l) => l.interop],
    ["Used in", (l) => l.usedIn.join(", ")]
  ];

  state.selectedIndex = null;
  dom.sideDrawer.style.setProperty("--c", "var(--ink)");
  dom.sideDrawer.classList.add("open");
  dom.sideDrawer.innerHTML = `
    <button class="x" id="closeDrawerBtn">Close</button>
    <h2 style="margin:6px 0 0;font-size:24px">${escapeHtml(langA.name)} vs ${escapeHtml(langB.name)}</h2>
    <table class="cmp">
      <tr><th></th><th>${escapeHtml(langA.name)}</th><th>${escapeHtml(langB.name)}</th></tr>
      ${rows.map(([label, getter]) => `
        <tr>
          <th>${label}</th>
          <td>${escapeHtml(getter(langA))}</td>
          <td>${escapeHtml(getter(langB))}</td>
        </tr>
      `).join("")}
      <tr>
        <th>Syntax example</th>
        <td><pre class="cmp-code">${escapeHtml(langA.guide.example)}</pre></td>
        <td><pre class="cmp-code">${escapeHtml(langB.guide.example)}</pre></td>
      </tr>
    </table>
  `;

  document.getElementById("closeDrawerBtn").onclick = closeSideDrawer;
  document.getElementById("closeDrawerBtn").focus();
}

async function init() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  dom.branchSelect.innerHTML =
    `<option value="">All branches</option>` +
    BRANCHES.map((b) => `<option value="${b.code}">${b.name}</option>`).join("");

  dom.platformSelect.innerHTML =
    `<option value="">All platforms</option>` +
    PLATFORMS.map((p) => `<option value="${p.code}">${p.name}</option>`).join("");

  dom.searchInput.oninput = (e) => {
    state.searchQuery = e.target.value;
    renderApp();
  };

  dom.viewGroupBtn.onclick = () => { state.viewMode = "group"; renderApp(); };
  dom.viewYearBtn.onclick = () => { state.viewMode = "year"; renderApp(); };
  dom.viewVotesBtn.onclick = () => { state.viewMode = "votes"; renderApp(); };
  dom.openPathBtn.onclick = () => openPathFinder();

  dom.branchSelect.onchange = (e) => {
    state.selectedBranch = e.target.value;
    state.highlightedSymbols = null;
    updateToolsBanner();
    renderApp();
    if (state.selectedIndex !== null) openSideDrawer(state.selectedIndex);
  };

  dom.platformSelect.onchange = (e) => {
    state.selectedPlatform = e.target.value;
    state.highlightedSymbols = null;
    updateToolsBanner();
    renderApp();
  };

  window.addEventListener("keydown", (e) => {
    if (state.selectedIndex !== null && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        openSideDrawer((state.selectedIndex + 1) % LANGUAGES.length);
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        openSideDrawer((state.selectedIndex - 1 + LANGUAGES.length) % LANGUAGES.length);
        return;
      }
    }
    if (e.key === "Escape") {
      closeStackPopover();
      if (dom.deepModal.classList.contains("open")) {
        closeDeepModal();
      } else if (state.selectedIndex !== null) {
        closeSideDrawer();
      }
    }
    if (e.key === "/" && document.activeElement !== dom.searchInput) {
      e.preventDefault();
      dom.searchInput.focus();
    }
  });

  const topBtn = document.createElement("button");
  topBtn.id = "scrollTopBtn";
  topBtn.type = "button";
  topBtn.className = "top-btn";
  topBtn.setAttribute("aria-label", "Scroll back to top");
  topBtn.textContent = "↑ Top";
  topBtn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
  document.body.appendChild(topBtn);

  window.addEventListener("scroll", () => {
    topBtn.classList.toggle("show", window.scrollY > 320);
  }, { passive: true });
  mountLiveFeedBars();
  const shared = getSharedStackFromUrl();
  if (shared.length) {
    shared.forEach(sym => state.saved.add(sym));
    saveState();
    const banner = document.createElement("div");
    banner.id = "sharedStackBanner";
    banner.className = "feed-bar";
    banner.style.marginBottom = "10px";
    banner.innerHTML = `<span class="pill" style="border-color:rgba(245,158,11,.35);color:#fbbf24">★ Shared Stack</span><span style="font-size:12.5px;color:var(--dim)">Loaded ${shared.length} starred languages from link (${shared.join(", ")}).</span><button type="button" class="pill" style="margin-left:auto;font-size:11.5px" id="dismissSharedBtn">Dismiss</button>`;
    dom.grid.parentNode.insertBefore(banner, dom.grid);
    document.getElementById("dismissSharedBtn").onclick = () => {
      banner.remove();
      history.replaceState(null, "", location.pathname);
    };
  }
  renderApp();

  const urlParams = new URLSearchParams(location.search);
  const sharedBranch = urlParams.get("branch");
  const sharedGoal = urlParams.get("goal");
  if (sharedBranch && sharedGoal) {
    openPathFinder(sharedBranch, sharedGoal);
  } else {
    let initialSymbol = "";
    try {
      initialSymbol = decodeURIComponent(location.hash.slice(1));
    } catch {}
    if (initialSymbol) {
      const foundIndex = LANGUAGES.findIndex((l) => l.symbol === initialSymbol);
      if (foundIndex >= 0) openSideDrawer(foundIndex);
    }
  }

  const user = await ensureSession();
  state.userId = user?.id || null;

  const [voteRows, recentRevs] = await Promise.all([
    syncVotesFromServer(),
    fetchRecentReviews(12)
  ]);

  state.liveNotes = recentRevs.map((r) => ({
    reviewId: r.id,
    symbol: r.symbol,
    author: r.author_name,
    preview: r.note.length > 42 ? `${r.note.slice(0, 42)}…` : r.note
  }));

  state.liveVotes = voteRows.slice(0, 12).map((v) => {
    const catLabel = VOTE_CATEGORIES.find((c) => c.id === v.category)?.label || v.category;
    return { symbol: v.symbol, text: `+1 ${catLabel}` };
  });

  renderLiveBars();
  renderApp();
  if (state.selectedIndex !== null) openSideDrawer(state.selectedIndex);

  subscribeToLive({
    onVoteChange: async (payload) => {
      await syncVotesFromServer();
      renderApp();
      if (state.selectedIndex !== null) openSideDrawer(state.selectedIndex);

      if (payload.eventType === "INSERT" && payload.new) {
        const catLabel = VOTE_CATEGORIES.find((c) => c.id === payload.new.category)?.label || payload.new.category;
        pushLiveVote({ symbol: payload.new.symbol, text: `+1 ${catLabel}` });
      }
    },
    onReviewChange: async (payload) => {
      const row = payload.new || payload.old;
      if (row && state.selectedIndex !== null && LANGUAGES[state.selectedIndex].symbol === row.symbol) {
        await loadDrawerReviews(row.symbol);
      }
      if (payload.eventType === "INSERT" && payload.new) {
        pushLiveNote({
          reviewId: payload.new.id,
          symbol: payload.new.symbol,
          author: payload.new.author_name,
          preview: payload.new.note.length > 42 ? `${payload.new.note.slice(0, 42)}…` : payload.new.note
        });
      }
    }
  });
}

init();





