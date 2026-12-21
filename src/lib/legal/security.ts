import type { LegalSection } from "./types";

export const CERTS = [
    {
      name: "DPDP Act 2023",
      description: "Personal and health data handled in line with India's Digital Personal Data Protection Act, 2023 — consent, purpose limitation and data-principal rights.",
      status: "Aligned"
    },
    {
      name: "ABDM integration",
      description: "Built to interoperate with the Ayushman Bharat Digital Mission ecosystem (ABHA IDs, health-record linking).",
      status: "Roadmap"
    },
    {
      name: "NABH Documentation",
      description: "Workflows, audit trails and records that help hospitals meet NABH accreditation documentation requirements.",
      status: "Supported"
    },
    {
      name: "ISO 27001",
      description: "Security practices are modelled on ISO 27001 controls. Formal certification is planned.",
      status: "Roadmap"
    }
  ];

// Plain-language rewrite (Dec 2026). Only claims that match the privacy policy and the rest of the
// site are kept; add a specific control back here once it is confirmed in production.
export const SECURITY: LegalSection[] = [
    {
      id: "access",
      title: "Who can see patient data",
      description: "Every person gets their own login, and every action is recorded.",
      content: [
        {
          subtitle: "A login for every role",
          text: "Reception, doctors, nurses, lab, radiology, pharmacy and accounts each have their own login and see only the screens and records their role needs."
        },
        {
          subtitle: "An audit trail",
          text: "The system records who opened or changed a record, and when, so the hospital can always answer that question."
        },
        {
          subtitle: "Access by the NexEagle team",
          text: "Access to the production systems is limited to the people who run them and needs multi-factor authentication."
        }
      ]
    },
    {
      id: "encryption",
      title: "How data is stored and sent",
      description: "Encrypted on the server and on the way to it.",
      content: [
        {
          subtitle: "Encryption",
          text: "Data is encrypted at rest with AES-256 and in transit with TLS 1.3."
        },
        {
          subtitle: "Separated systems",
          text: "The applications run in their own private cloud network, kept apart from other systems."
        }
      ]
    },
    {
      id: "data-residency",
      title: "Where data lives and how long it is kept",
      description: "Hosted in India, kept as the law requires.",
      content: [
        {
          subtitle: "Hosted in India",
          text: "Clinical and billing data is hosted on servers in India."
        },
        {
          subtitle: "Retention",
          text: "Patient records are kept for as long as Indian medical records rules require. The hospital owns its records and can ask for a copy at any time."
        }
      ]
    },
    {
      id: "incident-response",
      title: "If something goes wrong",
      description: "Watched continuously, and you are told within 72 hours if your data is affected.",
      content: [
        {
          subtitle: "Monitoring",
          text: "System logs and service health are watched continuously, and alerts go to the engineering team straight away."
        },
        {
          subtitle: "Telling you",
          text: "If a personal data breach is confirmed, the affected hospital and the regulator are told within 72 hours, and the hospital is supported in meeting its own reporting duties under the DPDP Act."
        }
      ]
    },
    {
      id: "security-practices",
      title: "Keeping it secure over time",
      description: "Checked regularly as the products change.",
      content: [
        {
          subtitle: "Regular checks",
          text: "The applications and their APIs are tested for vulnerabilities regularly, and security practices are modelled on ISO 27001 controls. Detailed security documentation is shared with hospitals on request."
        }
      ]
    }
  ];
