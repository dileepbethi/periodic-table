export const GROUPS = [
  { id: "systems", name: "Systems & Bare-Metal", short: "SYS", colorVar: "--sys", description: "Direct machine code execution, explicit memory allocation, zero runtime overhead." },
  { id: "managed", name: "Managed & Virtual Machines", short: "MNG", colorVar: "--mng", description: "Bytecode compilation, virtual machine isolation, managed garbage collection runtime." },
  { id: "scripting", name: "Scripting & Frontend Ecosystems", short: "SCR", colorVar: "--scr", description: "Dynamic execution, high abstract readability, event loops or line-by-line interpretation." },
  { id: "data_query_infra", name: "Data, Query & Infrastructure Shells", short: "DATA", colorVar: "--dat", description: "Domain-specific languages for database management, cloud systems, and data pipelines." },
  { id: "esoteric_specialty", name: "Esoteric, Enterprise & Scientific", short: "ESOT", colorVar: "--esq", description: "Domain-specific processors, hardware layouts, logic constraints, or historical legacy engines." },
  { id: "engineering", name: "Engineering & Hardware", short: "ENG", colorVar: "--eng", description: "Circuits, chips, machines and structures: the languages ECE, EEE, Mech and Civil students meet." }
];

export const BRANCHES = [
  { code: "cs", name: "CSE core", tools: "VS Code, Git, Docker, IntelliJ" },
  { code: "ai", name: "AIML", tools: "Jupyter, PyTorch, TensorFlow, Google Colab" },
  { code: "ds", name: "AIDS / Data Science", tools: "Jupyter, Tableau, Power BI, Spark" },
  { code: "cy", name: "Cyber Security", tools: "Wireshark, Burp Suite, Metasploit, Kali Linux" },
  { code: "io", name: "IoT", tools: "Arduino IDE, Raspberry Pi, ESP32, MQTT" },
  { code: "ec", name: "ECE", tools: "Vivado, Quartus, Proteus, Cadence, Keil" },
  { code: "ee", name: "EEE", tools: "MATLAB/Simulink, PSCAD, ETAP, LTspice" },
  { code: "me", name: "Mechanical", tools: "SolidWorks, ANSYS, AutoCAD, CATIA" },
  { code: "ci", name: "Civil", tools: "AutoCAD, STAAD.Pro, ETABS, Revit" }
];

export const PLATFORMS = [
  { code: "w", name: "Windows" },
  { code: "m", name: "macOS" },
  { code: "l", name: "Linux" },
  { code: "a", name: "Android" },
  { code: "i", name: "iOS" },
  { code: "b", name: "Web" },
  { code: "e", name: "Embedded / hardware" }
];

const RAW_LANGUAGES = [
  ["Zg", "Zig", "systems", 2016, ["cs","cy","io"], "wmle", "Explicit Allocators / Comptime", "Native C ABI Drop-in Compiler", ["Bun Runtime", "Ghostty Terminal", "TigerBeetle DB"]],
  ["Rs", "Rust", "systems", 2010, ["cs","cy","io"], "wmle", "Compile-time Ownership / Borrow Checker", "Safe Zero-Cost Concurrency Bindings", ["Linux Kernel Modules", "Deno Engine", "Linkerd Mesh"]],
  ["C", "C", "systems", 1972, ["cs","cy","io","ec","ee"], "wmlae", "Manual Heap Tracking (malloc/free)", "Universal System Application Binary Interface", ["Git Core Engine", "Linux Kernel Core", "SQLite Database Engine"]],
  ["Cp", "C++", "systems", 1985, ["cs","ai","cy","io","ec"], "wmle", "RAII Stack Unwinding / Manual Allocators", "Complex Multi-paradigm Legacy Templates", ["Unreal Engine", "V8 JavaScript Engine", "Chromium Core"]],
  ["As", "Assembly", "systems", 1949, ["cs","cy","io","ec","ee"], "wmle", "Direct Registers / Hardware Stack Pointer", "Raw Machine Code Hex Binary Mappings", ["BIOS Bootloaders", "Micro-kernel Drivers", "Cryptographic Cores"]],
  ["Sw", "Swift", "systems", 2014, ["cs","io"], "mi", "Automatic Reference Counting (ARC)", "Objective-C Runtime / C ABI Bridges", ["macOS Core Layouts", "iOS App Frameworks", "Vapor Web Servers"]],
  ["Ob", "Objective-C", "systems", 1984, ["cs"], "mi", "Manual Reference Counting / ARC Runtime Extension", "Deep C/C++ Super-set Syntax Integrations", ["Legacy Apple Frameworks", "NextSTEP Operating System Core"]],
  ["Wa", "WebAssembly", "systems", 2017, ["cs","cy"], "b", "Linear Isolated Sandbox Memory Virtual Buffer", "JavaScript FFI Multi-Language Target Binary", ["Figma Vector Engine", "Browser Game Ports", "Edge Computing Cells"]],
  ["Ni", "Nim", "systems", 2008, ["cs","io"], "wmle", "Deferred Reference Counting / ARC / ORC Managed System", "Direct Transpilation into C / C++ Source Trees", ["Status Ethereum Client", "Nimble Package Manager"]],
  ["Vl", "V", "systems", 2019, ["cs"], "wml", "Autofree Engine Arena Allocation Control Systems", "Direct C Translation Backend Compiler Chains", ["V UI Native Modules", "Ved Code Editing Interfaces"]],
  ["Od", "Odin", "systems", 2016, ["cs"], "wml", "Custom Arenas / SOA Structure Layout Memory", "Built-in Vendor Libraries for Custom Graphics", ["EmberGen (JangaFX)", "High-performance Asset Pipelines"]],
  ["Fl", "Futhark", "systems", 2014, ["ai","ds"], "wml", "Static Nested GPU Array Allocation Mappings", "OpenCL / CUDA Highly Parallel Output Bridges", ["High-performance Quant Pipelines", "Visual Simulation Matrix Processing"]],
  ["Go", "Go", "managed", 2009, ["cs","cy"], "wml", "Concurrent Tri-color Mark-Sweep Garbage Collector", "Native Coroutines & Channels Serialization", ["Docker Engine", "Kubernetes Orchestrator", "Hugo Static Builder"]],
  ["Jv", "Java", "managed", 1995, ["cs","ai","ds"], "wmla", "JVM Generational Heap (G1/ZGC)", "JNI/JNA Managed Native Bridge Layer", ["Apache Kafka Clusters", "Android OS Services", "Hadoop Architecture"]],
  ["Cs", "C#", "managed", 2000, ["cs"], "wmlb", "CLR Execution / Tracing Garbage Collector", "P/Invoke System DLL Native Bindings", ["Unity Game Engine Runtime", "Enterprise .NET Services", "Azure Backends"]],
  ["Er", "Erlang", "managed", 1986, ["cs"], "wml", "Actor Model Isolated Processing Heap nodes", "BEAM Distributed Cluster System Nodes", ["WhatsApp Router Engine", "RabbitMQ Core Engine", "Telecom Switching"]],
  ["Ex", "Elixir", "managed", 2012, ["cs","io"], "wmle", "Functional BEAM GC / Concurrent Process Metaprogramming", "Seamless Native Erlang Package Invocation", ["Phoenix Web Framework", "Nerves IoT Platform", "Discord Notification Brokers"]],
  ["Sc", "Scala", "managed", 2004, ["cs","ds","ai"], "wml", "JVM Stack-allocated Types / Object GC Interop", "Deep Bidirectional Java Class Integrations", ["Apache Spark Core", "Twitter Core Event Buses"]],
  ["Kt", "Kotlin", "managed", 2011, ["cs"], "wmla", "JVM Bytecode / Native Target Compilation Options", "First-Class Android Jetpack Compiler Binding", ["Modern Android Applications", "Ktor Web Servers", "Gradle Compilation Tools"]],
  ["Cl", "Clojure", "managed", 2007, ["cs","ds"], "wml", "Persistent Immutable Visual Data Structures JVM Heap", "Complete Java Macro Interop Callbacks Syntax", ["Nubank Microservice Systems"]],
  ["Gr", "Groovy", "managed", 2003, ["cs"], "wml", "Dynamic JVM Metaclass Garbage Collection Nodes", "Direct Native Java Object Inheritance Bindings", ["Jenkins Automation Pipelines", "Grails Web Application Architectures"]],
  ["Oc", "OCaml", "managed", 1996, ["cs","cy"], "wml", "Static Type Inferencing Generational GC Arrays", "Native Direct Machine Code Native Cross Compilers", ["Facebook Flow Checking Engines", "Jane Street High-frequency Systems"]],
  ["Fs", "F#", "managed", 2005, ["cs","ds"], "wml", "CLR Structural Type Inferences Tracing GC", "Complete Cross .NET Framework Objects Libraries", ["Enterprise Computational Models", "Data Analytic Infrastructure Engine"]],
  ["Da", "Dart", "managed", 2011, ["cs"], "wmlaib", "Generational Collector / AoT and JiT Compilers", "C-Style Struct Native Function FFI Hooks", ["Flutter Mobile UI Layouts", "Google Pay App Frontends"]],
  ["Py", "Python", "scripting", 1991, ["cs","ai","ds","cy","io","ec","ee","me","ci"], "wmle", "Global Interpreter Lock (GIL) Reference Counting", "Extensive CPython Extensible API Frameworks", ["PyTorch AI Architectures", "Django Platforms", "Stable Diffusion Tooling"]],
  ["Js", "JavaScript", "scripting", 1995, ["cs","ai","ds","cy"], "wmlaib", "Single-threaded V8 Event Loop Heap Allocation", "WebAssembly Compilation Targets Interop", ["Node.js Server Stacks", "Frontend React/Vue Modules", "Next.js Frameworks"]],
  ["Ts", "TypeScript", "scripting", 2012, ["cs"], "wmlb", "Compile-time Type Erasure down to JavaScript", "Direct Shared Browser Prototype Implementations", ["VS Code Editor Core", "NestJS Architecture Servers", "Angular Architectures"]],
  ["Rb", "Ruby", "scripting", 1995, ["cs"], "wml", "YJIT JIT-Compiler Layer / Tracing Mark-Sweep GC", "C-Extension Module Plugin Wrappers", ["Ruby on Rails Apps", "Homebrew CLI System", "GitHub Framework Blocks"]],
  ["Ph", "PHP", "scripting", 1995, ["cs"], "wmlb", "Per-Request Stateless Memory Cycle Allocator", "C-Based Extension Core Module Execution Engines", ["WordPress CMS Core Engine", "Laravel Framework Platforms", "Wikipedia Frameworks"]],
  ["Lu", "Lua", "scripting", 1993, ["cs","io"], "wmle", "Lightweight Registries / Incremental Garbage Collector", "Ultra-fast ANSI C Embedding Engine Hooks", ["Neovim Editor Plugins", "Roblox Engine Scripts", "Redis Stored Procedures"]],
  ["Pe", "Perl", "scripting", 1987, ["cs","cy","ds"], "wml", "Dynamic Context Reference Counting Memory Blocks", "XS Library Extensible Direct C Binary Hooks", ["Legacy Unix Script Core Logs", "Bioinformatics Sequence Processors"]],
  ["R", "R", "scripting", 1993, ["ds","ai"], "wml", "Dynamic Memory Engine / Array Execution GC Tracking", "Native C / Fortran Array Computing Interfaces", ["Bioconductor Genetics Apps", "Statistical Analytics Modeling Frameworks"]],
  ["Tc", "Tcl", "scripting", 1988, ["ec","ee","cs"], "wml", "Everything-Is-A-String Dynamic Object Registry Layers", "Deep Native C Application Extension Shell Interfaces", ["EDA Automated Router Tools", "Tk GUI Toolkit Engine Layouts"]],
  ["Ac", "ActionScript", "scripting", 1998, ["cs"], "b", "AVM2 Virtual Machine Reference Counting Blocks", "Legacy Flash Component Framework Objects Hooks", ["Classic Web Flash Games", "Early Interactive UI Engines"]],
  ["Vb", "Visual Basic", "scripting", 1991, ["cs","ee","me","ci"], "wm", "COM Object Allocation Reference Variants Models", "Windows Win32 Native Dynamic Link Assemblies", ["Legacy Excel Macro Automation", "Early Windows Enterprise Systems"]],
  ["Sq", "SQL", "data_query_infra", 1974, ["cs","ds","ai","cy"], "wmlb", "Relational Row/Column Buffer Pools Engine Manager", "Universal Data Call Driver Connectors (ODBC/JDBC)", ["PostgreSQL Engine Core", "MySQL Ledger Systems", "Oracle Enterprise Engines"]],
  ["Sh", "Bash Shell", "data_query_infra", 1989, ["cs","cy","io"], "ml", "Forked String Process Environment Variables Context", "OS POSIX System Pipeline Kernel Utilities Interop", ["Linux DevOps Scripts", "CI/CD Server Deployers", "System Startup Hooks"]],
  ["Ps", "PowerShell", "data_query_infra", 2006, ["cs","cy"], "wml", ".NET Core Object Pipelines / Managed Memory Engine", "Direct Access to Windows WMI / Win32 Assemblies", ["Windows Server DevOps Automations", "Azure Infrastructure Pipelines"]],
  ["Tf", "Terraform HCL", "data_query_infra", 2014, ["cs","cy"], "wml", "State Configuration Dependency Graph Tracking Nodes", "Cloud Vendor API Provider JSON Translation Engines", ["Infrastructure-as-Code Deployment Architecture Plans", "AWS/GCP Resource Blueprints"]],
  ["Cy", "Cypher", "data_query_infra", 2011, ["ds","cs"], "wmlb", "Graph Pattern Index Matching Node Buffer Management", "Bolt Custom Protocol Streaming Network Drivers", ["Neo4j Connected Data Graph Databases", "Social Network Graph Trackers"]],
  ["Aw", "Awk", "data_query_infra", 1977, ["cs","cy","ds"], "ml", "Stream-Line Context String Buffers RegEx Management", "Standard Linux Operating System Pipelines Shell Tools", ["Log Processing Utilities", "Text Processing Pipelines Systems"]],
  ["Li", "Lisp", "esoteric_specialty", 1958, ["cs","ai"], "wml", "Dynamic Heap Dynamic Cons-Cell Pointers", "Homoiconic Structured Macro Parse Trees", ["GNU Emacs Core Configurations", "Autodesk CAD Internal Scripting"]],
  ["Cb", "COBOL", "esoteric_specialty", 1959, ["cs"], "l", "Static Data Division Fixed Binary Arrays", "High-Precision Financial Packed Decimals BCD", ["Banking Mainframe Ledgers", "Federal Transaction Systems"]],
  ["Ft", "Fortran", "esoteric_specialty", 1957, ["cs","me","ci"], "wml", "Static/Contiguous Numeric Vectors Allocations", "High-Speed Linear Algebra BLAS/LAPACK Modules", ["Weather Prediction Supercomputers", "NASA Orbital Trajectory Simulators"]],
  ["Hs", "Haskell", "esoteric_specialty", 1990, ["cs"], "wml", "Lazy Evaluation Graphs / GHC Runtime Managed Threads", "Strict Monadic I/O Pure Mathematical Structs", ["Cardano Blockchain Contracts", "Pandoc Converter Engines"]],
  ["Vh", "VHDL", "engineering", 1983, ["ec","ee"], "e", "Hardware Gate Level Signal Concurrency Simulation", "FPGA Chip Layout Hardware Synthesizers", ["Custom ASIC Microchip Fabrics", "Cryptographic Hardware Accelerators"]],
  ["Bf", "Brainfuck", "esoteric_specialty", 1993, ["cs"], "wml", "Minimalistic 30,000 Byte Array Memory Cell Tape", "Purely Theoretical Turing-Complete Instruction Pointer", ["Esoteric Puzzle Showcases", "Compilers Target Stress Testing Designs"]],
  ["Pg", "Prolog", "esoteric_specialty", 1972, ["cs","ai"], "wml", "Unification Backtracking Engine Resolution Stack Memory", "Logical Inferences Rule System Query Hooks", ["Watson AI Core Parsing Models", "Expert System Pattern Deciders"]],
  ["Ap", "APL", "esoteric_specialty", 1966, ["ds"], "wml", "Multi-dimensional Direct Dense Vector Multiarrays Layout", "Mathematical Specialized Symbolic Operational Interops", ["Financial Risk Analysis Matrix Data Modeling", "Actuarial Calculation Engines"]],
  ["Sm", "Smalltalk", "esoteric_specialty", 1972, ["cs"], "wml", "Everything-Is-An-Object Image State Preservation Heap", "Direct Virtual Machine Network Message Passing Protocol", ["Pharo UI Systems Framework", "Early GUI Paradigm Operating Environments"]],
  ["Fo", "Forth", "esoteric_specialty", 1970, ["ec","io"], "e", "Dual Stack Pointer Execution Arrays (Data/Return)", "Extremely Direct Low-Level Hardware Assembly Subroutine Mappings", ["Open Firmware Boot Systems", "Space Vehicle Instrument Controllers"]],
  ["Ch", "Chef", "esoteric_specialty", 2002, ["cs"], "wml", "Recipe Stacking Variable Ingredient Storage Nodes", "Esoteric Program Design Playful Output Bridges", ["Joke Source Compilation Codebases", "Theoretical Computer Science Paradoxes"]],
  ["Ml", "MATLAB", "engineering", 1984, ["ec","ee","me","ci","ai","ds"], "wml", "Dense Matrix Workspace / Copy-on-Write Arrays", "Simulink Models, C/C++ Code Generation, Python Engine", ["Simulink Control Design", "Signal Processing Toolboxes", "Autonomous Vehicle Prototyping"]],
  ["Vg", "Verilog", "engineering", 1984, ["ec","ee"], "e", "Hardware Wires and Registers Simulated in Parallel", "Synthesis to FPGA/ASIC, SystemVerilog Testbenches", ["FPGA Boards", "Digital Chip Design", "Vivado and Quartus Flows"]],
  ["Lv", "LabVIEW", "engineering", 1986, ["ec","ee","me"], "wml", "Graphical Dataflow Wires / Managed Buffers", "NI Hardware DAQ Drivers, .NET and DLL Calls", ["Lab Instrument Automation", "Test Benches", "Sensor Data Acquisition"]],
  ["Ld", "Ladder Logic", "engineering", 1969, ["ee","me"], "e", "Fixed PLC Memory Bits Refreshed Every Scan Cycle", "IEC 61131-3 PLC Tools, Modbus", ["Factory Automation PLCs", "Conveyor and Motor Control", "Industrial Control Panels"]],
  ["Gc", "G-code", "engineering", 1950, ["me"], "e", "Machine Controller Buffer, Line-by-Line Motion Blocks", "Output from CAM Software to CNC Controllers", ["CNC Milling and Turning", "3D Printer Slicers", "Laser Cutters"]],
  ["Al", "AutoLISP", "engineering", 1986, ["ci","me"], "w", "Interpreter-Managed Lists Inside the CAD Session", "Runs Inside AutoCAD, Calls Drawing Commands", ["AutoCAD Drawing Automation", "Civil Drafting Scripts"]],
  ["Ju", "Julia", "scripting", 2012, ["ai","ds","me"], "wml", "JIT-Compiled Arrays / Generational GC", "Calls C and Python Directly, Multiple Dispatch Packages", ["Scientific Simulation", "Climate Modeling", "Optimization Libraries"]],
  ["Cu", "CUDA", "systems", 2007, ["ai","ds","cs"], "wl", "Explicit GPU Global and Shared Memory Allocation", "C++ Extension Compiled by nvcc for NVIDIA GPUs", ["Deep Learning Training", "GPU Physics Solvers", "Video Processing"]],
  ["So", "Solidity", "managed", 2015, ["cs","cy"], "b", "EVM Storage Slots / Gas-Metered Memory", "Compiles to EVM Bytecode, ABI Calls Between Contracts", ["Ethereum Smart Contracts", "DeFi Protocols", "NFT Contracts"]],
  ["Mj", "Mojo", "systems", 2023, ["ai","ds","cs"], "ml", "Ownership and Value Semantics", "Python Interop, MLIR Compiler Backend", ["AI Kernel Programming", "GPU and CPU Performance Code", "Python Package Acceleration"]],
  ["Gl", "Gleam", "managed", 2019, ["cs"], "wmlb", "BEAM Process Heaps / Immutable Data", "Runs on Erlang VM or JavaScript, Calls Erlang and Elixir Libraries", ["Type-Safe Backend Services", "Real-Time Systems", "JavaScript Targets"]]
];

const DEEP_GUIDES = {
  "Pe": { full: "Perl - Practical Extraction and Report Language", what: "High-level interpreted language created by Larry Wall in 1987 for text processing, regular expressions, and report generation.", does: "Reads text streams line by line, applies built-in regex matching, manages memory automatically, and connects to databases via DBI and CPAN modules.", capabilities: ["Text mining and log analysis", "Web backends (Mojolicious, Dancer)", "Linux system automation", "Bioinformatics (BioPerl)", "ETL and data cleaning pipelines"], example: "open my $fh, '<', 'log.txt' or die $!;\nwhile (my $line = <$fh>) {\n  if ($line =~ /ERROR:\\s*(.*)/) { print \"Found: $1\\n\"; }\n}", when: "Use Perl for heavy regex log parsing or maintaining existing Unix/Bioinformatics scripts. For new web or data apps, Python or Go offer larger active ecosystems." },
  "Sw": { full: "Swift - Apple's Modern Language", what: "Compiled, type-safe language created by Apple in 2014 for iOS, macOS, watchOS, and server-side development.", does: "Uses Automatic Reference Counting (ARC) for memory management, optionals to prevent null crashes, and compiles via LLVM to native binaries.", capabilities: ["iOS and macOS native apps", "watchOS and visionOS apps", "Server backends with Vapor", "Cross-platform Swift libraries"], example: "let name = \"Swift\"\nprint(\"Hello \\(name)\")", when: "Primary choice for native Apple ecosystem development (SwiftUI / UIKit). Cross-platform teams also use Kotlin Multiplatform, Flutter, or React Native." },
  "Py": { full: "Python - General-Purpose & AI Ecosystem", what: "High-level interpreted language created by Guido van Rossum in 1991, focused on readability and rapid prototyping.", does: "Executes bytecode on the CPython VM with garbage collection, dynamic typing, and native C/C++ bindings for heavy math.", capabilities: ["AI & Machine Learning (PyTorch, TensorFlow)", "Data science & visualization (Pandas, NumPy)", "Web backends (Django, FastAPI)", "Automation & DevOps scripting"], example: "squares = [x * x for x in range(10) if x % 2 == 0]\nprint(f\"Even squares: {squares}\")", when: "Ideal starting language for beginners, AI/ML workflows, data analysis, and backend APIs. Avoid for browser frontends or hard real-time embedded firmware." },
  "Rs": { full: "Rust - Memory-Safe Systems Language", what: "Compiled systems language guaranteeing memory safety without a garbage collector using compile-time ownership rules.", does: "Enforces ownership, borrowing, and lifetimes at compile time to eliminate null pointer dereferences and data races.", capabilities: ["Linux kernel modules & OS tools", "WebAssembly modules", "High-concurrency network services", "CLI tools (ripgrep, uv)"], example: "fn main() {\n  let count = 5;\n  println!(\"Value is {}\", count);\n}", when: "Use Rust when you need C/C++ runtime performance with strict memory and thread safety. Expect a steeper initial learning curve." },
  "C": { full: "C - Foundational Systems Language", what: "Low-level procedural language created in 1972 by Dennis Ritchie. Forms the base of modern operating systems and embedded firmware.", does: "Provides direct pointer arithmetic, manual heap management (malloc/free), and compiles directly to machine code.", capabilities: ["Operating system kernels (Linux)", "Microcontroller & embedded firmware", "Database engines (SQLite)", "Language runtimes (CPython)"], example: "#include <stdio.h>\nint main() {\n  printf(\"Hello, C World\\n\");\n  return 0;\n}", when: "Essential for embedded systems (ECE/EEE), OS internals, and understanding how computer memory actually works." },
  "Cp": { full: "C++ - High-Performance Object & Generic Language", what: "Extension of C adding classes, RAII resource management, and compile-time templates.", does: "Compiles to native machine code with deterministic destructors, smart pointers, and zero-overhead abstractions.", capabilities: ["Game engines (Unreal Engine)", "Browser engines (Chromium / V8)", "High-frequency trading & robotics (ROS)", "Computer graphics & CAD"], example: "#include <iostream>\nint main() {\n  std::cout << \"Hello C++\\n\";\n  return 0;\n}", when: "Use C++ for game development, robotics, competitive programming, and latency-critical applications." },
  "Js": { full: "JavaScript - Language of the Web", what: "Dynamic, event-driven language that runs natively in all web browsers and on servers via Node.js/Deno/Bun.", does: "Uses a single-threaded event loop with non-blocking I/O and JIT compilation (such as V8).", capabilities: ["Interactive web frontends (React, Vue)", "Backend APIs (Node.js, Express)", "Mobile apps (React Native)", "Desktop apps (Electron)"], example: "const greet = (name) => `Hello, ${name}`;\nconsole.log(greet('Student'));", when: "Required for frontend web development and useful for full-stack JavaScript projects." },
  "Ts": { full: "TypeScript - Statically Typed JavaScript", what: "Superset of JavaScript by Microsoft that adds static type checking before compiling down to plain JavaScript.", does: "Catches type mismatches, missing properties, and null errors at build time while keeping full JS runtime compatibility.", capabilities: ["Large-scale frontend apps (React, Angular, Next.js)", "Enterprise Node.js backends (NestJS)", "Developer tooling (VS Code)"], example: "interface Student { name: string; branch: string; }\nconst intro = (s: Student): string => `${s.name} (${s.branch})`;", when: "Recommended over plain JavaScript for multi-file web projects and team codebases." },
  "Jv": { full: "Java - Enterprise & JVM Standard", what: "Object-oriented, statically typed language running on the Java Virtual Machine (JVM) since 1995.", does: "Compiles to platform-independent bytecode executed with JIT optimization and generational garbage collection.", capabilities: ["Enterprise microservices (Spring Boot)", "Android app maintenance & SDKs", "Big data ecosystems (Kafka, Hadoop)"], example: "public class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Hello Java\");\n  }\n}", when: "Strong choice for enterprise backend roles, Spring Boot services, and DSA/OOP interviews." },
  "Go": { full: "Go (Golang) - Cloud & Infrastructure Language", what: "Compiled language designed at Google for fast builds, simple syntax, and built-in concurrency.", does: "Uses lightweight goroutines, channels, garbage collection, and compiles into a single self-contained binary.", capabilities: ["Cloud infrastructure (Docker, Kubernetes)", "High-throughput backend APIs", "DevOps CLI tools (Terraform)"], example: "package main\nimport \"fmt\"\nfunc main() {\n  fmt.Println(\"Hello Go\")\n}", when: "Great for backend microservices, cloud engineering, and distributed systems." },
  "Sq": { full: "SQL - Relational Database Query Language", what: "Declarative standard language for querying, updating, and managing relational databases.", does: "Lets the database query planner optimize joins, indexes, aggregations, and ACID transactions.", capabilities: ["Backend data storage (PostgreSQL, MySQL)", "Business analytics & reporting", "Data engineering pipelines"], example: "SELECT branch, COUNT(*) AS students\nFROM profiles\nGROUP BY branch;", when: "Mandatory skill alongside almost every backend, data science, or full-stack language." }
};

export const LANGUAGES = RAW_LANGUAGES.map((item, index) => {
  const [symbol, name, group, year, branches, platformCodes, memory, interop, usedIn] = item;
  const guide = DEEP_GUIDES[symbol] || {
    full: `${name} (${symbol})`,
    what: `${name} is a ${group.replace(/_/g, " ")} language introduced in ${year}, focusing on ${memory.toLowerCase()}.`,
    does: `Interoperates via ${interop} and manages execution through ${memory}.`,
    capabilities: usedIn,
    example: `// ${name} (${symbol}) sample\n// Explore official documentation for full syntax.`,
    when: `Commonly used for ${usedIn.join(", ")}.`
  };

  return {
    id: index + 1,
    symbol,
    name,
    group,
    year,
    branches,
    platforms: [...platformCodes],
    memory,
    interop,
    usedIn,
    guide
  };
});
