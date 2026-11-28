import { Project, SkillCategory, ExperienceItem, Certification, Education } from '../types';

const BASE_URL = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export const PERSONAL_INFO = {
  name: "ARJUN C S",
  introLabel: "PERSONAL PORTFOLIO / CYBERSECURITY",
  primaryTitle: "Aspiring Cybersecurity Professional",
  specialization: "Penetration Testing | SOC Operations | Vulnerability Assessment",
  supportingIdentity: "B.Sc. Computer Science Graduate",
  currentTraining: "Student Trainee — Offenso Hackers Academy",
  location: "Kollam, Kerala, India",
  email: "arjuncs2005@gmail.com",
  phone: "+91 8075283504",
  linkedin: "https://linkedin.com/in/arjuncs05",
  github: "https://github.com/Arjun187187",
  profileImage: `${BASE_URL}images/arjun%20cs.jpeg`,
  resumeUrl: `${BASE_URL}Arjun_C_S_Resume.pdf`,
  educationShort: "Madras Christian College | B.Sc. Computer Science",
  heroIntroduction:
    "I'm a B.Sc. Computer Science graduate with practical cybersecurity training and hands-on exposure to web application security testing, vulnerability assessment, network security and security monitoring.\n\nI enjoy exploring security vulnerabilities, understanding attack techniques and developing practical cybersecurity solutions through authorized labs, CTF challenges and independent projects.",
  targetRoles: [
    "Junior Penetration Tester",
    "Junior SOC Analyst",
    "Junior Security Analyst",
    "VAPT Analyst"
  ],
  aboutContent:
    "I'm a B.Sc. Computer Science graduate from Madras Christian College with a strong interest in cybersecurity.\n\nThrough my training at Offenso Hackers Academy, I have developed practical exposure to offensive and defensive security methodologies, including web application penetration testing, vulnerability assessment, network security and security monitoring.\n\nAlongside my training, I have independently developed cybersecurity projects including THREATNEX, an AI-powered threat intelligence platform, and NetSecure, a network security assessment and reporting platform.\n\nI continuously work on improving my technical knowledge through hands-on labs, CTF challenges and security research."
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "offensive",
    title: "Offensive Security",
    iconName: "ShieldAlert",
    description: "Methodologies and techniques for web, network, and application security evaluation.",
    skills: [
      "Web Application Penetration Testing",
      "API Penetration Testing",
      "Network Penetration Testing",
      "Network Exploitation",
      "Android Application Penetration Testing",
      "Privilege Escalation",
      "OWASP Top 10",
      "Authentication and Authorization Testing",
      "Security Misconfiguration Testing",
      "Manual Security Testing"
    ]
  },
  {
    id: "active-directory",
    title: "Active Directory",
    iconName: "Network",
    description: "Domain reconnaissance, identity architecture evaluation, and credential manipulation analysis.",
    skills: [
      "Active Directory Enumeration",
      "Domain Enumeration",
      "Kerberoasting",
      "AS-REP Roasting",
      "BloodHound",
      "DCSync",
      "Pass-the-Hash",
      "Pass-the-Ticket"
    ]
  },
  {
    id: "android",
    title: "Android Security",
    iconName: "Smartphone",
    description: "Mobile application bytecode inspection, decompilation, and dynamic runtime manipulation.",
    skills: [
      "JADX",
      "Frida",
      "APK Reverse Engineering",
      "Static Application Analysis",
      "Dynamic Application Analysis"
    ]
  },
  {
    id: "security-tools",
    title: "Security Tools",
    iconName: "Wrench",
    description: "Industry-standard offensive toolkits, intercepting proxies, and protocol scanners.",
    skills: [
      "Burp Suite Professional",
      "Metasploit Framework",
      "Nmap",
      "Gobuster",
      "SQLMap",
      "WPScan",
      "Impacket Suite",
      "Kerbrute",
      "Hydra",
      "Hashcat",
      "Wireshark"
    ]
  },
  {
    id: "defensive",
    title: "Defensive Security",
    iconName: "ShieldCheck",
    description: "Protocol inspection, SIEM event correlation, alert triage, and security telemetry analysis.",
    skills: [
      "TCP/IP",
      "Network Traffic Analysis",
      "Network Reconnaissance",
      "Splunk",
      "Wazuh",
      "Security Log Analysis",
      "Alert Investigation",
      "Security Event Monitoring"
    ]
  },
  {
    id: "vapt-reporting",
    title: "Vulnerability Assessment and Reporting",
    iconName: "FileCheck",
    description: "Structured assessment lifecycle from triage to actionable remediation roadmaps.",
    skills: [
      "Vulnerability Identification",
      "Vulnerability Analysis",
      "Vulnerability Validation",
      "Evidence Collection",
      "Severity Assessment",
      "Technical Reporting",
      "Remediation Recommendations"
    ]
  },
  {
    id: "systems-programming",
    title: "Programming and Operating Systems",
    iconName: "Terminal",
    description: "Scripting languages, databases, web technologies, and security-focused operating systems.",
    skills: [
      "Python",
      "SQL",
      "HTML",
      "CSS",
      "JavaScript",
      "Kali Linux",
      "Ubuntu",
      "Windows"
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "threatnex",
    number: "01",
    title: "THREATNEX",
    tagline: "AI-Powered Cyber Threat Intelligence and Investigation Platform",
    githubUrl: "https://github.com/Arjun187187/THREATNEX",
    summary: "Developed a full-stack threat intelligence and investigation platform, containerized with Docker and Docker Compose. It aggregates multi-source threat intelligence feeds, enriches indicators of compromise, and leverages Google Gemini AI for evidence-based threat hypotheses and MITRE ATT&CK attribution.",
    technologies: [
      "Python", "FastAPI", "React.js", "TypeScript", "PostgreSQL",
      "Redis", "SQLAlchemy", "Docker", "Docker Compose",
      "Google Gemini AI", "VirusTotal", "AbuseIPDB", "AlienVault OTX",
      "URLhaus", "JWT", "Argon2id", "RBAC"
    ],
    architectureSteps: [
      {
        step: "01",
        label: "IOC Ingestion & Feed Sync",
        desc: "Ingests indicators of compromise (IPv4, IPv6, domain, URL, file-hash) and synchronizes external threat intelligence feeds."
      },
      {
        step: "02",
        label: "Multi-Source Enrichment",
        desc: "Automated queries across VirusTotal, AbuseIPDB, AlienVault OTX, and URLhaus APIs with Redis caching."
      },
      {
        step: "03",
        label: "AI Threat Analysis",
        desc: "Google Gemini-assisted analysis delivering structured, evidence-based threat hypotheses and MITRE ATT&CK attribution."
      },
      {
        step: "04",
        label: "Case & Investigation Lifecycle",
        desc: "Alert triage, threat watchlists, case tracking, immutable audit logging, and automated structured report exports."
      }
    ],
    keyCapabilities: [
      "IOC investigation and enrichment (IPv4, IPv6, domain, URL, and file hash)",
      "Direct API integrations: VirusTotal, AbuseIPDB, AlienVault OTX, and URLhaus",
      "Threat intelligence feed synchronization and reputation aggregation",
      "Google Gemini-assisted threat analysis producing evidence-based threat hypotheses",
      "MITRE ATT&CK framework technique attribution",
      "Alert management and threat watchlists",
      "Case management and investigation tracking",
      "Structured report generation and forensic audit logging",
      "JWT authentication with Argon2id password hashing",
      "Admin and Analyst role-based access control (RBAC)",
      "Containerized deployment using Docker and Docker Compose"
    ],
    securityHighlights: [
      {
        title: "JWT Authentication & Argon2id Password Hashing",
        description: "Secured user authentication with cryptographic tokens and state-of-the-art Argon2id hashing algorithms."
      },
      {
        title: "Role-Based Access Control (RBAC)",
        description: "Strict privilege separation between Administrator and Analyst roles for sensitive investigative operations."
      },
      {
        title: "Tamper-Evident Audit Logging",
        description: "Complete trace of all analyst queries, IOC enrichment calls, and case modifications."
      }
    ]
  },
  {
    id: "netsecure",
    number: "02",
    title: "NetSecure",
    tagline: "Network Security Assessment and Reporting Platform",
    githubUrl: "https://github.com/Arjun187187/NetSecure",
    summary: "Developed a Python and Flask security assessment platform for authorized network security assessments, featuring target validation, private subnet host discovery, non-shell service enumeration, and automated PDF/JSON reporting.",
    technologies: [
      "Python", "Flask", "Nmap", "HTML", "CSS", "JavaScript", "ReportLab"
    ],
    architectureSteps: [
      {
        step: "01",
        label: "Authorized Scope Validation",
        desc: "Enforces strict target scope validation and private subnet verification prior to execution."
      },
      {
        step: "02",
        label: "Host & Service Discovery",
        desc: "Subnet host discovery and TCP service enumeration using socket checks and Nmap service detection."
      },
      {
        step: "03",
        label: "Posture Scoring & Analysis",
        desc: "Evidence-based findings with severity and confidence ratings, and a severity-weighted 0–100 posture score."
      },
      {
        step: "04",
        label: "Report Generation",
        desc: "Actionable remediation roadmaps compiled into machine-readable JSON and PDF reports via ReportLab."
      }
    ],
    keyCapabilities: [
      "Authorized target validation preventing out-of-scope testing",
      "Private subnet host discovery across local networks",
      "TCP service enumeration using low-overhead socket-based checks",
      "Deep service detection utilizing Nmap",
      "Evidence-based security findings with severity and confidence ratings",
      "Remediation guidance for identified weaknesses",
      "Severity-weighted 0–100 security posture score",
      "Centralized asset dashboard, scan history, and findings dashboard",
      "Automated JSON assessment reports",
      "Publication-grade PDF assessment reports using ReportLab",
      "Input validation and safe, non-shell Nmap execution"
    ],
    securityHighlights: [
      {
        title: "Non-Shell Nmap Execution",
        description: "Avoids vulnerable shell execution wrappers by invoking scanning utilities via safe subprocess arrays, preventing command injection."
      },
      {
        title: "Target Scope Validation",
        description: "Enforces target boundary checks to verify that scans only execute against authorized IP ranges and subnets."
      },
      {
        title: "Deterministic Posture Score",
        description: "Provides an objective 0–100 risk rating derived from discovered services and configuration findings."
      }
    ]
  }
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    role: "Student Trainee",
    organization: "Offenso Hackers Academy",
    period: "2026 – Present",
    type: "Training & Practice",
    points: [
      "Conducted authorized manual web application testing on Offenso practice labs to identify and validate OWASP Top 10 vulnerabilities.",
      "Analysed HTTP requests and responses using Burp Suite Professional to test and validate vulnerabilities, applying SQLMap and WPScan in relevant authorized assessments to confirm SQL injection and WordPress weaknesses.",
      "Performed network reconnaissance and service enumeration, and analysed network traffic and protocols using Wireshark while practising network security assessment methodologies.",
      "Gained hands-on laboratory exposure to Splunk and Wazuh, performing security log analysis, alert review and basic security event investigation within offensive and defensive security training.",
      "Participated in cybersecurity Capture The Flag (CTF) programmes alongside PortSwigger Web Security Academy and TryHackMe labs, practising technical problem-solving and vulnerability discovery.",
      "Prepared structured penetration testing reports documenting evidence, severity ratings and remediation recommendations on authorized practice labs."
    ],
    tags: [
      "OWASP Top 10", "Burp Suite Pro", "SQLMap", "WPScan", "Wireshark",
      "Splunk", "Wazuh", "TryHackMe", "PortSwigger", "Penetration Testing Reporting"
    ]
  },
  {
    role: "Software Development Intern",
    organization: "Eone Technologies, Chennai",
    period: "May – June 2025",
    type: "Internship",
    points: [
      "Developed Android/mobile application features using the OutSystems platform during a 30-day internship.",
      "Collaborated with the engineering team on mobile UI components, application logic, and workflow integrations."
    ],
    tags: [
      "Mobile Development", "OutSystems", "Android Features", "Application Architecture"
    ]
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    name: "CompTIA Security+",
    issuer: "CompTIA",
    status: "In Progress",
    focus: "Enterprise Security Architecture, Incident Response & Threat Management",
    badgeCode: "Active Study"
  },
  {
    name: "Cisco Ethical Hacker",
    issuer: "Cisco Networking Academy",
    status: "Completed",
    focus: "Offensive Methodologies, Reconnaissance, Exploitation & Defense Validation",
    badgeCode: "Certified"
  },
  {
    name: "Cisco Cybersecurity Essentials",
    issuer: "Cisco Networking Academy",
    status: "Completed",
    focus: "Foundational Security Principles, Cryptography & Threat Mitigation",
    badgeCode: "Certified"
  },
  {
    name: "Cisco Python Essentials 1",
    issuer: "Cisco Networking Academy",
    status: "Completed",
    focus: "Algorithmic Problem Solving, Scripting & Programmatic Security Automation",
    badgeCode: "Certified"
  },
  {
    name: "C3SA — Certified Cyber Security Analyst",
    issuer: "Cyber Security Certification",
    status: "Completed",
    focus: "Threat Identification, Security Log Interpretation & Security Operations",
    badgeCode: "Certified"
  },
  {
    name: "Cyberwarfare Labs (CWL)",
    issuer: "Cyberwarfare Labs",
    status: "Completed",
    focus: "Tactical Security Labs, Network Exploitation & Adversary Simulation Practice",
    badgeCode: "Certified"
  }
];

export const EDUCATION_DATA: Education = {
  degree: "B.Sc. Computer Science",
  institution: "Madras Christian College, Chennai",
  period: "2023 – 2026",
  description: "Comprehensive undergraduate computer science curriculum emphasizing computer networking, operating systems, database management, algorithms, and software development fundamentals.",
  highlights: [
    "Computer Networks & TCP/IP Protocols",
    "Operating Systems Architecture (Linux & Windows)",
    "Database Management Systems & Relational Data Security (SQL)",
    "Object-Oriented Programming & Data Structures",
    "Web Application Architecture & Client-Server Communication"
  ]
};

export const PROFESSIONAL_QUALITIES = [
  {
    name: "Analytical Thinking",
    description: "Systematic decomposition of complex systems, protocols, and network traces into logical components."
  },
  {
    name: "Problem-Solving",
    description: "Methodical troubleshooting of security anomalies, exploitation bottlenecks, and defensive bypasses."
  },
  {
    name: "Critical Thinking",
    description: "Objective evaluation of threat data, eliminating false positives and prioritizing genuine security risks."
  },
  {
    name: "Attention to Detail",
    description: "Rigorous inspection of HTTP requests, subtle system log deviations, and precise vulnerability validation."
  },
  {
    name: "Communication Skills",
    description: "Documenting technical vulnerabilities with clear, reproducible evidence and actionable remediation steps."
  },
  {
    name: "Team Collaboration",
    description: "Effective teamwork within cross-functional teams, CTF challenges, and collaborative technical initiatives."
  },
  {
    name: "Adaptability",
    description: "Quick acclimation to evolving threat vectors, novel vulnerabilities, and diverse operating environments."
  },
  {
    name: "Continuous Learning",
    description: "Daily hands-on practice on TryHackMe, PortSwigger Web Security Academy, and authorized security labs."
  }
];
