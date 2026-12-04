const SUPABASE_URL = "https://ycudoeolppofwvyjnkcv.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InljdWRvZW9scHBvZnd2eWpua2N2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYyMjUwNzksImV4cCI6MjExMTgwMTA3OX0.mK9_Lrg6wi-qURfFJkLJbRM0aez1bTuDJY3Yzmmx4yo";

function getAnonId() {
  let id = localStorage.getItem("cspt_anon_uid");
  if (!id) {
    id = "anon_" + Math.random().toString(36).slice(2, 11);
    localStorage.setItem("cspt_anon_uid", id);
  }
  return id;
}

async function postToSupabase(table, payload) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
    method: "POST",
    headers: {
      "apikey": SUPABASE_ANON_KEY,
      "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
      "Content-Type": "application/json",
      "Prefer": "return=minimal"
    },
    body: JSON.stringify(payload)
  });
  return res.ok;
}

function mountSuggestButton() {
  const footerLinks = document.querySelector(".footer-links");
  if (!footerLinks || document.getElementById("openSuggestModalBtn")) return;

  const btn = document.createElement("button");
  btn.id = "openSuggestModalBtn";
  btn.type = "button";
  btn.className = "pill";
  btn.textContent = "+ Suggest a Tool";
  footerLinks.appendChild(btn);

  btn.onclick = () => {
    let modal = document.getElementById("suggestToolModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "suggestToolModal";
      modal.style.cssText = "position:fixed;inset:0;z-index:130;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:16px";
      modal.innerHTML = `
        <div style="background:var(--card);border:1px solid var(--line);border-radius:14px;max-width:440px;width:100%;padding:20px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
            <h3 style="margin:0;font-size:17px;color:var(--ink)">Suggest a Language or Software</h3>
            <button type="button" id="closeSuggestModal" class="pill">✕</button>
          </div>
          <form id="suggestToolForm" style="display:grid;gap:10px;font-size:13px">
            <select id="sugKind" style="padding:8px 10px;border-radius:8px;background:var(--bg);color:var(--ink);border:1px solid var(--line)">
              <option value="software">Domain Software (Part 2)</option>
              <option value="language">Programming Language (Part 1)</option>
            </select>
            <input id="sugName" required maxlength="80" placeholder="Name (e.g., KiCad, Mojo, TallyPrime)" style="padding:8px 10px;border-radius:8px;background:var(--bg);color:var(--ink);border:1px solid var(--line)">
            <input id="sugCategory" maxlength="60" placeholder="Sector or Group (e.g., Engineering, Finance, Systems)" style="padding:8px 10px;border-radius:8px;background:var(--bg);color:var(--ink);border:1px solid var(--line)">
            <textarea id="sugReason" rows="3" maxlength="300" placeholder="Why should this be added? (optional)" style="padding:8px 10px;border-radius:8px;background:var(--bg);color:var(--ink);border:1px solid var(--line);resize:vertical"></textarea>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px">
              <span id="sugStatus" style="font-size:12px;color:var(--dim)"></span>
              <button type="submit" class="btn-solid" style="font-size:13px">Submit Suggestion</button>
            </div>
          </form>
        </div>
      `;
      document.body.appendChild(modal);

      modal.querySelector("#closeSuggestModal").onclick = () => { modal.style.display = "none"; };
      modal.onclick = (e) => { if (e.target === modal) modal.style.display = "none"; };

      modal.querySelector("#suggestToolForm").onsubmit = async (e) => {
        e.preventDefault();
        const status = modal.querySelector("#sugStatus");
        status.textContent = "Submitting...";
        const ok = await postToSupabase("tool_suggestions", {
          kind: modal.querySelector("#sugKind").value,
          name: modal.querySelector("#sugName").value.trim(),
          category: modal.querySelector("#sugCategory").value.trim(),
          reason: modal.querySelector("#sugReason").value.trim(),
          user_id: getAnonId()
        });
        if (ok) {
          status.textContent = "Thank you! Saved for review.";
          e.target.reset();
          setTimeout(() => { modal.style.display = "none"; status.textContent = ""; }, 1200);
        } else {
          status.textContent = "Could not submit right now. Try again shortly.";
        }
      };
    }
    modal.style.display = "flex";
  };
}

function attachNoteReportButtons() {
  const drawer = document.getElementById("drawer") || document.querySelector(".drawer");
  if (!drawer) return;

  const obs = new MutationObserver(() => {
    drawer.querySelectorAll(".note-item, [data-note-id], li").forEach(item => {
      const txt = item.textContent.trim();
      if (txt.length < 12 || item.querySelector(".report-note-btn")) return;
      if (!item.closest("#notesList, .notes-list") && !item.classList.contains("note-item")) return;

      const repBtn = document.createElement("button");
      repBtn.type = "button";
      repBtn.className = "report-note-btn";
      repBtn.textContent = "Report";
      repBtn.style.cssText = "margin-left:8px;background:none;border:none;color:var(--dim);font-size:11px;cursor:pointer;text-decoration:underline";
      repBtn.onclick = async (e) => {
        e.stopPropagation();
        repBtn.disabled = true;
        repBtn.textContent = "Reported";
        await postToSupabase("note_reports", {
          note_preview: txt.slice(0, 220),
          reporter_id: getAnonId()
        });
      };
      item.appendChild(repBtn);
    });
  });

  obs.observe(drawer, { childList: true, subtree: true });
}

window.addEventListener("DOMContentLoaded", () => {
  mountSuggestButton();
  attachNoteReportButtons();
});


