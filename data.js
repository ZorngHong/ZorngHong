/**
 * Portfolio Content Configuration — CHHOEURN ZORNGHONG
 * ---------------------------------------------------------------------------
 * Pure HTML / CSS / JavaScript single source of truth.
 * Edit your email, social links, portrait paths, projects, achievements,
 * skills, and business details here—no build step required.
 */

window.PORTFOLIO_DATA = {
  brand: {
    name: "CHHOEURN ZORNGHONG",
    initials: "CZ",
    role: "Network Engineer & SOC Analyst"
  },

  navLinks: [
    { label: "About", href: "#about" },
    { label: "Achievements", href: "#achievements" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Business", href: "#business" },
    { label: "Contact", href: "#contact" }
  ],

  hero: {
    name: "CHHOEURN ZORNGHONG",
    location: "Phnom Penh, Cambodia · Remote Ready",
    title: "Network Engineer & SOC Analyst",
    intro:
      "Architecting segmented, high-availability networks and monitoring security telemetry to detect, investigate, and neutralize threats before they disrupt operations.",
    quickFacts: [
      { icon: "mapPin", label: "Location", value: "Phnom Penh, KH" },
      { icon: "shield", label: "Defense", value: "SOC Tier 1–2 Ops" },
      { icon: "network", label: "Routing", value: "L2/L3, VLAN & VPN" },
      { icon: "activity", label: "Telemetry", value: "SIEM & PCAP Analysis" }
    ],
    portraits: [
      {
        id: "portrait-studio",
        label: "Studio 01",
        caption: "Executive Dark Blazer",
        src: "./images/portrait-1.jpg"
      },
      {
        id: "portrait-tech",
        label: "Studio 02",
        caption: "Techwear Analyst",
        src: "./images/portrait-2.jpg"
      }
    ],
    status: {
      badge: "ACTIVE STATUS",
      headline: "Operating SOC Detection Labs & Resilient Network Engineering",
      detail:
        "Currently expanding MITRE ATT&CK correlation rules in Splunk/Wazuh alongside multi-VLAN firewall automation."
    },
    latestProject: {
      eyebrow: "LATEST PROJECT",
      title: "Enterprise SOC Detection & Telemetry Lab",
      metric: "15+ Custom Correlation Rules",
      href: "#projects"
    }
  },

  about: {
    eyebrow: "01 / ABOUT",
    headline: "Bridging infrastructure resilience with proactive threat defense.",
    pullQuote:
      "Every secure environment starts with clean network architecture—and stays secure through disciplined telemetry.",
    introduction:
      "I'm CHHOEURN ZORNGHONG, a Network Engineer and Security Operations Center (SOC) Analyst focused on building fault-tolerant L2/L3 network topologies and defending endpoints and traffic flows against modern threats.",
    education: {
      degree: "B.S. in Network Engineering & Cybersecurity (Customize with Your Degree)",
      institution: "University / Technical Institute",
      period: "2020 — 2024",
      details:
        "Focused on TCP/IP internetworking, routing & switching, Linux systems, network defense, and digital packet forensics."
    },
    interests: [
      "Zero-Trust VLAN & Firewall Segmentation",
      "SIEM Detection Engineering (Sigma / Splunk / Wazuh)",
      "Deep Packet Inspection & C2 Traffic Hunting",
      "Python & Bash SecOps Alert Automation"
    ],
    careerGoals:
      "Grow into a Senior Network Security Architect & Threat Detection Lead designing automated, high-visibility defense pipelines for modern enterprise networks.",
    philosophy:
      "Complexity is the enemy of both uptime and security. Documented topologies, minimal attack surfaces, and high-signal alerts keep teams calm under pressure."
  },

  achievements: [
    {
      index: "01",
      title: "Enterprise SOC Telemetry & Detection Architecture",
      organization: "Blue Team & Homelab Engineering Milestone",
      date: "2026",
      recognition: "15+ MITRE ATT&CK Detections Deployed",
      description:
        "Engineered a multi-node virtual SOC collecting Windows Sysmon, Linux auditd, and Suricata IDS logs into centralized SIEM pipelines with documented triage playbooks."
    },
    {
      index: "02",
      title: "Multi-VLAN Campus & DMZ Failover Topology",
      organization: "Network Infrastructure Capstone",
      date: "2025",
      recognition: "Zero Lateral Exposure Design",
      description:
        "Designed and validated segmented L3 switching, OSPF dynamic routing, stateful firewall zones, and encrypted IPsec site-to-site VPN tunnels with dual-ISP failover."
    },
    {
      index: "03",
      title: "PCAP Malware & DNS Tunneling Forensics",
      organization: "Cyber Defense & Blue Team Labs",
      date: "2025",
      recognition: "Top-Tier Investigation Track",
      description:
        "Reconstructed staged C2 beacons, anomalous DNS TXT exfiltration, and malicious payloads from raw packet captures using Zeek, Wireshark, and CyberChef."
    },
    {
      index: "04",
      title: "Network & Security Foundations Certification Track",
      organization: "Cisco / CompTIA / Blue Team Curriculum (Update with Your Certs)",
      date: "2024 — Present",
      recognition: "CCNA · Security+ · BTL1 Focus",
      description:
        "Continuous hands-on mastery across enterprise routing, packet filtering, vulnerability assessment, and real-time incident response simulations."
    }
  ],

  skills: {
    eyebrow: "03 / SKILLS & STACK",
    headline: "Core capabilities across networking, network security, operating systems, and lab tooling.",
    categories: [
      {
        code: "NETWORKING",
        title: "Routing, Switching & Core Network Protocols",
        description:
          "Designing, subnetting, and troubleshooting switched and routed topologies with redundancy and segmentation.",
        groups: [
          {
            label: "Foundations & Addressing",
            icon: "network",
            items: ["CCNA", "TCP/IP", "OSI Model", "IPv4 / IPv6", "Subnetting"]
          },
          {
            label: "Switching & Redundancy",
            icon: "router",
            items: ["VLAN", "Inter-VLAN Routing", "STP", "EtherChannel", "HSRP / VRRP"]
          },
          {
            label: "Routing Protocols",
            icon: "activity",
            items: ["OSPF", "RIP", "Static Routing"]
          },
          {
            label: "Services & Access Control",
            icon: "server",
            items: ["ACL", "DHCP", "DNS"]
          }
        ]
      },
      {
        code: "NETWORK SECURITY",
        title: "Traffic Inspection, Hardening & Defense",
        description:
          "Securing network perimeters, filtering traffic with ACLs and firewalls, and inspecting packets for threats.",
        groups: [
          {
            label: "Security Foundations",
            icon: "shield",
            items: ["Network Security Fundamentals", "Cybersecurity Fundamentals"]
          },
          {
            label: "Perimeter & Filtering",
            icon: "check",
            items: ["Firewall", "Access Control Lists"]
          },
          {
            label: "Traffic & Port Analysis",
            icon: "search",
            items: ["Wireshark", "Nmap"]
          },
          {
            label: "Protocols & Diagnostics",
            icon: "activity",
            items: ["HTTPS / TLS", "Network Troubleshooting"]
          }
        ]
      },
      {
        code: "OPERATING SYSTEMS",
        title: "Windows & Linux Systems Administration",
        description:
          "Managing users, permissions, remote access, and system logs across desktop and server environments.",
        groups: [
          {
            label: "Platforms",
            icon: "layout",
            items: ["Windows 11", "Ubuntu Linux"]
          },
          {
            label: "CLI & Remote Access",
            icon: "terminal",
            items: ["Linux CLI", "SSH"]
          },
          {
            label: "Users & Permissions",
            icon: "shield",
            items: ["User & Group Management", "File Permissions"]
          },
          {
            label: "Windows Operations",
            icon: "server",
            items: ["Windows Administration", "Event Viewer"]
          }
        ]
      },
      {
        code: "TOOLS & TECHNOLOGIES",
        title: "Simulation, Scanning & Lab Environments",
        description:
          "Hands-on network emulation, packet inspection, virtualization, and command-line diagnostics.",
        groups: [
          {
            label: "Network Simulators",
            icon: "network",
            items: ["Cisco Packet Tracer", "GNS3"]
          },
          {
            label: "Analysis & Discovery",
            icon: "search",
            items: ["Wireshark", "Nmap"]
          },
          {
            label: "Virtualization",
            icon: "server",
            items: ["Virtual Machines"]
          },
          {
            label: "Command Shells",
            icon: "terminal",
            items: ["Command Prompt", "Linux Terminal"]
          }
        ]
      }
    ]
  },

  projects: [
    {
      id: "soc-telemetry-lab",
      title: "Enterprise SOC Detection & SIEM Lab",
      category: "SOC & SIEM",
      year: "2026",
      image: "./images/project-soc.jpg",
      description:
        "Centralized security monitoring lab ingesting Windows Sysmon, Linux auditd, and Suricata IDS telemetry with 15+ custom MITRE ATT&CK correlation rules.",
      tech: ["Wazuh / Splunk", "Sysmon", "Suricata", "Active Directory"],
      repoUrl: "https://github.com/yourusername/soc-detection-lab",
      liveUrl: "",
      details: {
        problem:
          "Out-of-the-box SIEM rules flood analysts with benign noise while missing correlated multi-step intrusions across host and network logs.",
        solution:
          "Configured tuned Sysmon schemas, SPAN/inline Suricata IDS inspection, and custom correlation pipelines validated against controlled attack simulations.",
        outcomes: [
          "Mapped 15+ high-fidelity detections across credential access and lateral movement",
          "Reduced simulated false-positive alert volume with ingestion-time filtering",
          "Created standardized Tier-1/Tier-2 escalation playbooks"
        ]
      }
    },
    {
      id: "segmented-network-topology",
      title: "Multi-VLAN & DMZ Network Topology",
      category: "Network Engineering",
      year: "2025",
      image: "./images/project-network.jpg",
      description:
        "Segmented enterprise routing architecture featuring core L3 switching, OSPF dynamic routing, DMZ firewall isolation, and dual-WAN IPsec VPN failover.",
      tech: ["OSPF", "VLANs & ACLs", "pfSense / Cisco", "IPsec VPN"],
      repoUrl: "https://github.com/yourusername/segmented-network-lab",
      liveUrl: "",
      details: {
        problem:
          "Flat internal networks expose critical management planes and internal servers to unrestricted lateral movement if a single endpoint is compromised.",
        solution:
          "Partitioned infrastructure into isolated VLANs (Corp, DMZ, Management, Telemetry, Guest) governed by stateful firewall policies and encrypted site-to-site tunnels.",
        outcomes: [
          "Enforced strict management-plane isolation and least-privilege egress ACLs",
          "Validated OSPF sub-second route convergence under simulated uplink loss",
          "Streamed NetFlow and syslog directly into central security visibility"
        ]
      }
    },
    {
      id: "pcap-malware-investigation",
      title: "PCAP Malware & C2 Traffic Analysis",
      category: "Threat Analysis",
      year: "2025",
      image: "./images/project-pcap.jpg",
      description:
        "Deep packet forensic workflow uncovering covert DNS tunneling, periodic HTTP C2 beacons, and staged payload deliveries from raw captures.",
      tech: ["Wireshark", "Zeek", "tcpdump", "CyberChef"],
      repoUrl: "https://github.com/yourusername/pcap-threat-investigations",
      liveUrl: "",
      details: {
        problem:
          "Obfuscated outbound flows triggered anomaly alerts without clarifying initial compromise vectors or exfiltrated artifact signatures.",
        solution:
          "Cross-referenced Zeek DNS/HTTP/conn logs with Wireshark TCP stream reconstruction and payload decoding to trace compromised hosts.",
        outcomes: [
          "Identified periodic beacon intervals and high-entropy DNS TXT queries",
          "Extracted verified SHA-256 hashes, C2 domains, and indicator timelines",
          "Authored Suricata signatures and egress firewall blocks to stop recurrence"
        ]
      }
    },
    {
      id: "automated-alert-triage",
      title: "Automated Firewall & IDS Alert Triage CLI",
      category: "Automation",
      year: "2024",
      image: "./images/project-automation.jpg",
      description:
        "Python CLI pipeline that parses Suricata EVE JSON and firewall drop logs, deduplicates noisy scanners, and enriches suspicious IPs with ASN context.",
      tech: ["Python", "Suricata JSON", "REST APIs", "Linux"],
      repoUrl: "https://github.com/yourusername/soc-alert-enricher",
      liveUrl: "",
      details: {
        problem:
          "Manual IP reputation checks across multiple browser tabs slowed Tier-1 analyst triage during automated Internet scanning spikes.",
        solution:
          "Built a cached, rate-limit-aware Python triage CLI generating crisp Markdown & CSV escalation summaries for incident tickets.",
        outcomes: [
          "Grouped noisy external scanners by ASN, targeted port, and signature severity",
          "Eliminated redundant external lookups through local TTL caching",
          "Accelerated firewall blocklist review and incident documentation"
        ]
      }
    }
  ],

  businesses: [
    {
      id: "netsec-advisory",
      monogram: "CN",
      name: "CZ NetSec Advisory",
      tagline: "Network Architecture & Firewall Hardening",
      description:
        "Independent consulting brand helping growing teams design clean VLAN segmentation, secure remote VPN access, and resilient multi-WAN office networks.",
      services: [
        "VLAN & Firewall Policy Audits",
        "Site-to-Site & Remote VPN Setup",
        "Router / Switch Hardening & Failover"
      ],
      websiteUrl: "https://example.com"
    },
    {
      id: "soc-telemetry-studio",
      monogram: "PS",
      name: "PulseSOC Telemetry",
      tagline: "SIEM Visibility & Detection Engineering",
      description:
        "Lightweight SOC setup and detection engineering practice focused on centralizing firewall, server, and endpoint logs with practical response runbooks.",
      services: [
        "Wazuh / Splunk Deployment & Tuning",
        "MITRE ATT&CK Alert Playbooks",
        "Packet & Incident Investigation Support"
      ],
      websiteUrl: "https://example.com"
    }
  ],

  contact: {
    email: "chhoeurnzornghong@gmail.com",
    formEndpoint: "https://formsubmit.co/ajax/chhoeurnzornghong@gmail.com",
    linkedin: "https://linkedin.com/in/yourusername",
    github: "https://github.com/yourusername",
    locationLabel: "Phnom Penh, Cambodia · Open to Remote"
  },

  footer: {
    copyrightName: "CHHOEURN ZORNGHONG"
  }
};
