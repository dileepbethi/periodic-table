export const SW_SECTORS = [
  { id: "dev", short: "DEV", name: "Coding, IDEs & Version Control", colorVar: "--sys", description: "Code editors, AI IDEs, compilers, and Git collaboration tools for software developers." },
  { id: "cld", short: "CLD", name: "Cloud, PaaS, Containers & Data Centers", colorVar: "--eng", description: "PaaS deployment platforms, container runtimes, server hypervisors, and edge infrastructure." },
  { id: "erp", short: "ERP", name: "SAP, Enterprise ERP & SaaS", colorVar: "--mng", description: "SAP enterprise suites, SAP BTP PaaS, CRM platforms, and IT service management." },
  { id: "des", short: "DES", name: "Graphic Design, UI/UX & Video Editing", colorVar: "--scr", description: "Vector & raster design, UI/UX prototyping, color grading, and non-linear video editing." },
  { id: "3dg", short: "3DG", name: "3D Modeling, VFX & Game Engines", colorVar: "--esot", description: "3D sculpting, procedural VFX, PBR texturing, and real-time game development engines." },
  { id: "eng", short: "ENG", name: "Engineering & Core Tech", colorVar: "--sys", description: "CAD, circuit simulation, PCB design, and industrial engineering simulation software." },
  { id: "gov", short: "GOV", name: "Indian Govt & e-Governance", colorVar: "--data", description: "Digital governance, public finance, procurement, and ISRO satellite GIS portals." },
  { id: "fin", short: "FIN", name: "Finance, Tax & Accounting", colorVar: "--mng", description: "GST compliance, enterprise accounting, BI dashboards, and financial reporting tools." },
  { id: "law", short: "LAW", name: "Law, Courts & Compliance", colorVar: "--esot", description: "Case management systems, Indian legal research databases, and MCA corporate portals." },
  { id: "pol", short: "POL", name: "Police, Forensics & Defence", colorVar: "--eng", description: "Crime tracking networks, cyber forensics, packet inspection, GIS mapping, and robotics." },
  { id: "med", short: "MED", name: "Doctors & Healthcare", colorVar: "--scr", description: "Telemedicine platforms, hospital EMR systems, and 3D medical DICOM imaging viewers." },
  { id: "edu", short: "EDU", name: "Teachers & Institutions", colorVar: "--mng", description: "Learning management systems, math visualization, LaTeX typesetting, and spaced-repetition tools." },
  { id: "biz", short: "BIZ", name: "Companies & Agile Teams", colorVar: "--sys", description: "Agile sprint boards, API testing clients, and infrastructure observability." }
];

export const LICENCE_TYPES = [
  { code: "oss", label: "Open-Source (Free)" },
  { code: "free", label: "Freeware / Free Tier" },
  { code: "student", label: "Paid (Student / Trial Free)" },
  { code: "paid", label: "Commercial + Free Alt" }
];

export const SOFTWARES = [
  // DEV
  {
    symbol: "Vsc", name: "VS Code", sector: "dev", year: 2015, licence: "free",
    freeAlt: "VSCodium (100% Open-Source build)",
    officialUrl: "https://code.visualstudio.com/",
    docsUrl: "https://code.visualstudio.com/docs",
    usedBy: ["Full-Stack Developers", "B.Tech Students", "Data Scientists"],
    usedIn: ["Web & Python development", "Remote SSH & Docker", "Git debugging"],
    summary: "Lightweight, extensible source-code editor with built-in Git, terminal, and thousands of language extensions.",
    when: "Default daily editor for almost every programming stack."
  },
  {
    symbol: "Cur", name: "Cursor AI", sector: "dev", year: 2023, licence: "free",
    freeAlt: "Continue.dev + VS Code (Open-Source)",
    officialUrl: "https://www.cursor.com/",
    docsUrl: "https://docs.cursor.com/",
    usedBy: ["Software Engineers", "Hackathon Builders", "Indie Hackers"],
    usedIn: ["Multi-file AI code edits", "Codebase Q&A", "Rapid prototyping"],
    summary: "AI-native code editor forked from VS Code with deep repository indexing and inline code generation.",
    when: "Use when building full-stack prototypes fast; pair with Continue.dev for local/open-source models."
  },
  {
    symbol: "Git", name: "Git & GitHub", sector: "dev", year: 2005, licence: "oss",
    freeAlt: "GitLab / Gitea (Self-hosted Open-Source)",
    officialUrl: "https://github.com/",
    docsUrl: "https://docs.github.com/en/get-started",
    usedBy: ["Every Software Engineer", "Open-Source Maintainers", "DevOps Teams"],
    usedIn: ["Version control", "Pull requests & CI/CD", "Developer portfolio"],
    summary: "Distributed version control system (Git) paired with cloud repository hosting and GitHub Actions automation.",
    when: "Mandatory skill for internships, placements, and team software engineering."
  },
  {
    symbol: "Ijb", name: "IntelliJ IDEA", sector: "dev", year: 2001, licence: "student",
    freeAlt: "IntelliJ Community Edition (Open-Source)",
    officialUrl: "https://www.jetbrains.com/idea/",
    docsUrl: "https://www.jetbrains.com/idea/resources/",
    usedBy: ["Java & Kotlin Backend Devs", "Spring Boot Engineers", "Android Devs"],
    usedIn: ["Enterprise Java microservices", "Deep refactoring", "JVM profiling"],
    summary: "Intelligent JVM IDE with deep static analysis and Spring Boot integration (free Ultimate licence for students).",
    when: "Best IDE for serious Java, Kotlin, and Spring Boot backend development."
  },

  // CLD (Cloud, PaaS & Data Centers)
  {
    symbol: "Dck", name: "Docker", sector: "cld", year: 2013, licence: "oss",
    freeAlt: "Podman (Daemonless Open-Source)",
    officialUrl: "https://www.docker.com/",
    docsUrl: "https://docs.docker.com/get-started/",
    usedBy: ["Backend Developers", "DevOps Engineers", "Cloud Architects"],
    usedIn: ["Containerizing apps", "Reproducible dev environments", "Microservices"],
    summary: "OS-level containerization platform packaging code and dependencies into portable images.",
    when: "Essential for deploying consistent apps from laptop to any cloud or data-center server."
  },
  {
    symbol: "K8s", name: "Kubernetes", sector: "cld", year: 2014, licence: "oss",
    freeAlt: "K3s / Docker Swarm (Lightweight)",
    officialUrl: "https://kubernetes.io/",
    docsUrl: "https://kubernetes.io/docs/tutorials/",
    usedBy: ["Site Reliability Engineers (SRE)", "Data Center Ops", "Platform Teams"],
    usedIn: ["Auto-scaling containers", "Self-healing clusters", "Multi-node orchestration"],
    summary: "Production-grade open-source container orchestration engine managing thousands of server nodes.",
    when: "Use when scaling high-traffic microservices across multi-server clusters."
  },
  {
    symbol: "Cfw", name: "Cloudflare Workers", sector: "cld", year: 2017, licence: "free",
    freeAlt: "Deno Deploy / Fastly Compute",
    officialUrl: "https://workers.cloudflare.com/",
    docsUrl: "https://developers.cloudflare.com/workers/",
    usedBy: ["Full-Stack Builders", "Edge API Developers", "Zero-Budget Startups"],
    usedIn: ["Serverless edge hosting", "Global static + API delivery", "DDoS protection"],
    summary: "Serverless edge execution platform running JS/Wasm across 300+ global data centers with generous free tier.",
    when: "Best zero-cost deployment platform for fast student projects and global APIs."
  },
  {
    symbol: "Sup", name: "Supabase (PaaS)", sector: "cld", year: 2020, licence: "oss",
    freeAlt: "Appwrite / PocketBase (Open-Source)",
    officialUrl: "https://supabase.com/",
    docsUrl: "https://supabase.com/docs",
    usedBy: ["Web & Mobile Developers", "Hackathon Teams", "Indie Founders"],
    usedIn: ["Managed PostgreSQL", "Auth & Row-Level Security", "Realtime subscriptions"],
    summary: "Open-source Firebase alternative providing hosted Postgres, authentication, storage, and realtime APIs.",
    when: "Ideal Backend-as-a-Service (PaaS/BaaS) when you want full SQL power without managing servers."
  },
  {
    symbol: "Pmx", name: "Proxmox VE", sector: "cld", year: 2008, licence: "oss",
    freeAlt: "XCP-ng / OpenStack",
    officialUrl: "https://www.proxmox.com/",
    docsUrl: "https://pve.proxmox.com/pve-docs/",
    usedBy: ["Data Center Admins", "Homelab Engineers", "Private Cloud Teams"],
    usedIn: ["Bare-metal KVM virtualization", "LXC containers", "High-availability server clusters"],
    summary: "Open-source server virtualization management platform combining KVM hypervisor and LXC containers.",
    when: "Top open-source alternative to VMware vSphere for running private data-center racks."
  },
  {
    symbol: "Tfm", name: "Terraform", sector: "cld", year: 2014, licence: "oss",
    freeAlt: "OpenTofu (Linux Foundation Fork)",
    officialUrl: "https://www.terraform.io/",
    docsUrl: "https://developer.hashicorp.com/terraform/tutorials",
    usedBy: ["Cloud Infrastructure Engineers", "DevOps", "Enterprise IT"],
    usedIn: ["Infrastructure as Code (IaC)", "AWS/GCP/Azure provisioning", "Multi-cloud automation"],
    summary: "Declarative Infrastructure-as-Code tool for provisioning cloud networks, servers, and databases via config files.",
    when: "Industry standard for automating cloud data-center setups reproducibly."
  },

  // ERP (SAP, PaaS & Enterprise SaaS)
  {
    symbol: "Sap", name: "SAP S/4HANA", sector: "erp", year: 2015, licence: "student",
    freeAlt: "ERPNext / Odoo Community (Open-Source)",
    officialUrl: "https://www.sap.com/products/erp/s4hana.html",
    docsUrl: "https://learning.sap.com/",
    usedBy: ["SAP Functional & ABAP Consultants", "Manufacturing & Fortune 500", "Finance Controllers"],
    usedIn: ["Enterprise finance (FICO)", "Supply chain & materials (MM)", "Sales & distribution (SD)"],
    summary: "World's leading in-memory Enterprise Resource Planning (ERP) suite powering global manufacturing and supply chains.",
    when: "Explore official SAP Learning Journeys (free) for high-paying SAP functional/technical consulting roles."
  },
  {
    symbol: "Btp", name: "SAP BTP (PaaS)", sector: "erp", year: 2021, licence: "free",
    freeAlt: "Cloud Foundry / Kubernetes",
    officialUrl: "https://www.sap.com/products/technology-platform.html",
    docsUrl: "https://developers.sap.com/tutorial-navigator.html",
    usedBy: ["SAP Cloud Developers", "Integration Architects", "Enterprise AI Teams"],
    usedIn: ["SAP CAP & Fiori apps", "ERP API integration", "Cloud Foundry PaaS extensions"],
    summary: "SAP Business Technology Platform — SAP's cloud PaaS for extending S/4HANA with custom apps, AI, and integrations.",
    when: "Use SAP BTP Free Tier & SAP Developer Tutorials to practice cloud-native SAP development."
  },
  {
    symbol: "Sfc", name: "Salesforce", sector: "erp", year: 1999, licence: "free",
    freeAlt: "Twenty CRM / SuiteCRM (Open-Source)",
    officialUrl: "https://www.salesforce.com/",
    docsUrl: "https://trailhead.salesforce.com/",
    usedBy: ["Salesforce Admins & Apex Devs", "B2B Sales Teams", "CRM Architects"],
    usedIn: ["Customer relationship management", "Apex & Lightning web apps", "Sales automation"],
    summary: "Cloud CRM & enterprise SaaS platform with free hands-on learning via Salesforce Trailhead.",
    when: "Use free Trailhead sandboxes to earn admin/developer credentials for IT service companies."
  },
  {
    symbol: "Snw", name: "ServiceNow", sector: "erp", year: 2004, licence: "free",
    freeAlt: "GLPI / iTop (Open-Source ITSM)",
    officialUrl: "https://www.servicenow.com/",
    docsUrl: "https://developer.servicenow.com/",
    usedBy: ["ITSM Developers", "Enterprise IT Ops", "Workflow Architects"],
    usedIn: ["IT incident & change ticketing", "HR & enterprise workflows", "CMDB asset tracking"],
    summary: "Enterprise cloud workflow and IT Service Management (ITSM) platform with free Personal Developer Instances.",
    when: "Claim a free Personal Developer Instance on developer.servicenow.com to learn enterprise workflow scripting."
  },

  // FRL (Freelancers & Creators)
  {
    symbol: "Fig", name: "Figma", sector: "des", year: 2016, licence: "free",
    freeAlt: "Penpot (Open-Source)",
    officialUrl: "https://www.figma.com/",
    docsUrl: "https://help.figma.com/",
    usedBy: ["Freelance UI/UX Designers", "Frontend Devs", "Product Startups"],
    usedIn: ["Web & mobile UI mockups", "Clickable client prototypes", "Design systems"],
    summary: "Collaborative browser-based interface design and prototyping tool with a generous free starter plan.",
    when: "Standard deliverable format when freelancing on web/app UI projects."
  },
  {
    symbol: "Ntn", name: "Notion", sector: "biz", year: 2016, licence: "free",
    freeAlt: "AppFlowy / Affine (Open-Source)",
    officialUrl: "https://www.notion.so/",
    docsUrl: "https://www.notion.so/help",
    usedBy: ["Freelancers", "Students & Researchers", "Startup Teams"],
    usedIn: ["Client portals & wikis", "Project trackers", "Study & career notes"],
    summary: "All-in-one workspace combining docs, relational databases, and kanban boards.",
    when: "Great for organizing freelance client deliverables and personal knowledge bases."
  },
  {
    symbol: "Dvr", name: "DaVinci Resolve", sector: "des", year: 2004, licence: "free",
    freeAlt: "Kdenlive / Shotcut (Open-Source)",
    officialUrl: "https://www.blackmagicdesign.com/products/davinciresolve",
    docsUrl: "https://www.blackmagicdesign.com/products/davinciresolve/training",
    usedBy: ["Freelance Video Editors", "YouTubers", "Colorists"],
    usedIn: ["4K video editing", "Hollywood-grade color grading", "Audio post-production"],
    summary: "Professional non-linear video editing and color-grading suite whose free version rivals paid editors.",
    when: "Best zero-cost professional video editor with no watermarks."
  },
  {
    symbol: "Bld", name: "Blender", sector: "3dg", year: 1994, licence: "oss",
    freeAlt: "Built-in 100% Open-Source (Alternative to Maya/3ds Max)",
    officialUrl: "https://www.blender.org/",
    docsUrl: "https://docs.blender.org/manual/en/latest/",
    usedBy: ["3D Freelancers", "Game Asset Artists", "Product Visualizers"],
    usedIn: ["3D modeling & sculpting", "Photorealistic rendering", "Animation & VFX"],
    summary: "Industry-proven, completely free and open-source 3D creation suite used in films, games, and product ads.",
    when: "Zero-cost powerhouse for freelance 3D product renders and game assets."
  },

  // ENG
  {
    symbol: "Cad", name: "AutoCAD", sector: "eng", year: 1982, licence: "student",
    freeAlt: "FreeCAD / LibreCAD",
    officialUrl: "https://www.autodesk.com/products/autocad/",
    docsUrl: "https://help.autodesk.com/view/ACD/ENU/",
    usedBy: ["Civil Engineers", "Mechanical Engineers", "Architects"],
    usedIn: ["2D drafting", "Building floor plans", "Machine blueprints"],
    summary: "Industry-standard 2D and 3D CAD drafting software used across construction and manufacturing firms.",
    when: "Free 1-year educational licence for students with college ID."
  },
  {
    symbol: "Mat", name: "MATLAB", sector: "eng", year: 1984, licence: "student",
    freeAlt: "GNU Octave / Python SciPy",
    officialUrl: "https://www.mathworks.com/products/matlab.html",
    docsUrl: "https://www.mathworks.com/help/matlab/",
    usedBy: ["EEE & ECE Engineers", "Control Systems R&D", "ISRO / DRDO Labs"],
    usedIn: ["Signal processing", "Simulink power grids", "Control modeling"],
    summary: "Numerical computing and Simulink block-diagram environment for engineering simulation.",
    when: "Use GNU Octave or Python NumPy/SciPy when working without a campus licence."
  },
  {
    symbol: "Swk", name: "SolidWorks", sector: "eng", year: 1995, licence: "student",
    freeAlt: "FreeCAD / Onshape Free",
    officialUrl: "https://www.solidworks.com/",
    docsUrl: "https://help.solidworks.com/",
    usedBy: ["Mechanical Engineers", "Product Designers", "Robotics Teams"],
    usedIn: ["3D parametric assemblies", "Sheet metal", "Stress simulation"],
    summary: "Parametric 3D solid modeling CAD suite for mechanical assemblies and manufacturing.",
    when: "Use FreeCAD for offline open-source 3D mechanical modeling."
  },
  {
    symbol: "Kic", name: "KiCad", sector: "eng", year: 1992, licence: "oss",
    freeAlt: "Built-in Free (Alternative to Altium)",
    officialUrl: "https://www.kicad.org/",
    docsUrl: "https://docs.kicad.org/",
    usedBy: ["Embedded Engineers", "Electronics Hobbyists", "Hardware Startups"],
    usedIn: ["Schematic capture", "Multi-layer PCB layout", "Gerber export"],
    summary: "Cross-platform open-source EDA suite for custom PCB fabrication.",
    when: "Best zero-cost choice for designing production-ready PCBs."
  },
  {
    symbol: "Lts", name: "LTspice", sector: "eng", year: 1999, licence: "free",
    freeAlt: "Ngspice / Qucs-S",
    officialUrl: "https://www.analog.com/en/resources/design-tools-and-calculators/ltspice-simulator.html",
    docsUrl: "https://www.analog.com/en/resources/technical-articles/ltspice-getting-started.html",
    usedBy: ["EEE & ECE Students", "Power Electronics Engineers", "Analog Designers"],
    usedIn: ["SPICE circuit simulation", "SMPS & inverter waveforms", "Filter analysis"],
    summary: "Fast analog electronic circuit simulator with built-in switching regulator models.",
    when: "Ideal for testing analog and power electronics circuits before hardware assembly."
  },
  {
    symbol: "Ans", name: "Ansys", sector: "eng", year: 1970, licence: "student",
    freeAlt: "OpenFOAM / CalculiX",
    officialUrl: "https://www.ansys.com/academic/students",
    docsUrl: "https://courses.ansys.com/",
    usedBy: ["Aerospace Engineers", "Thermal & Structural Analysts", "EV Battery Teams"],
    usedIn: ["FEA structural analysis", "CFD fluid airflow", "Electromagnetics"],
    summary: "Engineering simulation suite for FEA, CFD, and electromagnetics with free Ansys Innovation Courses.",
    when: "Download free Ansys Student edition for academic FEA/CFD."
  },

  // GOV
  {
    symbol: "Eof", name: "NIC e-Office", sector: "gov", year: 2010, licence: "free",
    freeAlt: "Nextcloud / Alfresco Community",
    officialUrl: "https://eoffice.gov.in/",
    docsUrl: "https://eoffice.gov.in/",
    usedBy: ["Central & State Govt Staff", "Secretariat Officers", "PSUs"],
    usedIn: ["Paperless file movement", "Digital signature approvals", "RTI tracking"],
    summary: "NIC digital workplace suite replacing physical paper files across Indian government offices.",
    when: "Standard digital file-movement platform in Indian ministries and collectorates."
  },
  {
    symbol: "Pfm", name: "PFMS", sector: "gov", year: 2009, licence: "free",
    freeAlt: "Official Public Financial Management Portal",
    officialUrl: "https://pfms.nic.in/",
    docsUrl: "https://pfms.nic.in/",
    usedBy: ["Govt Treasury Officers", "Scheme Agencies", "Grant Admins"],
    usedIn: ["Direct Benefit Transfer (DBT)", "Scheme fund tracking", "Sanction audits"],
    summary: "Public Financial Management System by Controller General of Accounts for government fund tracking.",
    when: "Mandatory for government departments, colleges, and NGOs receiving central grants."
  },
  {
    symbol: "Gem", name: "GeM Portal", sector: "gov", year: 2016, licence: "free",
    freeAlt: "Official Government e-Marketplace",
    officialUrl: "https://gem.gov.in/",
    docsUrl: "https://gem.gov.in/training",
    usedBy: ["Govt Procurement Officers", "MSME Vendors", "Public Institutions"],
    usedIn: ["Government tenders & bids", "Direct purchases", "Vendor invoicing"],
    summary: "India's national public procurement portal connecting MSME sellers directly with government buyers.",
    when: "Essential for Indian startups/MSMEs selling products or services to government offices."
  },
  {
    symbol: "Bhv", name: "ISRO Bhuvan", sector: "gov", year: 2009, licence: "free",
    freeAlt: "QGIS + OpenStreetMap",
    officialUrl: "https://bhuvan.nrsc.gov.in/",
    docsUrl: "https://bhuvan.nrsc.gov.in/",
    usedBy: ["Urban Planners", "Agriculture Officers", "Disaster Management"],
    usedIn: ["Indian satellite imagery", "Land-use mapping", "District GIS data"],
    summary: "ISRO's national geoportal providing Indian earth-observation imagery and thematic GIS layers.",
    when: "Use for Indian district-level geospatial analysis and environmental projects."
  },
  {
    symbol: "Dgl", name: "DigiLocker", sector: "gov", year: 2015, licence: "free",
    freeAlt: "Official India Stack Digital Wallet",
    officialUrl: "https://www.digilocker.gov.in/",
    docsUrl: "https://partners.digitallocker.gov.in/",
    usedBy: ["Citizens & Students", "Verification Officers", "Universities"],
    usedIn: ["Authentic digital certificates", "DL & RC verification", "API issuer integration"],
    summary: "MeitY cloud platform for issuing and verifying legally valid digital documents.",
    when: "Use for paperless verification or integrating verified document APIs."
  },

  // FIN
  {
    symbol: "Tly", name: "TallyPrime", sector: "fin", year: 1986, licence: "paid",
    freeAlt: "GnuCash / Manager.io Free",
    officialUrl: "https://tallysolutions.com/",
    docsUrl: "https://help.tallysolutions.com/",
    usedBy: ["Chartered Accountants", "Indian SMEs", "Audit Firms"],
    usedIn: ["GST e-invoicing", "Inventory & ledgers", "Payroll & TDS"],
    summary: "India's most widely used business accounting, inventory, and GST compliance software.",
    when: "Standard for Indian SMEs and CA articleship."
  },
  {
    symbol: "Zbk", name: "Zoho Books", sector: "fin", year: 2011, licence: "free",
    freeAlt: "Free for businesses under ₹25L turnover / ERPNext",
    officialUrl: "https://www.zoho.com/in/books/",
    docsUrl: "https://www.zoho.com/in/books/help/",
    usedBy: ["Indian Startups", "Freelancers", "Finance Teams"],
    usedIn: ["Automated GST filing", "Bank reconciliation", "Client invoicing"],
    summary: "Cloud-based GST-compliant accounting platform built in India with a free plan for small businesses.",
    when: "Great for freelancers and startups needing automated GST reconciliation."
  },
  {
    symbol: "Pbi", name: "Power BI", sector: "fin", year: 2011, licence: "free",
    freeAlt: "Power BI Desktop Free / Apache Superset",
    officialUrl: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
    docsUrl: "https://learn.microsoft.com/en-us/power-bi/",
    usedBy: ["Data Analysts", "Finance Controllers", "Operations Managers"],
    usedIn: ["Executive KPI dashboards", "Excel & SQL modeling", "Revenue forecasting"],
    summary: "Business intelligence tool for turning raw spreadsheets into interactive dashboards.",
    when: "Download Power BI Desktop free to build portfolio analytics dashboards."
  },
  {
    symbol: "Gst", name: "GST Offline Tool", sector: "fin", year: 2017, licence: "free",
    freeAlt: "Official GSTN Utility",
    officialUrl: "https://www.gst.gov.in/download/returns",
    docsUrl: "https://tutorial.gst.gov.in/",
    usedBy: ["Tax Practitioners", "Accountants", "Business Owners"],
    usedIn: ["GSTR-1 & GSTR-2B reconciliation", "JSON return generation", "Offline validation"],
    summary: "Official GSTN desktop utility for preparing and validating GST returns offline.",
    when: "Useful when reconciling large batches of B2B invoices offline."
  },

  // LAW
  {
    symbol: "Ect", name: "e-Courts CIS", sector: "law", year: 2013, licence: "free",
    freeAlt: "Official e-Courts Services Portal",
    officialUrl: "https://services.ecourts.gov.in/",
    docsUrl: "https://ecourts.gov.in/",
    usedBy: ["Advocates", "Court Clerks", "Litigants"],
    usedIn: ["Daily cause lists", "CNR case tracking", "Certified orders"],
    summary: "Case Information System powering District and High Courts across India.",
    when: "Essential daily tool for practicing advocates and law interns."
  },
  {
    symbol: "Mnp", name: "Manupatra", sector: "law", year: 2000, licence: "paid",
    freeAlt: "Indian Kanoon (Free Judgment Search)",
    officialUrl: "https://www.manupatrafast.com/",
    docsUrl: "https://indiankanoon.org/",
    usedBy: ["Lawyers", "Law Students", "Corporate Legal Teams"],
    usedIn: ["Supreme & High Court precedents", "Bare acts", "Citation research"],
    summary: "Indian legal research database for case law, statutes, and tribunal judgments.",
    when: "Use Indian Kanoon for fast, free public judgment searches."
  },
  {
    symbol: "Mca", name: "MCA21 Portal", sector: "law", year: 2006, licence: "free",
    freeAlt: "Official Ministry of Corporate Affairs Portal",
    officialUrl: "https://www.mca.gov.in/",
    docsUrl: "https://www.mca.gov.in/",
    usedBy: ["Company Secretaries (CS)", "Startup Founders", "Corporate Lawyers"],
    usedIn: ["Company & LLP incorporation", "Annual ROC filings", "Director DIN compliance"],
    summary: "Ministry of Corporate Affairs portal governing registered companies and LLPs in India.",
    when: "Required for incorporating a startup or filing annual ROC compliance."
  },
  {
    symbol: "Dcs", name: "DocuSign", sector: "law", year: 2003, licence: "paid",
    freeAlt: "Documenso (Open-Source) / Aadhaar eSign",
    officialUrl: "https://www.docusign.com/",
    docsUrl: "https://developers.docusign.com/",
    usedBy: ["Legal Ops", "HR & Procurement", "Enterprise Sales"],
    usedIn: ["Legally binding e-signatures", "Contract audit trails", "NDA workflows"],
    summary: "Digital agreement platform for signing and auditing contracts remotely.",
    when: "Use Documenso for open-source self-hosted signing."
  },

  // POL
  {
    symbol: "Cct", name: "CCTNS", sector: "pol", year: 2009, licence: "free",
    freeAlt: "Official MHA Crime & Criminal Tracking Network",
    officialUrl: "https://digitalpolice.gov.in/",
    docsUrl: "https://ncrb.gov.in/",
    usedBy: ["State Police Stations", "Investigation Officers", "NCRB"],
    usedIn: ["Digital FIR registration", "Criminal database search", "Charge-sheet tracking"],
    summary: "National e-governance system connecting 16,000+ police stations across India.",
    when: "Core operational software used inside Indian police stations."
  },
  {
    symbol: "Aut", name: "Autopsy", sector: "pol", year: 2000, licence: "oss",
    freeAlt: "Built-in Open-Source (Alternative to EnCase)",
    officialUrl: "https://www.autopsy.com/",
    docsUrl: "https://sleuthkit.org/autopsy/docs/user-docs/",
    usedBy: ["Cyber Crime Investigators", "Digital Forensics Labs", "SOC Analysts"],
    usedIn: ["Disk & mobile image recovery", "Deleted file timeline", "Hash triage"],
    summary: "Open-source digital forensics platform built on The Sleuth Kit.",
    when: "Best free forensic workbench for cyber-security students and digital labs."
  },
  {
    symbol: "Wsk", name: "Wireshark", sector: "pol", year: 1998, licence: "oss",
    freeAlt: "Built-in Open-Source (tcpdump)",
    officialUrl: "https://www.wireshark.org/",
    docsUrl: "https://www.wireshark.org/docs/",
    usedBy: ["Cyber Police Units", "Network Engineers", "Security Researchers"],
    usedIn: ["Live packet capture", "Intrusion analysis", "Network debugging"],
    summary: "World's foremost open-source network protocol analyzer.",
    when: "Indispensable for network debugging and cyber-incident investigations."
  },
  {
    symbol: "Qgs", name: "QGIS", sector: "pol", year: 2002, licence: "oss",
    freeAlt: "Built-in Open-Source (Alternative to ArcGIS)",
    officialUrl: "https://qgis.org/",
    docsUrl: "https://docs.qgis.org/",
    usedBy: ["Defence & Terrain Analysts", "Civil & Forest Officers", "GIS Researchers"],
    usedIn: ["Crime hotspot mapping", "Elevation & satellite overlays", "Shapefile analysis"],
    summary: "Professional open-source Geographic Information System for spatial mapping.",
    when: "Full-featured zero-cost replacement for commercial ArcGIS desktop workflows."
  },
  {
    symbol: "Ros", name: "ROS 2", sector: "pol", year: 2017, licence: "oss",
    freeAlt: "Built-in Open-Source (Robot Operating System)",
    officialUrl: "https://www.ros.org/",
    docsUrl: "https://docs.ros.org/",
    usedBy: ["Defence Robotics Teams", "Autonomous Drone Startups", "Robotics Labs"],
    usedIn: ["LiDAR & SLAM navigation", "Multi-robot control", "Gazebo simulation"],
    summary: "Open-source middleware and toolset for autonomous drones and robots.",
    when: "Standard framework for autonomous navigation and robotics prototypes."
  },

  // MED
  {
    symbol: "Esj", name: "e-Sanjeevani", sector: "med", year: 2019, licence: "free",
    freeAlt: "Official National Telemedicine Service",
    officialUrl: "https://esanjeevani.mohfw.gov.in/",
    docsUrl: "https://esanjeevani.mohfw.gov.in/",
    usedBy: ["Doctors & Specialists", "Health & Wellness Centres", "Patients"],
    usedIn: ["Doctor-to-patient teleconsultation", "e-Prescriptions", "Rural OPD referrals"],
    summary: "MoHFW national telemedicine platform powering remote outpatient consultations.",
    when: "Used by Indian government doctors and PHCs for teleconsultations."
  },
  {
    symbol: "Sli", name: "3D Slicer", sector: "med", year: 1998, licence: "oss",
    freeAlt: "Built-in Open-Source (Alternative to Mimics)",
    officialUrl: "https://www.slicer.org/",
    docsUrl: "https://slicer.readthedocs.io/",
    usedBy: ["Radiologists", "Surgeons", "Biomedical Engineers"],
    usedIn: ["CT & MRI 3D reconstruction", "Tumor segmentation", "3D-printed surgical models"],
    summary: "Free, open-source software for visualization and 3D analysis of medical DICOM images.",
    when: "Best zero-cost tool for medical imaging research and surgical planning."
  },
  {
    symbol: "Ohf", name: "OHIF Viewer", sector: "med", year: 2015, licence: "oss",
    freeAlt: "Built-in Open-Source Web DICOM Viewer",
    officialUrl: "https://ohif.org/",
    docsUrl: "https://docs.ohif.org/",
    usedBy: ["Hospital PACS Teams", "Medical AI Developers", "Diagnostic Centres"],
    usedIn: ["Browser-based X-ray/MRI viewing", "Radiology annotations", "Zero-footprint PACS"],
    summary: "Extensible open-source web-based medical imaging viewer for hospital PACS.",
    when: "Use when building web telemedicine portals or viewing DICOM scans in browser."
  },
  {
    symbol: "Gnh", name: "GNU Health", sector: "med", year: 2008, licence: "oss",
    freeAlt: "Built-in Open-Source Hospital Management",
    officialUrl: "https://www.gnuhealth.org/",
    docsUrl: "https://docs.gnuhealth.org/",
    usedBy: ["Public Hospitals", "Rural Clinics", "Health Informatics Teams"],
    usedIn: ["Electronic Medical Records (EMR)", "Lab & pharmacy inventory", "ICD-10 tracking"],
    summary: "Libre hospital and health information system adopted by public clinics worldwide.",
    when: "Ideal open-source hospital management system for clinics."
  },

  // EDU
  {
    symbol: "Mdl", name: "Moodle", sector: "edu", year: 2002, licence: "oss",
    freeAlt: "Built-in Open-Source (Alternative to Blackboard)",
    officialUrl: "https://moodle.org/",
    docsUrl: "https://docs.moodle.org/",
    usedBy: ["Engineering Colleges", "Universities", "Corporate Trainers"],
    usedIn: ["Online quizzes & assignments", "Course hosting", "Automated grading"],
    summary: "World's most popular open-source Learning Management System.",
    when: "Best self-hosted LMS for colleges conducting online lab evaluations."
  },
  {
    symbol: "Ggb", name: "GeoGebra", sector: "edu", year: 2001, licence: "free",
    freeAlt: "Desmos / SymPy",
    officialUrl: "https://www.geogebra.org/",
    docsUrl: "https://www.geogebra.org/m/XCr76b25",
    usedBy: ["Math & Physics Teachers", "Engineering Students", "Exam Prep"],
    usedIn: ["Interactive 3D calculus graphs", "Vector proofs", "Physics simulations"],
    summary: "Interactive mathematics suite combining geometry, algebra, graphing, and 3D calculus.",
    when: "Makes visualizing differential equations and vectors effortless."
  },
  {
    symbol: "Ovl", name: "Overleaf", sector: "edu", year: 2012, licence: "free",
    freeAlt: "TeXstudio / MiKTeX (Offline Open-Source)",
    officialUrl: "https://www.overleaf.com/",
    docsUrl: "https://www.overleaf.com/learn",
    usedBy: ["B.Tech Final Year Students", "Researchers & PhDs", "IEEE Paper Authors"],
    usedIn: ["IEEE/ACM papers", "B.Tech thesis formatting", "ATS-friendly resumes"],
    summary: "Collaborative cloud LaTeX editor with live PDF preview for papers, theses, and resumes.",
    when: "Use Overleaf free tier for team project reports and IEEE papers."
  },
  {
    symbol: "Ank", name: "Anki", sector: "edu", year: 2006, licence: "oss",
    freeAlt: "Built-in Open-Source Spaced Repetition",
    officialUrl: "https://apps.ankiweb.net/",
    docsUrl: "https://docs.ankiweb.net/",
    usedBy: ["GATE & UPSC Aspirants", "Medical Students", "Language Learners"],
    usedIn: ["Active recall flashcards", "Formula memorization", "Exam revision"],
    summary: "Open-source spaced-repetition flashcard app scheduling reviews right before you forget.",
    when: "Highly effective for GATE formulas and interview definitions."
  },

  // BIZ
  {
    symbol: "Jra", name: "Jira", sector: "biz", year: 2002, licence: "free",
    freeAlt: "Plane (Open-Source) / GitHub Projects",
    officialUrl: "https://www.atlassian.com/software/jira",
    docsUrl: "https://support.atlassian.com/jira-software-cloud/",
    usedBy: ["Software Engineering Teams", "Scrum Masters", "Product Companies"],
    usedIn: ["Agile sprint boards", "Bug tracking", "Release roadmaps"],
    summary: "Issue and project tracking software for Scrum and Kanban teams (free up to 10 users).",
    when: "Standard in IT companies; use Plane or GitHub Projects for open-source agile boards."
  },
  {
    symbol: "Pst", name: "Postman", sector: "biz", year: 2012, licence: "free",
    freeAlt: "Hoppscotch / Bruno (Open-Source)",
    officialUrl: "https://www.postman.com/",
    docsUrl: "https://learning.postman.com/",
    usedBy: ["Backend & Full-Stack Devs", "QA Engineers", "API Integrators"],
    usedIn: ["REST & GraphQL testing", "API collections", "Mock servers"],
    summary: "API development platform for building, testing, and documenting HTTP endpoints.",
    when: "Use Bruno or Hoppscotch for offline, Git-friendly open-source API testing."
  },
  {
    symbol: "Grf", name: "Grafana", sector: "biz", year: 2014, licence: "oss",
    freeAlt: "Built-in Open-Source + Prometheus",
    officialUrl: "https://grafana.com/",
    docsUrl: "https://grafana.com/docs/grafana/latest/",
    usedBy: ["DevOps & SRE Teams", "IoT Engineers", "Data Center Ops"],
    usedIn: ["Real-time server metrics", "Alerting dashboards", "Log visualization"],
    summary: "Open-source observability and real-time metrics visualization platform.",
    when: "Industry standard for monitoring live servers, APIs, and IoT telemetry."
  }
  ,
  {
    symbol: "Ps", name: "Adobe Photoshop", sector: "des", year: 1990, licence: "paid",
    freeAlt: "Photopea (Browser) / GIMP / Krita (Open-Source)",
    officialUrl: "https://www.adobe.com/products/photoshop.html",
    docsUrl: "https://helpx.adobe.com/photoshop/user-guide.html",
    usedBy: ["Graphic Designers", "UI Designers", "Photographers & Game Artists"],
    usedIn: ["Raster photo retouching", "Compositing & key art", "Game texture painting"],
    summary: "Industry-standard raster image editor for layered photo manipulation, digital painting, and visual compositing.",
    when: "Essential for pixel-level image editing and textures; use Photopea or Krita for a free workflow."
  },
  {
    symbol: "Ai", name: "Adobe Illustrator", sector: "des", year: 1987, licence: "paid",
    freeAlt: "Inkscape (Open-Source) / Figma Vector",
    officialUrl: "https://www.adobe.com/products/illustrator.html",
    docsUrl: "https://helpx.adobe.com/illustrator/user-guide.html",
    usedBy: ["Brand Designers", "Illustrators", "Frontend & Icon Designers"],
    usedIn: ["Scalable SVG logos & icons", "Print & packaging layouts", "Vector illustrations"],
    summary: "Precision vector graphics editor where artwork scales infinitely without losing sharpness.",
    when: "Use for logos, SVG icons, and print assets; Inkscape is the closest free desktop alternative."
  },
  {
    symbol: "Axd", name: "Adobe XD", sector: "des", year: 2016, licence: "paid",
    freeAlt: "Figma (Free Starter) / Penpot (Open-Source)",
    officialUrl: "https://helpx.adobe.com/xd/get-started.html",
    docsUrl: "https://helpx.adobe.com/xd/user-guide.html",
    usedBy: ["UI/UX Designers", "Product Designers", "Creative Cloud Teams"],
    usedIn: ["Wireframing & interactive flows", "Auto-animate prototypes", "Creative Cloud handoff"],
    summary: "Vector-based UI/UX prototyping tool integrated with Photoshop and Illustrator asset libraries.",
    when: "Useful in legacy Adobe-only studios; Figma or open-source Penpot are preferred for new collaborative teams."
  },
  {
    symbol: "Ppr", name: "Adobe Premiere Pro", sector: "des", year: 2003, licence: "paid",
    freeAlt: "DaVinci Resolve (Free) / Kdenlive (Open-Source)",
    officialUrl: "https://www.adobe.com/products/premiere.html",
    docsUrl: "https://helpx.adobe.com/premiere-pro/user-guide.html",
    usedBy: ["Video Editors", "YouTubers & Filmmakers", "Media Agencies"],
    usedIn: ["Multi-track timeline editing", "Documentary & commercial cuts", "After Effects dynamic linking"],
    summary: "Timeline-based non-linear video editor widely used in broadcast, YouTube production, and agency workflows.",
    when: "Pick Premiere Pro when collaborating inside Adobe Creative Cloud; use DaVinci Resolve for free pro color + editing."
  },
  {
    symbol: "Mya", name: "Autodesk Maya", sector: "3dg", year: 1998, licence: "student",
    freeAlt: "Blender (100% Open-Source)",
    officialUrl: "https://www.autodesk.com/products/maya/overview",
    docsUrl: "https://help.autodesk.com/view/MAYAUL/2025/ENU/",
    usedBy: ["3D Character Animators", "VFX Studios", "AAA Game Artists"],
    usedIn: ["Character rigging & keyframe animation", "Film & TV VFX pipelines", "Hard-surface & organic modeling"],
    summary: "Hollywood and AAA studio standard for 3D character rigging, animation, and complex VFX production pipelines.",
    when: "Free 1-year renewable student licence available; learn Blender first if you want zero-cost commercial freedom."
  },
  {
    symbol: "Hdn", name: "SideFX Houdini", sector: "3dg", year: 1996, licence: "student",
    freeAlt: "Houdini Apprentice (Free Learning Edition) / Blender Geometry Nodes",
    officialUrl: "https://www.sidefx.com/products/houdini/",
    docsUrl: "https://www.sidefx.com/docs/houdini/",
    usedBy: ["FX Technical Directors", "VFX & Film Artists", "Procedural Game Artists"],
    usedIn: ["Procedural destruction, fire & water FX", "Open-world terrain generation", "VEX node-based simulations"],
    summary: "Node-based procedural 3D and physics simulation powerhouse behind modern blockbuster VFX and open-world games.",
    when: "Use Houdini Apprentice (free) to master procedural nodes and physics simulations."
  },
  {
    symbol: "Sbp", name: "Substance 3D Painter", sector: "3dg", year: 2014, licence: "student",
    freeAlt: "ArmorPaint / Quixel Mixer / Blender Texture Paint",
    officialUrl: "https://www.adobe.com/products/substance3d/apps/painter.html",
    docsUrl: "https://helpx.adobe.com/substance-3d-painter/home.html",
    usedBy: ["3D Environment Artists", "Game Prop Artists", "CGI Look-Dev Artists"],
    usedIn: ["PBR material & texture painting", "Smart wear, rust & edge-wear masks", "Direct export to Unreal & Unity"],
    summary: "Industry-standard 3D PBR texture painting app for creating realistic wear, metal, fabric, and surface detail on 3D meshes.",
    when: "Free for students and teachers; essential bridge between 3D modeling (Blender/Maya) and game engines."
  },
  {
    symbol: "Ue5", name: "Unreal Engine 5", sector: "3dg", year: 2022, licence: "free",
    freeAlt: "Godot Engine (MIT Open-Source)",
    officialUrl: "https://www.unrealengine.com/",
    docsUrl: "https://dev.epicgames.com/documentation/en-us/unreal-engine/",
    usedBy: ["Game Developers", "Virtual Production & CGI Studios", "Architectural Visualizers"],
    usedIn: ["AAA & indie 3D games (C++ & Blueprints)", "Nanite & Lumen real-time CGI", "Film virtual sets & simulations"],
    summary: "Real-time 3D creation and game engine featuring Nanite virtualized geometry, Lumen global illumination, and C++/Blueprints.",
    when: "Free to use up to $1M gross revenue; top pick for photorealistic 3D games, CGI cinematics, and simulation."
  },
  {
    symbol: "Uni", name: "Unity", sector: "3dg", year: 2005, licence: "free",
    freeAlt: "Godot Engine (MIT Open-Source)",
    officialUrl: "https://unity.com/",
    docsUrl: "https://docs.unity3d.com/",
    usedBy: ["Indie & Mobile Game Devs", "AR/VR Engineers", "Simulation Developers"],
    usedIn: ["2D & 3D cross-platform games (C#)", "Android/iOS mobile hits", "Meta Quest & AR/VR apps"],
    summary: "Cross-platform C# game engine dominating mobile gaming, indie 2D/3D titles, and AR/VR spatial applications.",
    when: "Free Personal & Student plans; best choice for C# developers targeting mobile, 2D/3D indie games, or XR."
  }
];
