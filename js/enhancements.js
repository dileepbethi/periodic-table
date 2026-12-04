const SUPABASE_URL = "https://ycudoeolppofwvyjnkcv.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InljdWRvZW9scHBvZnd2eWpua2N2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYyMjUwNzksImV4cCI6MjExMTgwMTA3OX0.mK9_Lrg6wi-qURfFJkLJbRM0aez1bTuDJY3Yzmmx4yo";

const INTERVIEW_QA = {
  C: [
    ["Difference between stack and heap allocation?", "Stack is automatic, LIFO, fast, and scoped to function calls; heap is manually managed via malloc/free and persists until freed."],
    ["What does volatile prevent the compiler from doing?", "It stops the compiler from caching a variable in a CPU register, forcing fresh memory reads (essential for hardware registers and ISRs)."],
    ["What is a dangling pointer vs a memory leak?", "A dangling pointer points to freed memory; a memory leak happens when allocated heap memory loses all references without being freed."]
  ],
  Cpp: [
    ["What is RAII in C++?", "Resource Acquisition Is Initialization ties resource lifetime (memory, file handles, locks) to object scope so destructors clean up automatically."],
    ["How does virtual dispatch (vtable) work?", "Classes with virtual functions store a hidden vptr pointing to a vtable of function pointers, resolving overrides at runtime."],
    ["Difference between std::unique_ptr and std::shared_ptr?", "unique_ptr enforces single ownership with zero overhead; shared_ptr uses atomic reference counting for shared ownership."]
  ],
  Rs: [
    ["What are Rust's three ownership rules?", "Each value has one owner; there can only be one owner at a time; when the owner goes out of scope, the value is dropped."],
    ["Difference between &T and &mut T?", "You can have many immutable borrows (&T) simultaneously OR one mutable borrow (&mut T), preventing data races at compile time."],
    ["When do you use Box<T> vs Rc<T> vs Arc<T>?", "Box<T> for single-owner heap allocation, Rc<T> for single-threaded shared ownership, and Arc<T> for thread-safe atomic reference counting."]
  ],
  Py: [
    ["What is the Python GIL and when does it matter?", "The Global Interpreter Lock allows only one thread to execute Python bytecode at a time—limiting CPU-bound threads (use multiprocessing), though I/O-bound threads still benefit."],
    ["Difference between a list, tuple, and generator?", "Lists are mutable arrays, tuples are immutable sequences, and generators yield items lazily on demand with O(1) memory."],
    ["How do decorators work under the hood?", "A decorator is a higher-order function that takes a function and returns a wrapped function using closures (@wrap syntax)."]
  ],
  Js: [
    ["Explain the Event Loop, microtasks, and macrotasks.", "Call stack runs synchronous code first, then drains all microtasks (Promises/queueMicrotask) before taking the next macrotask (setTimeout/I/O)."],
    ["What is a closure in JavaScript?", "A closure is a function bundled with its lexical scope, allowing inner functions to access outer variables even after the outer function returns."],
    ["Difference between == and ===?", "=== checks both value and type without coercion; == performs implicit type coercion before comparing."]
  ],
  Ts: [
    ["Difference between interface and type alias?", "Both shape objects, but interfaces support declaration merging and extends, while type aliases handle unions, intersections, and mapped types."],
    ["What is unknown vs any?", "any disables type checking completely; unknown forces you to narrow the type safely before using the value."],
    ["How do generics improve type safety?", "Generics parameterize types across functions and classes so input and output types stay linked without losing inference."]
  ],
  Jv: [
    ["Difference between JDK, JRE, and JVM?", "JVM executes bytecode, JRE = JVM + standard libraries to run apps, and JDK = JRE + compiler (javac) and dev tools."],
    ["How does HashMap handle collisions in modern Java?", "Buckets store entries in a linked list and convert to a balanced Red-Black tree once a bucket exceeds 8 nodes (Java 8+)."],
    ["Difference between final, finally, and finalize?", "final restricts inheritance/mutation, finally always executes after try/catch, and finalize (deprecated) ran before GC."]
  ],
  Go: [
    ["How do goroutines differ from OS threads?", "Goroutines start with a tiny ~2KB growable stack multiplexed onto OS threads by Go's M:N runtime scheduler."],
    ["What does 'share memory by communicating' mean?", "Instead of guarding shared variables with mutexes, goroutines pass ownership of data safely over typed channels."],
    ["How are interfaces satisfied in Go?", "Implicitly—any type that implements all methods of an interface satisfies it without an 'implements' keyword."]
  ],
  Sql: [
    ["Difference between INNER JOIN, LEFT JOIN, and FULL JOIN?", "INNER returns matching rows in both tables; LEFT keeps all left rows with NULLs for unmatched right rows; FULL keeps all rows from both."],
    ["How does a B-Tree index speed up queries—and when does it hurt?", "It cuts lookup time from O(n) table scans to O(log n), but slows down INSERT/UPDATE/DELETE because indexes must also be updated."],
    ["Difference between WHERE and HAVING?", "WHERE filters rows before GROUP BY aggregation; HAVING filters grouped results after aggregation."]
  ]
};

function getAnonId() {
  let id = localStorage.getItem("cspt_anon_uid");
  if (!id) {
    id = "anon_" + Math.random().toString(36).slice(2, 11);
    localStorage.setItem("cspt_anon_uid", id);
  }
  return id;
}

// 1. Shareable My Stack (?stack=Rs,Cs,Ph + Copy link button inside My Stack popover)
function initShareableStack() {
  const param = new URLSearchParams(location.search).get("stack");
  if (param) {
    const incoming = param.split(",").map(s => s.trim()).filter(Boolean).slice(0, 15);
    if (incoming.length) {
      let existing = [];
      try { existing = JSON.parse(localStorage.getItem("cspt_saved_v1") || "[]"); } catch {}
      const merged = [...new Set([...existing, ...incoming])];
      localStorage.setItem("cspt_saved_v1", JSON.stringify(merged));
      if (!sessionStorage.getItem("cspt_stack_loaded")) {
        sessionStorage.setItem("cspt_stack_loaded", "1");
        location.reload();
        return;
      }
      sessionStorage.removeItem("cspt_stack_loaded");
      const tl = document.getElementById("tl");
      if (tl && !document.getElementById("sharedStackBanner")) {
        const banner = document.createElement("div");
        banner.id = "sharedStackBanner";
        banner.style.cssText = "max-width:1320px;margin:0 auto 12px;padding:10px 14px;background:var(--card);border:1px solid rgba(245,158,11,.35);border-radius:10px;display:flex;flex-wrap:wrap;align-items:center;gap:10px;font-size:13px";
        banner.innerHTML = `<span class="pill" style="border-color:rgba(245,158,11,.4);color:#fbbf24;font-weight:600">★ Shared Stack</span><span style="color:var(--dim)">Loaded ${incoming.length} starred languages: <strong style="color:var(--ink)">${incoming.join(", ")}</strong></span><button type="button" id="dismissSharedStack" class="pill" style="margin-left:auto;font-size:12px">Dismiss</button>`;
        tl.parentNode.insertBefore(banner, tl);
        banner.querySelector("#dismissSharedStack").onclick = () => {
          banner.remove();
          history.replaceState(null, "", location.pathname);
        };
      }
    }
  }

  // Watch DOM for the My Stack popover ("Highlight saved on table" button)
  const obs = new MutationObserver(() => {
    const buttons = [...document.querySelectorAll("button")];
    const highlightBtn = buttons.find(b => /Highlight saved on table/i.test(b.textContent));
    if (!highlightBtn || highlightBtn.parentNode.querySelector("#copyMyStackUrlBtn")) return;

    const copyBtn = document.createElement("button");
    copyBtn.id = "copyMyStackUrlBtn";
    copyBtn.type = "button";
    copyBtn.className = "pill";
    copyBtn.style.cssText = "width:100%;margin-top:8px;justify-content:center;font-size:12.5px;padding:8px 12px";
    copyBtn.textContent = "Copy shareable stack link ↗";
    copyBtn.onclick = async (e) => {
      e.stopPropagation();
      let saved = [];
      try { saved = JSON.parse(localStorage.getItem("cspt_saved_v1") || "[]"); } catch {}
      if (!saved.length) return;
      const url = `${location.origin}${location.pathname}?stack=${encodeURIComponent(saved.join(","))}`;
      try {
        await navigator.clipboard.writeText(url);
        copyBtn.textContent = "✓ Stack link copied!";
        setTimeout(() => { copyBtn.textContent = "Copy shareable stack link ↗"; }, 1800);
      } catch {
        prompt("Copy your stack link:", url);
      }
    };
    highlightBtn.parentNode.appendChild(copyBtn);
  });
  obs.observe(document.body, { childList: true, subtree: true });
}

// 2. Top 3 Interview Questions & Crisp Answers inside #deepModal / #deepContent
function initInterviewQA() {
  const deepContent = document.getElementById("deepContent");
  const deepModal = document.getElementById("deepModal");
  if (!deepContent || !deepModal) return;

  const inject = () => {
    if (deepContent.querySelector("#interviewQaBlock")) return;
    const textSample = (deepContent.querySelector("h1, h2, h3")?.textContent || deepContent.textContent.slice(0, 120)).trim();
    if (!textSample) return;

    const matchedKey = Object.keys(INTERVIEW_QA).find(k =>
      new RegExp(`\\b${k}\\b`).test(textSample) ||
      (k === "Py" && /Python/i.test(textSample)) ||
      (k === "Js" && /JavaScript/i.test(textSample)) ||
      (k === "Ts" && /TypeScript/i.test(textSample)) ||
      (k === "Jv" && /\bJava\b/i.test(textSample)) ||
      (k === "Rs" && /\bRust\b/i.test(textSample)) ||
      (k === "Cpp" && /C\+\+/i.test(textSample)) ||
      (k === "Sql" && /\bSQL\b/i.test(textSample)) ||
      (k === "Go" && /\bGo\b/i.test(textSample))
    );
    if (!matchedKey) return;

    const qaList = INTERVIEW_QA[matchedKey];
    const details = document.createElement("details");
    details.id = "interviewQaBlock";
    details.style.cssText = "margin-top:18px;padding:12px 14px;background:var(--bg);border:1px solid var(--line);border-radius:10px";
    details.innerHTML = `
      <summary style="cursor:pointer;font-size:13.5px;font-weight:700;color:var(--ink)">
        Top 3 Interview Questions &amp; Crisp Answers
      </summary>
      <div style="margin-top:12px;display:grid;gap:10px;font-size:13px;line-height:1.55">
        ${qaList.map(([q, a], idx) => `
          <div style="padding-top:${idx ? "10px" : "0"};border-top:${idx ? "1px solid var(--line)" : "none"}">
            <div style="font-weight:600;color:var(--ink);margin-bottom:3px">Q${idx + 1}. ${q}</div>
            <div style="color:var(--dim)">${a}</div>
          </div>
        `).join("")}
      </div>
    `;
    deepContent.appendChild(details);
  };

  new MutationObserver(inject).observe(deepContent, { childList: true, subtree: true });
}

// 3. Note Report button inside #p (Language side drawer)
function initNoteReports() {
  const drawer = document.getElementById("p");
  if (!drawer) return;

  const inject = () => {
    drawer.querySelectorAll("div, li, p").forEach(el => {
      if (el.children.length > 3 || el.querySelector(".report-note-link")) return;
      const txt = el.textContent.trim();
      // Match student note cards (contain quoted note text or upvote button inside drawer)
      if (txt.length < 18 || txt.length > 320 || !/["“].+["”]/.test(txt)) return;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "report-note-link";
      btn.textContent = "Report";
      btn.style.cssText = "margin-left:8px;background:none;border:none;color:var(--dim);font-size:11px;cursor:pointer;text-decoration:underline;opacity:.75";
      btn.onclick = async (e) => {
        e.stopPropagation();
        btn.disabled = true;
        btn.textContent = "Reported";
        await fetch(`${SUPABASE_URL}/rest/v1/note_reports`, {
          method: "POST",
          headers: {
            "apikey": SUPABASE_ANON_KEY,
            "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
            "Content-Type": "application/json",
            "Prefer": "return=minimal"
          },
          body: JSON.stringify({
            note_preview: txt.slice(0, 220),
            reporter_id: getAnonId()
          })
        }).catch(() => {});
      };
      el.appendChild(btn);
    });
  };

  new MutationObserver(inject).observe(drawer, { childList: true, subtree: true });
}

// 4. Domain Softwares Compare A vs B inside #sp + ?q= auto-filter on #sq
function initSoftwareCompare() {
  const sp = document.getElementById("sp");
  if (!sp) return;

  const q = new URLSearchParams(location.search).get("q");
  const sq = document.getElementById("sq");
  if (q && sq) {
    sq.value = q;
    sq.dispatchEvent(new Event("input", { bubbles: true }));
  }

  const compareList = [];

  function renderBar() {
    let bar = document.getElementById("swCompareTray");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "swCompareTray";
      bar.style.cssText = "position:fixed;bottom:16px;left:16px;z-index:95;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px 14px;display:none;align-items:center;gap:10px;box-shadow:0 12px 32px rgba(0,0,0,.6);font-size:13px";
      document.body.appendChild(bar);
    }
    if (!compareList.length) {
      bar.style.display = "none";
      return;
    }
    bar.style.display = "flex";
    bar.innerHTML = `
      <span style="color:var(--dim)">Compare (${compareList.length}/2):</span>
      <strong style="color:var(--ink)">${compareList.map(x => x.name).join(" vs ")}</strong>
      ${compareList.length === 2 ? `<button type="button" id="swRunCompareBtn" class="btn-solid" style="font-size:12px;padding:5px 10px">Compare now</button>` : ""}
      <button type="button" id="swClearCompareBtn" class="pill" style="font-size:12px;padding:4px 8px">✕</button>
    `;
    bar.querySelector("#swClearCompareBtn").onclick = () => {
      compareList.length = 0;
      renderBar();
    };
    const runBtn = bar.querySelector("#swRunCompareBtn");
    if (runBtn) {
      runBtn.onclick = () => {
        const [a, b] = compareList;
        let modal = document.getElementById("swCompareModal");
        if (!modal) {
          modal = document.createElement("div");
          modal.id = "swCompareModal";
          modal.style.cssText = "position:fixed;inset:0;z-index:140;background:rgba(0,0,0,.75);display:flex;align-items:center;justify-content:center;padding:16px";
          document.body.appendChild(modal);
        }
        modal.style.display = "flex";
        modal.innerHTML = `
          <div style="background:var(--card);border:1px solid var(--line);border-radius:14px;max-width:720px;width:100%;padding:20px;max-height:85vh;overflow:auto">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
              <h3 style="margin:0;font-size:18px;color:var(--ink)">${a.name} vs ${b.name}</h3>
              <button type="button" id="closeSwCompare" class="pill">Close ✕</button>
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;font-size:13px;line-height:1.55">
              ${[a, b].map(item => `
                <div style="background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:14px">
                  <div style="font-size:16px;font-weight:700;color:var(--ink);margin-bottom:4px">${item.name}</div>
                  <div style="color:var(--dim);font-size:12px;margin-bottom:10px">${item.meta}</div>
                  <div style="color:var(--ink);white-space:pre-line">${item.details}</div>
                </div>
              `).join("")}
            </div>
          </div>
        `;
        modal.querySelector("#closeSwCompare").onclick = () => { modal.style.display = "none"; };
        modal.onclick = (e) => { if (e.target === modal) modal.style.display = "none"; };
      };
    }
  }

  new MutationObserver(() => {
    const closeBtn = [...sp.querySelectorAll("button")].find(b => /Close/i.test(b.textContent));
    if (!closeBtn || sp.querySelector("#swDrawerCompareBtn")) return;

    const btn = document.createElement("button");
    btn.id = "swDrawerCompareBtn";
    btn.type = "button";
    btn.className = "pill";
    btn.style.cssText = "font-size:12px;margin-right:6px";
    btn.textContent = "+ Compare";
    btn.onclick = () => {
      const headings = [...sp.querySelectorAll("h1, h2, h3, strong")].map(el => el.textContent.trim()).filter(Boolean);
      const name = headings[1] || headings[0] || "Software";
      const lines = sp.innerText.split("\n").map(s => s.trim()).filter(Boolean).filter(s => s !== "Close" && s !== "+ Compare" && s !== "✓ Added");
      const meta = lines.slice(2, 4).join(" · ");
      const details = lines.slice(4, 14).join("\n");

      const idx = compareList.findIndex(x => x.name === name);
      if (idx >= 0) {
        compareList.splice(idx, 1);
        btn.textContent = "+ Compare";
      } else {
        if (compareList.length >= 2) compareList.shift();
        compareList.push({ name, meta, details });
        btn.textContent = "✓ Added";
      }
      renderBar();
    };
    closeBtn.parentNode.insertBefore(btn, closeBtn);
  }).observe(sp, { childList: true, subtree: true });
}

window.addEventListener("DOMContentLoaded", () => {
  initShareableStack();
  initInterviewQA();
  initNoteReports();
  initSoftwareCompare();
});

