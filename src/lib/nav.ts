import { DOCTORDEKHO_URL } from "@/lib/site";

// The site menu, grouped by what visitors look for (redesign A, Dec 2026).
// External links (Doctor Dekho) open in the same tab, like the rest of the menu.
export type NavLink = { name: string; href: string; line?: string; dot?: string; external?: boolean };
export type NavPreview = { tag: string; title: string; href: string; img: string; alt: string };
export type NavGroup = { name: string; href?: string; links?: NavLink[]; preview?: NavPreview };

export const NAV: NavGroup[] = [
  {
    name: "Products",
    links: [
      { name: "Vita AI agents", line: "The AI agent across every product", href: "/ai", dot: "bg-[#0e2343]" },
      { name: "1HMS", line: "Hospital management and EMR", href: "/solutions/1hms", dot: "bg-[#1ea99b]" },
      { name: "1Rad", line: "Cloud PACS and AI reporting", href: "/solutions/1rad", dot: "bg-[#2F5D8A]" },
      { name: "Doctor Dekho", line: "Patients find and book your clinic", href: "/solutions/doctor-dekho", dot: "bg-[#e8774f]" },
      { name: "1Lab", line: "Lab information system", href: "/solutions/1lab", dot: "bg-[#0E7A70]" },
      { name: "1Pharma", line: "Pharmacy and inventory", href: "/solutions/1pharma", dot: "bg-[#0E7A70]" },
      { name: "NexMarket", line: "Hospital marketing and leads", href: "/solutions/nexmarket", dot: "bg-[#B5552B]" },
      { name: "All products", line: "See how they fit together", href: "/products" },
    ],
    preview: { tag: "Take the tour", title: "Click through the real 1HMS screens, with demo patients", href: "/solutions/1hms#tour", img: "/assets/screens/1hms-opd-queue.webp", alt: "1HMS OPD queue with demo patients" },
  },
  {
    name: "Who it's for",
    links: [
      { name: "Hospitals", line: "1HMS with Vita, one record for every counter", href: "/for/hospitals" },
      { name: "Doctors and clinics", line: "Your clinic on Doctor Dekho, bookings in 1HMS", href: "/for/doctors" },
      { name: "Diagnostic centres", line: "1Rad cloud PACS and AI report drafts", href: "/for/diagnostic-centres" },
      { name: "Labs and pharmacies", line: "1Lab and 1Pharma on the same record", href: "/for/labs-pharmacies" },
      { name: "Hospital marketing teams", line: "NexMarket: every enquiry until the patient arrives", href: "/solutions/nexmarket" },
      { name: "Patients", line: "Find and book a doctor on Doctor Dekho", href: DOCTORDEKHO_URL, external: true },
    ],
    preview: { tag: "Live in Bihar", title: "Four hospitals and a diagnostic centre in Kishanganj and Purnea", href: "/customers", img: "/assets/screens/1rad-dashboard.webp", alt: "1Rad dashboard" },
  },
  { name: "Customers", href: "/customers" },
  {
    name: "Resources",
    links: [
      { name: "Guides", line: "Short reads for hospital owners", href: "/guides" },
      { name: "How going live works", line: "From first visit to go-live", href: "/how-it-works" },
      { name: "FAQs", line: "Questions hospitals ask us", href: "/faqs" },
      { name: "Security and trust", line: "How patient data is protected", href: "/security" },
    ],
    preview: { tag: "Real screens", title: "See the 1Rad viewer with a sample X-ray, drafted by Vita", href: "/solutions/1rad", img: "/assets/screens/1rad-viewer.webp", alt: "1Rad viewer with a sample chest X-ray" },
  },
  {
    name: "Company",
    links: [
      { name: "Team", line: "Doctors and engineers, together", href: "/team" },
      { name: "Why NexEagle", line: "What we believe and why", href: "/why-nexeagle" },
      { name: "Engineering services", line: "Custom software for healthcare", href: "/services" },
      { name: "Careers", line: "Work with us", href: "/careers" },
      { name: "Contact", line: "Book a demo or ask a question", href: "/contact" },
    ],
    preview: { tag: "Book a demo", title: "A 30-minute demo set up around your own hospital", href: "/contact", img: "/assets/screens/1hms-consultation.webp", alt: "1HMS consultation screen" },
  },
];

// WhatsApp links go through /whatsapp, which sends the visitor on to the number published in the CMS.
export const WHATSAPP_URL = (msg: string) => `/whatsapp?text=${encodeURIComponent(msg)}`;
export const WHATSAPP_DEFAULT = WHATSAPP_URL("Hi NexEagle, I have a question about your hospital software.");
