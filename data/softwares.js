export const SW_SECTORS = [
  { id: "eng", short: "ENG", name: "Engineering & Core Tech", colorVar: "--c-sys", description: "CAD, circuit simulation, PCB design, and industrial engineering software." },
  { id: "gov", short: "GOV", name: "Indian Govt & e-Governance", colorVar: "--c-data", description: "Digital governance, public finance, procurement, and satellite GIS portals used in Indian offices." },
  { id: "fin", short: "FIN", name: "Finance, Tax & Accounting", colorVar: "--c-mng", description: "GST filing, enterprise accounting, market analytics, and financial reporting tools." },
  { id: "law", short: "LAW", name: "Law, Courts & Compliance", colorVar: "--c-esot", description: "Case management, legal research databases, corporate filings, and digital contract tools." },
  { id: "pol", short: "POL", name: "Police, Forensics & Defence", colorVar: "--c-eng", description: "Crime tracking, cyber forensics, network packet analysis, radar GIS, and robotics." },
  { id: "med", short: "MED", name: "Doctors & Healthcare", colorVar: "--c-scr", description: "Telemedicine, digital health records, and 3D medical imaging viewers." },
  { id: "edu", short: "EDU", name: "Teachers & Institutions", colorVar: "--c-mng", description: "Learning management systems, lecture recording, math visualization, and academic typesetting." },
  { id: "biz", short: "BIZ", name: "Companies & Startups", colorVar: "--c-sys", description: "Product design, agile tracking, open-source ERP, and API testing workspaces." }
];

export const LICENCE_TYPES = [
  { code: "oss", label: "Open-Source (Free)" },
  { code: "free", label: "Freeware / Govt Free" },
  { code: "student", label: "Paid (Student Free)" },
  { code: "paid", label: "Commercial + Free Alt" }
];

export const SOFTWARES = [
  // ENG
  {
    symbol: "Cad", name: "AutoCAD", sector: "eng", year: 1982, licence: "student",
    freeAlt: "FreeCAD / LibreCAD",
    usedBy: ["Civil Engineers", "Mechanical Engineers", "Architects"],
    usedIn: ["2D drafting", "Building floor plans", "Machine part blueprints"],
    summary: "Industry-standard 2D and 3D computer-aided drafting software used across construction and manufacturing firms.",
    when: "Use for civil/mechanical CAD drawings and campus lab submissions; use LibreCAD or FreeCAD if you need a 100% free open-source tool."
  },
  {
    symbol: "Mat", name: "MATLAB", sector: "eng", year: 1984, licence: "student",
    freeAlt: "GNU Octave / Python SciPy",
    usedBy: ["EEE & ECE Engineers", "Control Systems R&D", "ISRO / DRDO Labs"],
    usedIn: ["Signal processing", "Simulink power grids", "Control system modeling"],
    summary: "Matrix-based numerical computing and Simulink block-diagram environment for engineering simulation.",
    when: "Use when Simulink hardware-in-the-loop or specialized toolboxes are required; use GNU Octave or Python NumPy/SciPy for zero-cost projects."
  },
  {
    symbol: "Swk", name: "SolidWorks", sector: "eng", year: 1995, licence: "student",
    freeAlt: "FreeCAD / Onshape Free",
    usedBy: ["Mechanical Engineers", "Product Designers", "EV & Robotics Teams"],
    usedIn: ["3D parametric assemblies", "Sheet metal design", "Stress simulation"],
    summary: "Parametric 3D solid modeling CAD suite for mechanical assemblies and manufacturing tolerances.",
    when: "Use for mechanical product prototyping and SAE/robotics competitions; switch to FreeCAD for open-source offline modeling."
  },
  {
    symbol: "Kic", name: "KiCad", sector: "eng", year: 1992, licence: "oss",
    freeAlt: "Built-in Free (Alternative to Altium)",
    usedBy: ["Embedded Engineers", "Electronics Hobbyists", "Hardware Startups"],
    usedIn: ["Schematic capture", "Multi-layer PCB layout", "Gerber export for JLCPCB"],
    summary: "Cross-platform open-source electronics design automation (EDA) suite for custom PCB fabrication.",
    when: "Best zero-cost choice for designing production-ready PCBs without commercial seat restrictions."
  },
  {
    symbol: "Lts", name: "LTspice", sector: "eng", year: 1999, licence: "free",
    freeAlt: "Ngspice / Qucs-S",
    usedBy: ["EEE & ECE Students", "Power Electronics Engineers", "Analog Designers"],
    usedIn: ["SPICE circuit simulation", "SMPS & inverter waveforms", "Filter analysis"],
    summary: "Fast analog electronic circuit simulator with built-in switching regulator and op-amp models.",
    when: "Ideal for testing analog and power electronics circuits before building hardware."
  },
  {
    symbol: "Ans", name: "Ansys", sector: "eng", year: 1970, licence: "student",
    freeAlt: "OpenFOAM / CalculiX",
    usedBy: ["Aerospace Engineers", "Thermal & Structural Analysts", "EV Battery Teams"],
    usedIn: ["FEA structural analysis", "CFD fluid airflow", "Electromagnetic simulation"],
    summary: "Engineering simulation suite for finite element analysis (FEA), fluid dynamics (CFD), and electromagnetics.",
    when: "Use Ansys Student edition for academic FEA/CFD; use OpenFOAM for open-source computational fluid dynamics."
  },

  // GOV
  {
    symbol: "Eof", name: "NIC e-Office", sector: "gov", year: 2010, licence: "free",
    freeAlt: "Nextcloud / Alfresco Community",
    usedBy: ["Central & State Govt Staff", "Secretariat Officers", "Public Sector Units"],
    usedIn: ["Paperless file movement", "Digital signature approvals", "RTI & dak tracking"],
    summary: "National Informatics Centre (NIC) digital workplace suite replacing physical paper files across Indian government departments.",
    when: "Used inside Indian government ministries and collectorates for auditable digital file routing."
  },
  {
    symbol: "Pfm", name: "PFMS", sector: "gov", year: 2009, licence: "free",
    freeAlt: "Government Portal (Public Financial Management)",
    usedBy: ["Govt Treasury Officers", "Scheme Nodal Agencies", "Scholarship & Grant Admins"],
    usedIn: ["Direct Benefit Transfer (DBT)", "Central scheme fund tracking", "Sanction order audit"],
    summary: "Public Financial Management System by Controller General of Accounts for real-time tracking of government funds and DBT.",
    when: "Mandatory for government departments, colleges, and NGOs receiving central scheme grants."
  },
  {
    symbol: "Gem", name: "GeM Portal", sector: "gov", year: 2016, licence: "free",
    freeAlt: "Government e-Marketplace (Official)",
    usedBy: ["Govt Procurement Officers", "MSME Vendors", "Public Institutions"],
    usedIn: ["Government tenders & bids", "Direct departmental purchases", "Vendor invoicing"],
    summary: "India's national public procurement portal connecting MSME sellers directly with government ministries and PSUs.",
    when: "Essential for Indian startups/MSMEs selling hardware or services to government offices."
  },
  {
    symbol: "Bhv", name: "ISRO Bhuvan", sector: "gov", year: 2009, licence: "free",
    freeAlt: "QGIS + OpenStreetMap",
    usedBy: ["Urban Planners", "Agriculture & Watershed Officers", "Disaster Management"],
    usedIn: ["Indian satellite imagery", "Land-use mapping", "District geospatial data"],
    summary: "ISRO's national geoportal providing high-resolution Indian earth-observation imagery and thematic GIS layers.",
    when: "Use for Indian district-level geospatial analysis, watershed planning, and environmental projects."
  },
  {
    symbol: "Dgl", name: "DigiLocker", sector: "gov", year: 2015, licence: "free",
    freeAlt: "Official India Stack Wallet",
    usedBy: ["Citizens & Students", "Verification Officers", "Universities & RTOs"],
    usedIn: ["Authentic digital certificates", "Driving licence & RC verification", "API issuer integration"],
    summary: "Ministry of Electronics & IT cloud platform for issuing and verifying legally valid digital documents.",
    when: "Use for paperless document verification or integrating verified KYC into student/citizen apps."
  },

  // FIN
  {
    symbol: "Tly", name: "TallyPrime", sector: "fin", year: 1986, licence: "paid",
    freeAlt: "GnuCash / Manager.io Free",
    usedBy: ["Chartered Accountants", "Indian SMEs & Retailers", "Audit Firms"],
    usedIn: ["GST e-invoicing & returns", "Inventory & ledger accounting", "Payroll & TDS"],
    summary: "India's most widely used business accounting, inventory, and GST compliance software.",
    when: "Standard for Indian SMEs and CA articleship; use GnuCash for basic open-source double-entry bookkeeping."
  },
  {
    symbol: "Zbk", name: "Zoho Books", sector: "fin", year: 2011, licence: "paid",
    freeAlt: "Zoho Books Free Tier (<₹25L turnover) / ERPNext",
    usedBy: ["Indian Startups", "Freelancers", "Finance Teams"],
    usedIn: ["Automated GST filing", "Bank reconciliation", "Client invoicing"],
    summary: "Cloud-based GST-compliant accounting platform built in India with free tier support for small businesses.",
    when: "Great for startups needing cloud invoicing and automated GST reconciliation."
  },
  {
    symbol: "Pbi", name: "Power BI", sector: "fin", year: 2011, licence: "paid",
    freeAlt: "Power BI Desktop Free / Apache Superset",
    usedBy: ["Data Analysts", "Finance Controllers", "Operations Managers"],
    usedIn: ["Executive KPI dashboards", "Excel & SQL data modeling", "Revenue forecasting"],
    summary: "Business intelligence and interactive data visualization tool for turning raw spreadsheets into live dashboards.",
    when: "Use Power BI Desktop free for local analytics; use Apache Superset or Metabase for open-source web dashboards."
  },
  {
    symbol: "Gst", name: "GST Offline Tool", sector: "fin", year: 2017, licence: "free",
    freeAlt: "Official GSTN Utility",
    usedBy: ["Tax Practitioners", "Accountants", "Business Owners"],
    usedIn: ["GSTR-1 & GSTR-2B reconciliation", "JSON return generation", "Offline invoice validation"],
    summary: "Official Goods and Services Tax Network desktop utility for preparing and validating GST returns offline.",
    when: "Useful when reconciling thousands of B2B invoices offline before uploading to the GST portal."
  },

  // LAW
  {
    symbol: "Ect", name: "e-Courts CIS", sector: "law", year: 2013, licence: "free",
    freeAlt: "Official e-Courts Services Portal",
    usedBy: ["Advocates", "Court Clerks", "Litigants"],
    usedIn: ["Daily cause lists", "CNR case status tracking", "Certified judgment orders"],
    summary: "Case Information System powering District and High Courts across India for transparent case tracking.",
    when: "Essential daily tool for practicing advocates and law interns tracking court hearings."
  },
  {
    symbol: "Mnp", name: "Manupatra", sector: "law", year: 2000, licence: "paid",
    freeAlt: "Indian Kanoon (Free Search)",
    usedBy: ["Lawyers", "Law Students", "Corporate Legal Teams"],
    usedIn: ["Supreme Court & High Court precedents", "Bare acts & notifications", "Citation research"],
    summary: "Comprehensive Indian legal database for case law research, statutes, and tribunal judgments.",
    when: "Use in law firms and college libraries; use Indian Kanoon for fast, free public judgment searches."
  },
  {
    symbol: "Mca", name: "MCA21 Portal", sector: "law", year: 2006, licence: "free",
    freeAlt: "Official Ministry of Corporate Affairs Portal",
    usedBy: ["Company Secretaries (CS)", "Startup Founders", "Corporate Lawyers"],
    usedIn: ["Company & LLP incorporation", "Annual ROC filings", "Director DIN compliance"],
    summary: "Ministry of Corporate Affairs e-governance portal governing all registered companies and LLPs in India.",
    when: "Required for incorporating a startup, filing annual returns, or verifying company directors."
  },
  {
    symbol: "Dcs", name: "DocuSign", sector: "law", year: 2003, licence: "paid",
    freeAlt: "Documenso (Open-Source) / Aadhaar eSign",
    usedBy: ["Legal Ops", "HR & Procurement", "Enterprise Sales"],
    usedIn: ["Legally binding e-signatures", "Contract audit trails", "NDA workflows"],
    summary: "Digital transaction management platform for signing and auditing agreements remotely.",
    when: "Use Documenso for self-hosted open-source signing or Aadhaar eSign for Indian statutory agreements."
  },

  // POL
  {
    symbol: "Cct", name: "CCTNS", sector: "pol", year: 2009, licence: "free",
    freeAlt: "Official MHA Crime & Criminal Tracking Network",
    usedBy: ["State Police Stations", "Investigation Officers", "SCRB / NCRB"],
    usedIn: ["Digital FIR registration", "National criminal database search", "Charge-sheet tracking"],
    summary: "Mission-mode e-governance system connecting over 16,000 police stations across India for crime investigation.",
    when: "Core operational software used inside Indian police stations for FIRs and inter-state criminal records."
  },
  {
    symbol: "Aut", name: "Autopsy", sector: "pol", year: 2000, licence: "oss",
    freeAlt: "Built-in Open-Source (Alternative to EnCase)",
    usedBy: ["Cyber Crime Investigators", "Digital Forensics Labs", "SOC Analysts"],
    usedIn: ["Hard drive & mobile image recovery", "Deleted file timeline", "Hash & malware triage"],
    summary: "Open-source digital forensics platform built on The Sleuth Kit for investigating disk images and smartphones.",
    when: "Best free forensic workbench for cyber-security students and law-enforcement digital labs."
  },
  {
    symbol: "Wsk", name: "Wireshark", sector: "pol", year: 1998, licence: "oss",
    freeAlt: "Built-in Open-Source (tcpdump)",
    usedBy: ["Cyber Police Units", "Network Engineers", "Security Researchers"],
    usedIn: ["Live packet capture", "Protocol & intrusion analysis", "Network troubleshooting"],
    summary: "World's foremost open-source network protocol analyzer for inspecting traffic down to individual packets.",
    when: "Indispensable for network debugging, ethical hacking labs, and cyber-incident investigations."
  },
  {
    symbol: "Qgs", name: "QGIS", sector: "pol", year: 2002, licence: "oss",
    freeAlt: "Built-in Open-Source (Alternative to ArcGIS)",
    usedBy: ["Defence & Terrain Analysts", "Civil & Forest Officers", "GIS Researchers"],
    usedIn: ["Crime hotspot mapping", "Elevation & satellite overlays", "Shapefile vector analysis"],
    summary: "Professional open-source Geographic Information System for creating, analyzing, and publishing spatial maps.",
    when: "Full-featured zero-cost replacement for commercial ArcGIS desktop workflows."
  },
  {
    symbol: "Ros", name: "ROS 2", sector: "pol", year: 2017, licence: "oss",
    freeAlt: "Built-in Open-Source (Robot Operating System)",
    usedBy: ["Defence Robotics Teams", "Autonomous Drone Startups", "Robotics Labs"],
    usedIn: ["LiDAR & SLAM navigation", "Multi-robot communication", "Gazebo simulation"],
    summary: "Open-source middleware and toolset for building autonomous drones, rovers, and industrial robots.",
    when: "Standard framework for autonomous navigation and defence/academic robotics prototypes."
  },

  // MED
  {
    symbol: "Esj", name: "e-Sanjeevani", sector: "med", year: 2019, licence: "free",
    freeAlt: "Official National Telemedicine Service",
    usedBy: ["Doctors & Specialists", "Health & Wellness Centres", "Patients"],
    usedIn: ["Doctor-to-patient teleconsultation", "e-Prescription generation", "Rural OPD referrals"],
    summary: "Ministry of Health & Family Welfare's national telemedicine platform powering millions of remote consultations.",
    when: "Used by Indian government doctors and PHCs for remote outpatient consultations."
  },
  {
    symbol: "Sli", name: "3D Slicer", sector: "med", year: 1998, licence: "oss",
    freeAlt: "Built-in Open-Source (Alternative to Mimics)",
    usedBy: ["Radiologists", "Surgeons", "Biomedical Engineers"],
    usedIn: ["CT & MRI 3D reconstruction", "Tumor segmentation", "3D-printed surgical models"],
    summary: "Free, open-source software for visualization, segmentation, and 3D analysis of medical DICOM images.",
    when: "Best zero-cost tool for medical imaging research and surgical planning from CT/MRI scans."
  },
  {
    symbol: "Ohf", name: "OHIF Viewer", sector: "med", year: 2015, licence: "oss",
    freeAlt: "Built-in Open-Source Web DICOM Viewer",
    usedBy: ["Hospital PACS Teams", "Medical AI Developers", "Diagnostic Centres"],
    usedIn: ["Browser-based X-ray/MRI viewing", "Radiology annotations", "Zero-footprint PACS"],
    summary: "Extensible open-source web-based medical imaging viewer built for hospital PACS and AI diagnostics.",
    when: "Use when building web telemedicine portals or viewing DICOM scans without installing desktop software."
  },
  {
    symbol: "Gnh", name: "GNU Health", sector: "med", year: 2008, licence: "oss",
    freeAlt: "Built-in Open-Source Hospital Management",
    usedBy: ["Public Hospitals", "Rural Clinics", "Health Informatics Teams"],
    usedIn: ["Electronic Medical Records (EMR)", "Lab & pharmacy inventory", "ICD-10 disease tracking"],
    summary: "Libre hospital and health information system adopted by public clinics and medical institutions worldwide.",
    when: "Ideal open-source hospital management system for clinics avoiding expensive proprietary EHR vendors."
  },

  // EDU
  {
    symbol: "Mdl", name: "Moodle", sector: "edu", year: 2002, licence: "oss",
    freeAlt: "Built-in Open-Source (Alternative to Blackboard)",
    usedBy: ["Engineering Colleges", "Universities", "Corporate Trainers"],
    usedIn: ["Online quizzes & assignments", "Course material hosting", "Automated grading"],
    summary: "World's most popular open-source Learning Management System used by universities and NPTEL-style portals.",
    when: "Best self-hosted LMS for colleges conducting online lab evaluations and internal exams."
  },
  {
    symbol: "Obs", name: "OBS Studio", sector: "edu", year: 2012, licence: "oss",
    freeAlt: "Built-in Open-Source Screen & Lecture Recorder",
    usedBy: ["Professors & YouTubers", "Lab Demonstrators", "Live Streamers"],
    usedIn: ["HD lecture recording", "Picture-in-picture coding demos", "Live webinar streaming"],
    summary: "Free, open-source software for low-overhead screen recording and live multi-camera broadcasting.",
    when: "Go-to zero-cost recorder for creating crisp tutorials, project demos, and online classes."
  },
  {
    symbol: "Ggb", name: "GeoGebra", sector: "edu", year: 2001, licence: "free",
    freeAlt: "Desmos / SymPy",
    usedBy: ["Math & Physics Teachers", "Engineering Students", "Competitive Exam Prep"],
    usedIn: ["Interactive 3D calculus graphs", "Geometry & vector proofs", "Physics simulations"],
    summary: "Interactive mathematics suite combining geometry, algebra, spreadsheets, graphing, and 3D calculus.",
    when: "Makes visualizing differential equations, vectors, and functions effortless in classrooms."
  },
  {
    symbol: "Ovl", name: "Overleaf", sector: "edu", year: 2012, licence: "free",
    freeAlt: "TeXstudio / MiKTeX (Offline Open-Source)",
    usedBy: ["B.Tech Final Year Students", "Researchers & PhDs", "IEEE Paper Authors"],
    usedIn: ["IEEE/ACM conference papers", "B.Tech thesis formatting", "ATS-friendly resumes"],
    summary: "Collaborative cloud LaTeX editor with live PDF preview for academic papers, theses, and clean resumes.",
    when: "Use Overleaf free tier for team project reports and IEEE papers; use TeXstudio for offline compilation."
  },
  {
    symbol: "Ank", name: "Anki", sector: "edu", year: 2006, licence: "oss",
    freeAlt: "Built-in Open-Source Spaced Repetition",
    usedBy: ["GATE & UPSC Aspirants", "Medical Students", "Language Learners"],
    usedIn: ["Active recall flashcards", "Formula & drug memorization", "Long-term exam revision"],
    summary: "Open-source spaced-repetition flashcard app that schedules reviews right before you forget.",
    when: "Highly effective for GATE formulas, medical terminology, and interview definitions."
  },

  // BIZ
  {
    symbol: "Fig", name: "Figma", sector: "biz", year: 2016, licence: "free",
    freeAlt: "Penpot (Open-Source)",
    usedBy: ["UI/UX Designers", "Frontend Developers", "Product Managers"],
    usedIn: ["App & website wireframes", "Interactive prototypes", "Design systems"],
    summary: "Collaborative browser-based interface design and prototyping tool with a generous free starter plan.",
    when: "Use Figma Free for hackathon & startup UI mockups; use Penpot if you want 100% open-source self-hosting."
  },
  {
    symbol: "Odo", name: "Odoo", sector: "biz", year: 2005, licence: "oss",
    freeAlt: "Odoo Community Edition / ERPNext",
    usedBy: ["MSMEs & Manufacturers", "Retail Chains", "Startup Operations"],
    usedIn: ["CRM & sales pipeline", "Inventory & manufacturing", "HR & invoicing"],
    summary: "Modular open-source business suite covering CRM, e-commerce, accounting, inventory, and manufacturing.",
    when: "Best open-source alternative to expensive SAP or Salesforce setups for growing Indian businesses."
  },
  {
    symbol: "Jra", name: "Jira", sector: "biz", year: 2002, licence: "free",
    freeAlt: "Plane (Open-Source) / GitHub Projects",
    usedBy: ["Software Engineering Teams", "Scrum Masters", "Product Companies"],
    usedIn: ["Agile sprint boards", "Bug & issue tracking", "Release roadmaps"],
    summary: "Issue and project tracking software used by software teams for Scrum and Kanban workflows (free up to 10 users).",
    when: "Standard in IT companies; use Plane or GitHub Projects for open-source agile boards."
  },
  {
    symbol: "Pst", name: "Postman", sector: "biz", year: 2012, licence: "free",
    freeAlt: "Hoppscotch / Bruno (Open-Source)",
    usedBy: ["Backend & Full-Stack Devs", "QA Engineers", "API Integrators"],
    usedIn: ["REST & GraphQL testing", "Automated API collections", "Mock servers"],
    summary: "API development platform for building, testing, and documenting HTTP endpoints.",
    when: "Use Bruno or Hoppscotch if you want offline, Git-friendly open-source API testing without cloud lock-in."
  }
];
