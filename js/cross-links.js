const LANG_TO_SOFTWARES = {
  Py: ["Docker", "Supabase", "QGIS", "Blender", "Jupyter"],
  C: ["KiCad", "LTspice", "STM32CubeIDE", "MATLAB"],
  Cpp: ["Unreal Engine", "AutoCAD", "ROS 2", "MATLAB"],
  Rs: ["Docker", "Cloudflare", "PostgreSQL"],
  Jv: ["SAP", "IntelliJ IDEA", "Apache Kafka"],
  Js: ["VS Code", "Figma", "Supabase", "Postman"],
  Ts: ["VS Code", "Figma", "Supabase", "Postman"],
  Go: ["Docker", "Kubernetes", "Terraform", "Cloudflare"],
  Cs: ["Unity", "Visual Studio", "Power BI"],
  Sql: ["PostgreSQL", "Supabase", "Power BI", "SAP"],
  R: ["RStudio", "Power BI", "QGIS"],
  M: ["MATLAB", "Simulink", "LTspice", "Ansys"],
  V: ["Vivado", "ModelSim", "KiCad"],
  Vh: ["Vivado", "ModelSim", "Quartus"],
  Sv: ["Vivado", "ModelSim"],
  Sol: ["Hardhat", "Foundry", "MetaMask"],
  Sh: ["Docker", "Linux", "Terraform"],
  Kt: ["Android Studio", "IntelliJ IDEA"],
  Sw: ["Xcode", "Figma"],
  Dart: ["Flutter", "Firebase", "Android Studio"],
  Php: ["WordPress", "Odoo", "Laravel"],
  Rb: ["GitHub", "Docker", "PostgreSQL"]
};

function injectSoftwarePairs() {
  const drawer = document.getElementById("drawer") || document.querySelector(".drawer");
  if (!drawer) return;

  const obs = new MutationObserver(() => {
    const symEl = drawer.querySelector("[data-sym], .d-sym, h2");
    if (!symEl) return;

    const rawText = (symEl.dataset?.sym || symEl.textContent || "").trim();
    const matchedKey = Object.keys(LANG_TO_SOFTWARES).find(k =>
      rawText === k || rawText.startsWith(k + " ") || rawText.endsWith(" " + k)
    );
    if (!matchedKey || drawer.querySelector("#swPairsBlock")) return;

    const tools = LANG_TO_SOFTWARES[matchedKey];
    const block = document.createElement("div");
    block.id = "swPairsBlock";
    block.style.cssText = "margin-top:14px;padding-top:12px;border-top:1px solid var(--line)";
    block.innerHTML = `
      <div style="font-size:11px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--dim);margin-bottom:8px">
        Pairs well with (Domain Softwares)
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px">
        ${tools.map(t => `<a href="softwares.html?q=${encodeURIComponent(t)}" class="pill" style="font-size:12px;text-decoration:none">${t} ↗</a>`).join("")}
      </div>
    `;

    const body = drawer.querySelector(".d-body") || drawer;
    body.appendChild(block);
  });

  obs.observe(drawer, { childList: true, subtree: true });
}

window.addEventListener("DOMContentLoaded", injectSoftwarePairs);
