export const GOALS = [
  { id: "first_job", label: "First Software / IT Job (Placements)" },
  { id: "web_app", label: "Full-Stack Web & Mobile Apps" },
  { id: "ai_data", label: "AI, Machine Learning & Data Science" },
  { id: "core_hw", label: "Core Engineering, Embedded & Hardware" },
  { id: "systems_cloud", label: "Cloud, DevOps & High-Performance Systems" },
  { id: "cyber", label: "Cyber Security & Ethical Hacking" }
];

const ROADMAPS = {
  "cs:first_job": {
    title: "CSE Placement & DSA Track",
    summary: "Master one strong OOP/DSA language first, pair it with SQL, and build two full-stack projects.",
    picks: [
      { symbol: "Jv", step: "Step 1 · DSA & OOP", reason: "Standard for campus coding rounds, OOP interviews, and Spring Boot backend roles." },
      { symbol: "Py", step: "Step 2 · Scripting & AI", reason: "Fastest way to build prototypes, automate tasks, and solve problems cleanly." },
      { symbol: "Sq", step: "Step 3 · Database Core", reason: "Every backend and product interview tests SQL joins, indexing, and schema design." }
    ]
  },
  "cs:web_app": {
    title: "Modern Web & Mobile App Builder",
    summary: "Learn browser fundamentals first, upgrade to TypeScript for real projects, and use Dart for mobile.",
    picks: [
      { symbol: "Js", step: "Step 1 · Web Foundation", reason: "Runs natively in every browser; learn DOM, async/await, and REST APIs first." },
      { symbol: "Ts", step: "Step 2 · Production Web", reason: "Adds static types to JavaScript; expected in React, Next.js, and Node.js teams." },
      { symbol: "Da", step: "Step 3 · Cross-Platform Mobile", reason: "Powers Flutter so you can ship Android and iOS apps from one codebase." }
    ]
  },
  "cs:ai_data": {
    title: "AI / ML & Data Engineering Track",
    summary: "Start with Python for model building, SQL for data extraction, and CUDA when GPU speed matters.",
    picks: [
      { symbol: "Py", step: "Step 1 · Primary AI Stack", reason: "Dominates PyTorch, TensorFlow, LangChain, and data analysis libraries." },
      { symbol: "Sq", step: "Step 2 · Data Extraction", reason: "Real-world datasets live in relational databases before reaching notebooks." },
      { symbol: "Cu", step: "Step 3 · GPU Acceleration", reason: "Helps you understand how deep learning kernels execute on NVIDIA GPUs." }
    ]
  },
  "cs:systems_cloud": {
    title: "Cloud, DevOps & Systems Engineering",
    summary: "Learn Linux shell automation, build cloud services in Go, and manage systems with Rust.",
    picks: [
      { symbol: "Sh", step: "Step 1 · Linux & Automation", reason: "Cloud servers run Linux; Bash scripting is essential for CI/CD pipelines." },
      { symbol: "Go", step: "Step 2 · Cloud-Native Services", reason: "Language behind Docker and Kubernetes; compiles to fast single binaries." },
      { symbol: "Rs", step: "Step 3 · Memory-Safe Systems", reason: "High demand for performance-critical infrastructure, CLI tools, and WebAssembly." }
    ]
  },
  "cs:cyber": {
    title: "Cyber Security & Network Defense",
    summary: "Automate recon in Python, understand low-level memory bugs in C, and master Linux shells.",
    picks: [
      { symbol: "Py", step: "Step 1 · Security Automation", reason: "Write custom scanners, payload scripts, and log parsers rapidly." },
      { symbol: "C", step: "Step 2 · Memory Internals", reason: "Essential to understand buffer overflows, pointers, and OS kernel exploits." },
      { symbol: "Sh", step: "Step 3 · Server & Kali Ops", reason: "Automate reconnaissance pipelines and audit Linux server permissions." }
    ]
  },
  "ai:ai_data": {
    title: "AIML Core & Research Track",
    summary: "Build end-to-end ML pipelines in Python, query datasets with SQL, and optimize with C++.",
    picks: [
      { symbol: "Py", step: "Step 1 · Model Training", reason: "Core language for PyTorch, Scikit-learn, Hugging Face, and LLM workflows." },
      { symbol: "Sq", step: "Step 2 · Data Pipelines", reason: "Extract, clean, and aggregate training data directly from production databases." },
      { symbol: "Cp", step: "Step 3 · Inference Speed", reason: "Used under the hood by PyTorch and edge runtimes for low-latency deployment." }
    ]
  },
  "ds:ai_data": {
    title: "Data Science & Analytics Track",
    summary: "Combine SQL querying with Python data stacks and R for statistical validation.",
    picks: [
      { symbol: "Sq", step: "Step 1 · Query & Warehousing", reason: "First step in analytics workflows to slice millions of rows cleanly." },
      { symbol: "Py", step: "Step 2 · Pandas & Forecasting", reason: "Clean messy data, build predictive models, and automate reports." },
      { symbol: "R", step: "Step 3 · Statistical Modeling", reason: "Strong library support for hypothesis testing and statistical plots." }
    ]
  },
  "ec:core_hw": {
    title: "ECE Embedded & VLSI Design Track",
    summary: "Master C for microcontrollers, Verilog for FPGA chip design, and MATLAB for signal processing.",
    picks: [
      { symbol: "C", step: "Step 1 · Embedded Firmware", reason: "Direct register control for ARM Cortex, STM32, ESP32, and RTOS firmware." },
      { symbol: "Vg", step: "Step 2 · VLSI & FPGA RTL", reason: "Industry standard for digital chip design, synthesis, and testbenches." },
      { symbol: "Ml", step: "Step 3 · DSP & Communications", reason: "Simulate filters, modulation schemes, and wireless channels before deployment." }
    ]
  },
  "ee:core_hw": {
    title: "EEE Power Systems & Industrial Automation",
    summary: "Simulate power grids in MATLAB, program factory PLCs with Ladder Logic, and use C for motor control.",
    picks: [
      { symbol: "Ml", step: "Step 1 · Simulink & Power Grids", reason: "Standard for modeling inverters, converters, control loops, and power flow." },
      { symbol: "Ld", step: "Step 2 · Industrial PLCs", reason: "Direct relay-diagram logic used in substations, plants, and SCADA systems." },
      { symbol: "C", step: "Step 3 · Embedded Control", reason: "Program DSPs and microcontrollers for motor drives and battery management." }
    ]
  },
  "io:core_hw": {
    title: "IoT Edge-to-Cloud Track",
    summary: "Program sensor nodes in C, build edge gateways in Python, and visualize telemetry on the web.",
    picks: [
      { symbol: "C", step: "Step 1 · Microcontroller Nodes", reason: "Runs efficiently on low-memory ESP32, Arduino, and AVR sensor boards." },
      { symbol: "Py", step: "Step 2 · Edge Gateway & MQTT", reason: "Handles Raspberry Pi data logging, vision, and cloud API communication." },
      { symbol: "Js", step: "Step 3 · Live Telemetry UI", reason: "Build real-time browser dashboards using WebSockets and Node.js." }
    ]
  },
  "me:core_hw": {
    title: "Mechanical CAD, CAM & Robotics Track",
    summary: "Solve equations in MATLAB, control CNC machines with G-code, and program robots in C++.",
    picks: [
      { symbol: "Ml", step: "Step 1 · Kinematics & FEA Math", reason: "Solve vibration, thermal, and control system equations rapidly." },
      { symbol: "Gc", step: "Step 2 · CNC & 3D Printing", reason: "Understand toolpaths, feed rates, and manufacturing instructions on shop floors." },
      { symbol: "Cp", step: "Step 3 · Robotics (ROS)", reason: "Core language for real-time robot navigation, LiDAR processing, and actuators." }
    ]
  },
  "ci:core_hw": {
    title: "Civil Drafting & Structural Automation",
    summary: "Automate repetitive AutoCAD drawings with AutoLISP and analyze structural datasets in Python.",
    picks: [
      { symbol: "Al", step: "Step 1 · AutoCAD Automation", reason: "Write custom commands to automate layers, title blocks, and site drafting." },
      { symbol: "Py", step: "Step 2 · Structural & GIS Data", reason: "Process survey coordinates, automate Excel BOQs, and run structural scripts." },
      { symbol: "Ml", step: "Step 3 · Matrix Structural Analysis", reason: "Solve stiffness matrices and seismic response spectra in coursework and labs." }
    ]
  }
};

export function getRoadmapFor(branchCode, goalId, branchesList) {
  const exactKey = `${branchCode}:${goalId}`;
  const branchObj = branchesList.find((b) => b.code === branchCode);
  const branchName = branchObj ? branchObj.name : "All Branches";
  const tools = branchObj ? branchObj.tools : "VS Code, Git";

  if (ROADMAPS[exactKey]) {
    return { ...ROADMAPS[exactKey], branchName, tools };
  }

  const goalDefaults = {
    first_job: [
      { symbol: "Py", step: "Step 1 · Logic & Syntax", reason: "Clean syntax lets you focus on problem-solving and basic algorithms quickly." },
      { symbol: "Jv", step: "Step 2 · Enterprise & OOP", reason: "Widely tested in campus placements and backend engineering interviews." },
      { symbol: "Sq", step: "Step 3 · Database Basics", reason: "Essential for storing and querying application data in software roles." }
    ],
    web_app: [
      { symbol: "Js", step: "Step 1 · Browser & Frontend", reason: "Core language of the web; required for interactive UIs." },
      { symbol: "Ts", step: "Step 2 · Scalable Apps", reason: "Prevents common runtime bugs in full-stack React and Node.js apps." },
      { symbol: "Sq", step: "Step 3 · App Database", reason: "Stores user accounts, orders, and application state reliably." }
    ],
    ai_data: [
      { symbol: "Py", step: "Step 1 · AI & Data Stack", reason: "Standard language for machine learning, data cleaning, and visualization." },
      { symbol: "Sq", step: "Step 2 · Data Querying", reason: "Pull structured records from databases before training models." },
      { symbol: "Ml", step: "Step 3 · Numerical Modeling", reason: "Strong matrix math and signal/data simulation support for engineers." }
    ],
    core_hw: [
      { symbol: "C", step: "Step 1 · Hardware & Firmware", reason: "Direct memory and register access for microcontrollers and sensors." },
      { symbol: "Ml", step: "Step 2 · Engineering Simulation", reason: "Standard tool across ECE, EEE, Mech, and Civil labs." },
      { symbol: "Py", step: "Step 3 · Lab Automation", reason: "Connect instruments, log sensor CSVs, and plot test results fast." }
    ],
    systems_cloud: [
      { symbol: "Sh", step: "Step 1 · Linux Command Line", reason: "Foundation for managing servers, containers, and deployment scripts." },
      { symbol: "Go", step: "Step 2 · Cloud Services", reason: "Built for fast APIs, microservices, and cloud infrastructure tools." },
      { symbol: "Rs", step: "Step 3 · Reliable Systems", reason: "Eliminates memory crashes in performance-critical software." }
    ],
    cyber: [
      { symbol: "Py", step: "Step 1 · Security Scripting", reason: "Automate network checks, log analysis, and security testing." },
      { symbol: "Sh", step: "Step 2 · Linux Internals", reason: "Most servers and security tools run in Unix/Linux environments." },
      { symbol: "C", step: "Step 3 · Low-Level Memory", reason: "Understand how memory layout, pointers, and binary exploits work." }
    ]
  };

  return {
    title: `${branchName} · Recommended Path`,
    summary: `A practical 3-step sequence tailored for ${branchName} students targeting this goal.`,
    branchName,
    tools,
    picks: goalDefaults[goalId] || goalDefaults.first_job
  };
}
