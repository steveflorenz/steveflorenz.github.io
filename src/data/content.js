// All site copy lives here. Edit text without touching components.
const pad = (n) => String(n).padStart(2, "0");

export const brand = "<FL0/>";

/* ---------- Intro ---------- */
export const welcome = {
  kicker: "Welcome",
  hint: "Click or scroll to enter",
  greetings: [
    "Hello there, friend!",
    "Welcome! Glad you’re here.",
    "Nice to meet you!",
    "Hey there! Thanks for stopping by.",
    "Howdy! Thanks for visiting.",
  ],
};

export const navItems = [
  { label: "About", target: "about", key: "about" },
  { label: "Work", target: "work", key: "work" },
  { label: "Skills", target: "skills", key: "skills" },
  { label: "Certificates", target: "certificates", key: "certificates" },
  { label: "Contact", target: "contact", key: "contact" },
];

/* ---------- Hero ---------- */
export const hero = {
  kicker: "Develop + Secure",
  title: "Hi, I’m Florenz",
  subtitle: "Let’s build something.",
  tags: ["Development", "Networking", "Cybersecurity", "Administration"],
  cue: { label: "Scroll", target: "about" },
};

/* ---------- About ---------- */
export const about = {
  index: `${pad(1)} — About`,
  headline: "Build, harden, & troubleshoot live systems",
  paragraphs: [
    "I work across systems administration, infrastructure, and IT operations, with a background in computer science and a curiosity for how things work behind the scenes. From Linux, macOS, and Windows environments to networking, automation, and security, I enjoy working directly with systems, investigating problems, and figuring out what happens beneath the surface.",
    "I am drawn to infrastructure, system hardening, security monitoring, and building small tools or automations that solve practical problems. I tend to learn by experimenting, troubleshooting, and getting hands-on with technology.",
  ],
};

const workGroups = [
  {
    id: "work",
    title: "Projects + Research",
    subcopy: "",
    items: [
      {
        name: "Corporate Website",
        badge: "Website",
        year: "2024 – 2025",
        href: "https://www.lmiitsolutions.com",
        desc: "Designed, deployed, and configured the organization's corporate web platform, establishing its online presence and presenting its IT and engineering service offerings. Managed domain and DNS configuration, including authentication mechanism (SPF, DKIM, and DMARC), ensuring proper domain verification, email deliverabiltiy, and secure communication infrastructure.",
        tags: ["Website", "Design", "SEO", "DNS", "Security", "Configuration"],
      },
      {
        name: "Form Automation",
        badge: "Automation",
        year: "2024 – 2025",
        desc: "Developed an automated form-based approval workflow using Google Appscript, and Google Workspace. Automated request processing, PDF document generation, and sequential approval routing, allowing designated approvers to review and provide signatures at each stage. Once the approval process is completed, the system automatically notifies the requestor of the final approval or rejection status, reducing manual follow-ups and streamlining recurring administrative processes.",
        tags: ["Google", "JavaScript", "Workflow"],
      },
      {
        name: "Google Automated Scheduler",
        badge: "Automation",
        year: "2026",
        desc: "Built an automated scheduling engine to handle the heavy lifting of candidate logistics. Google Forms integrated with Google Calendar so that the moment an applicant submits their availability, the system automatically schedules interviews and sends out calendar invites to both the applicant and the interviewers, streamlining the recruitment process and eliminating manual scheduling tasks.",
        tags: ["Google", "Automation", "App Script"],
      },
      {
        name: "Warehouse Sales ETL API",
        badge: "Python",
        year: "2023",
        desc: "Diagnosed and fixed silent data-corruption bugs in a production ETL pipeline syncing warehouse/sales metrics between an ERP system and a downstream reporting platform, verifying each fix metric-by-metric with the downstream team.",
        tags: [
          "Python",
          "API",
          "Scheduled Jobs",
          "Automation",
          "Data Validation",
        ],
      },
      {
        name: "Internship Experiment Project",
        badge: "Hardware + Web",
        year: "2022",
        desc: "An experimental intelligent shopping cart project capable of returning to its designated post. The initiative involved collaboration between mechatronics interns, senior web developers, and computer science interns to explore the integration of hardware systems with web applications while exposing interns to new technologies.",
        tags: ["CodeIgniter", "PHP", "Arduino"],
      },
    ],
  },
  {
    id: "systems",
    title: "Projects + Implementation",
    subcopy: "",
    items: [
      {
        name: "Process & System Implementation",
        badge: "Odoo ERP",
        year: "2024 – 2025",
        desc: "Designed and implemented a structured helpdesk workflow to streamline issue tracking, prioritization, and resolution. Configured and customized Odoo ERP modules, including CRM, Ticketing, Billing, and Project, to centralize operations, improve response time, and enhance service visibility across teams.",
        tags: [
          "Odoo ERP",
          "Workflow",
          "Implementation",
          "Helpdesk",
          "Field Service",
          "CRM",
          "Project",
          "Billing",
        ],
      },
      {
        name: "Industrial CCTV Surveillance System Deployment",
        badge: "CCTV",
        year: "2026",
        desc: "Participated in the design, implementation, and configuration of a CCTV surveillance system for a large distillery facility in the Philippines, collaborating with engineers during implementation and system integration.",
        tags: ["CCTV", "Network", "Configuration"],
      },
      {
        name: "Campus Access Control & Turnstile System Deployment",
        badge: "Access Control",
        year: "2026",
        desc: "Participated in the deployment and configuration of a campus access control and turnstile system for a major university, collaborating with engineers and techs to support integration, hardware setup, and access management infrastructure.",
        tags: ["Access Control", "Network", "Configuration"],
      },
      {
        name: "Cisco Hyperconverged Infrastructure (HCI) Deployment",
        badge: "Cisco HCI",
        year: "2026",
        desc: "Contributed in the deployment and network testing of a Cisco Hyperconverged Infrastructure solution for a major university, collaborating with engineers to support system implementation, infrastructure integration, firewall and network configuration, and system testing.",
        tags: [
          "Network",
          "Security",
          "Cisco",
          "VPN",
          "Firewalls",
          "Configuration",
        ],
      },
    ],
  },
];

export const work = {
  groups: workGroups.map((g, i) => ({ ...g, index: `${pad(2 + i)} — Work` })),
};

/* ---------- Skills ----------*/
const skillCards = [
  {
    id: "skills", // keep the first card's id as "skills" so the nav link finds it
    title: "Systems + Security",
    subtitle: "Infrastructure, networking & security",
    columns: [
      {
        title: "Network Configuration",
        items: [
          "Cisco Technologies",
          "Network Administration",
          "Firewall Configuration",
          "VLAN Management",
          "VPN",
        ],
      },
      {
        title: "Systems",
        items: ["Linux Server", "macOS", "Windows", "Active Directory"],
      },
      {
        title: "Cyber Security",
        items: [
          "Threat Analytics",
          "Log Analysis & Monitoring",
          "Malware Investigation",
          "Endpoint Management & Triaging",
          "Email Security",
          "Cisco Duo",
          "Kali Linux",
        ],
      },
      // {
      //   title: "Hardware",
      //   items: [
      //     "Computer Hardware",
      //     "Turnstile Setup & Installation",
      //     "CCTV System Installation",
      //     "IP CCTV & iVMS",
      //     "Fiber Optic Splicing",
      //     "RJ45 Crimping",
      //   ],
      // },
      {
        title: "Administration",
        items: [
          "Odoo ERP",
          "Google Workspace",
          "IT Service Management",
          "Asset Management",
          "Access Control",
        ],
      },
    ],
  },
  {
    id: "skills-build",
    title: "Build + Analyze",
    subtitle: "Code, data & design",
    columns: [
      {
        title: "Programming",
        items: ["C++", "Java", "Python", "PHP", "JavaScript", "Scripting"],
      },
      {
        title: "Web Development",
        items: ["React", "HTML & CSS", "Vite", "WordPress", "PHP"],
      },
      {
        title: "Data Science",
        items: [
          "Data Analytics",
          "Data Visualization",
          "Data Scraping",
          "Tableau",
          "Looker Studio",
        ],
      },
      {
        title: "Graphics",
        items: [
          "Adobe Photoshop",
          "Adobe Illustrator",
          "Blender",
          "Animation",
          "Character Design",
        ],
      },
      // Optional soft-skills column. Uncomment to show it (this makes 5 columns):
      // { title: "Working Style", items: ["Team Player", "Attention to Detail"] },
    ],
  },
];

export const skills = {
  cards: skillCards.map((c, i) => ({
    ...c,
    index: `${pad(2 + workGroups.length + i)} — Skills`,
  })),
};

/* ---------- Certs ----------*/
const certificates = [
  {
    id: "cert-1",
    title: "Cisco Blackbelt Meraki Deployment Stage I",
    issuer: "Cisco",
    date: "2025",
    image: "/certs/blackbelt1.png",
    credentialUrl: "",
    tags: ["Cloud", "Networking", "Cisco"],
  },
  {
    id: "cert-2",
    title: "Cisco Blackbelt Meraki Deployment Stage II",
    issuer: "Cisco",
    date: "2025",
    image: "/certs/blackbelt2.png",
    credentialUrl: "",
    tags: ["Cloud", "Networking", "Cisco"],
  },
  {
    id: "cert-3",
    title: "Cisco Blackbelt Meraki Deployment Stage III",
    issuer: "Cisco",
    date: "2026",
    image: "/certs/blackbelt3.png",
    credentialUrl: "",
    tags: ["Management", "Network Configuration", "Cisco"],
  },
  {
    id: "cert-4",
    title: "Kaggle Data Visualization",
    issuer: "Kaggle",
    date: "2023",
    image: "/certs/kaggle.png",
    credentialUrl: "",
    tags: ["Data Science", "Python", "Presentation"],
  },
  {
    id: "cert-5",
    title: "Cisco Networking Basics",
    issuer: "Cisco Academy",
    date: "2025",
    image: "/certs/Net_cert_sfdmendoza.png",
    credentialUrl: "",
    tags: ["Networking", "Internet", "Protocols"],
  },
  {
    id: "cert-6",
    title: "Cisco Operating Systems Basics",
    issuer: "Cisco Academy",
    date: "2025",
    image: "/certs/OS_cert_sfdmendoza.png",
    credentialUrl: "",
    tags: ["Operating Systems", "Linux", "Windows"],
  },
  {
    id: "cert-7",
    title: "Six Sigma White Belt",
    issuer: "Prof. Dr. Marcelo Machado Fernandes",
    date: "2025",
    image: "/certs/SixSigma_WhiteBelt-cert.png",
    credentialUrl: "",
    tags: ["Six Sigma", "Whitebelt", "Business"],
  },
  {
    id: "cert-8",
    title: "Six Sigma Yellow Belt",
    issuer: "Prof. Dr. Marcelo Machado Fernandes",
    date: "2025",
    image: "/certs/SixSigma_YellowBelt-Cert.png",
    credentialUrl: "",
    tags: ["Six Sigma", "Yellowbelt", "Business"],
  },
  {
    id: "cert-9",
    title: "Internship",
    issuer: "Crave Digital Software Development",
    date: "2022",
    image: "/certs/teb_cert.jpg",
    credentialUrl: "",
    tags: ["Web Development", "Internship", "Programming"],
  },
  {
    id: "cert-10",
    title: "Data Visualization and Machine Learning",
    issuer: "University of St. LaSalle, Bacolod",
    date: "2023",
    image: "/certs/workshopcert.jpg",
    credentialUrl: "",
    tags: ["Convention", "Machine Learning", "Data Science"],
  },
  {
    id: "cert-11",
    title: "Reimagining Research Using Machine Learning",
    issuer: "University of St. LaSalle, Bacolod",
    date: "2023",
    image: "/certs/augcert.png",
    credentialUrl: "",
    tags: ["Research", "Machine Learning", "Convention"],
  },
  {
    id: "cert-12",
    title: "Introduction to Cyrpto and Blockchain",
    issuer: "University of St. LaSalle, Bacolod",
    date: "2021",
    image: "/certs/cryptocert.png",
    credentialUrl: "",
    tags: ["Crypto", "Convention", "Blockchain"],
  },
  {
    id: "cert-13",
    title: "Conquer Data Science 2023",
    issuer: "SimpliLearn",
    date: "2023",
    image: "/certs/DataScience_by_Simplilearn_SFM.png",
    credentialUrl: "",
    tags: ["Data Science", "Career Path", "MasterClass"],
  },
  {
    id: "cert-14",
    title: "Data Science with Python",
    issuer: "EDUCBA",
    date: "2023",
    image: "/certs/Educba_cert.png",
    credentialUrl: "",
    tags: ["Python", "Data Science", "Data"],
  },
];

export const certificatesData = {
  index: `${pad(2 + workGroups.length + skillCards.length)} — Certificates`,
  kicker: "Certifications + Credentials",
  title: "Certificates",
  subtitle: "",
  items: certificates,
};

/* ---------- Contact ---------- */
const email = "steveflorenzm@gmail.com";

export const contact = {
  index: `${pad(2 + workGroups.length + skillCards.length + 1)} — Contact`,
  title: "Let’s talk.",
  note: "Open to freelance engagements, full-time roles, and security research collaborations. Response time under 24h.",
  email,
  links: [
    { label: "Email", value: email, href: `mailto:${email}` },
    {
      label: "GitHub",
      value: "github.com/steveflorenz",
      href: "https://github.com/steveflorenz",
      external: true,
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/sf-mendoza",
      href: "https://linkedin.com/in/sf-mendoza",
      external: true,
    },
  ],
  footer: "© 2026 Florenz. All rights reserved. Built with React + Vite.",
};
