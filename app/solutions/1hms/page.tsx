import type { Metadata } from "next";
import { SCREENS } from "@/components/site/RealScreen";
import { HMS_APP_URL } from "@/lib/site";
import { BarChart3, BedDouble, CalendarClock, FileSignature, FlaskConical, Languages, Mic, Pill, Receipt, ShieldCheck, Stethoscope, BellRing } from "lucide-react";
import { EXPORT_ANSWER, PRICE_INCLUDES, PRICES } from "@/lib/pricing";
import ProductPage, { type ProductConfig } from "@/components/site/ProductPage";
import { STEPS } from "@/lib/journeySteps";
import { ScribeDemo } from "@/components/site/ProductDemos";
import { pageMetadata } from "@/lib/cmsPageText";

const TITLE = "Hospital Management Software & EMR | 1HMS by NexEagle";
const DESCRIPTION =
  "1HMS is hospital software and EMR for Indian hospitals and clinics: OPD, IPD, e-prescriptions, AI scribe, pharmacy and billing. English and Hindi.";

const baseMetadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["hospital management software", "hospital management system India", "HMS for small hospitals", "HMIS", "EMR software India", "OPD management software", "IPD management", "hospital billing software", "AI voice scribe", "e-prescription software", "nursing home software", "hospital software Bihar"],
  alternates: { canonical: "/solutions/1hms" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/solutions/1hms", images: [{ url: "/og/home.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og/home.png"] },
};

// The title and description applied for this address in the CMS (Manage Website → Page text) replace the ones above.
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/solutions/1hms", baseMetadata);
}

const c: ProductConfig = {
  slug: "1hms",
  name: "1HMS",
  category: "For hospitals, nursing homes and clinics",
  dot: "bg-[#0B6FCC]",
  pose: { src: "/assets/vita/vita-coffee.webp", w: 538, h: 640, alt: "1HMS Vita with a cup of coffee" },
  h1: "Hospital management software and EMR for Indian hospitals",
  sub: "OPD, IPD, prescriptions, lab and radiology orders, pharmacy and billing on one patient record. 1HMS Vita handles the typing, so your doctors and staff spend their time on patients.",
  points: ["Set up and taught on site", "English and Hindi", "Data hosted in India"],
  price: { label: PRICES.hms.label, per: PRICES.hms.per, note: PRICES.hms.note, amount: PRICES.hms.amount, includes: PRICE_INCLUDES },
  agentTitle: "1HMS Vita",
  screen: SCREENS.consult,
  tour: {
    img: "/assets/screens/1hms-opd-full.webp", w: 1288, h: 948,
    alt: "1HMS appointment dashboard with five demo patients",
    caption: "Real 1HMS screen on the demo server. Patient names are demo data.",
    spots: [
      { x: 41.8, y: 14.1, label: "Book an appointment", who: "Reception", title: "Book in one click, or let the patient book online", body: "Walk-ins are booked from this button. Patients who book on Doctor Dekho appear here already registered, so reception only confirms." },
      { x: 35.7, y: 31.6, label: "See online bookings", who: "Reception", title: "Online bookings counted live", body: "The four cards show today's total, online bookings, patients waiting for vitals and consultations done, for every doctor or one." },
      { x: 32.6, y: 53.9, label: "Filter by status", who: "Front desk and nurses", title: "Every patient's status at a glance", body: "Vitals required, ready, under consult, lab required, completed. Nurses open Vitals required and work down the list." },
      { x: 41.8, y: 71.1, label: "Token and queue", who: "Reception", title: "Tokens in order, printed on the spot", body: "Each patient gets a token number for their doctor, printed from the same row, so the queue outside matches the screen." },
      { x: 82.1, y: 71.1, label: "Bill from the row", who: "Billing", title: "The bill already knows the fee", body: "The consultation fee is on the row. Tests, medicines and scans ordered later join the same bill, so nothing is missed at discharge." },
      { x: 71.2, y: 3.8, label: "Ask Vita", who: "Anyone on the team", title: "Ask Vita to do it for you", body: "Type what you need, such as booking a patient or finding a bill, and Vita does it in 1HMS. Staff check what it did." },
    ],
  },
  demo: <ScribeDemo />,
  modulesTitle: "Everything a hospital day needs, in one place",
  modulesIntro: "Start with OPD and billing, and switch on IPD, lab, radiology and pharmacy when you are ready. Every module shares the same patient record.",
  modules: [
    { Icon: CalendarClock, title: "OPD and appointments", body: "Online and walk-in bookings, OPD tokens and a live queue screen for your waiting area." },
    { Icon: Mic, title: "AI voice scribe", body: "1HMS Vita listens to the consultation and drafts notes and the prescription for the doctor to sign." },
    { Icon: FileSignature, title: "EMR and e-prescriptions", body: "Clear digital prescriptions the patient receives by SMS or WhatsApp, with every visit in one history." },
    { Icon: BedDouble, title: "IPD and wards", body: "Admissions, beds, ward care and discharge summaries, on the same record as the OPD visit." },
    { Icon: Receipt, title: "Billing and insurance", body: "One bill per patient that collects every service automatically, including insurance and TPA billing." },
    { Icon: FlaskConical, title: "Lab and radiology orders", body: "Orders go straight to 1Lab and 1Rad, and results come back into the patient record." },
    { Icon: Pill, title: "Pharmacy", body: "Prescriptions reach 1Pharma before the patient does, and sales land on the right bill." },
    { Icon: BellRing, title: "Follow-up reminders", body: "Automatic reminders for follow-ups, tests and reviews, so fewer patients miss their next visit." },
    { Icon: BarChart3, title: "Reports", body: "Daily OPD count, doctor-wise patients, collections and trends, without building spreadsheets." },
    { Icon: ShieldCheck, title: "A login for every role", body: "Reception, doctors, nurses, billing and admin each see only what they need, with a full audit trail." },
    { Icon: Languages, title: "English and Hindi", body: "Staff can work in the language they are comfortable with. Training is given in either." },
    { Icon: Stethoscope, title: "NABH documentation support", body: "Records, checklists and audit trails that help you prepare for NABH accreditation." },
  ],
  stepsTitle: "How a patient moves through 1HMS",
  stepsIntro: "At each counter, 1HMS Vita takes what comes in and hands your team something ready to use.",
  steps: [STEPS[0], STEPS[1], STEPS[4]],
  worksWith: [
    { name: "1Rad", href: "/solutions/1rad", line: "Cloud PACS with AI-drafted radiology reports" },
    { name: "1Lab", href: "/solutions/1lab", line: "Samples tracked from collection to approved result" },
    { name: "1Pharma", href: "/solutions/1pharma", line: "Prescriptions, stock and expiry in one counter" },
    { name: "Doctor Dekho", href: "/solutions/doctor-dekho", line: "Patients find you, book and arrive with their details" },
  ],
  faq: [
    { q: "What is 1HMS?", a: "1HMS is NexEagle's hospital management software and EMR for hospitals, nursing homes and clinics in India. OPD, IPD, prescriptions, lab and radiology orders, pharmacy and billing run on one patient record, and 1HMS Vita drafts the notes and prescriptions for the doctor to sign." },
    { q: "How much does 1HMS cost?", a: `1HMS costs ${PRICES.hms.label} ${PRICES.hms.per}, plus GST, for hospitals and nursing homes of up to 100 beds. On-site setup, data move and training are included. Larger hospitals get an enterprise quote.` },
    { q: "Is 1HMS suitable for small hospitals and nursing homes?", a: "Yes. 1HMS is built for small and mid-sized hospitals, nursing homes and clinics in India. You can start with OPD and billing and add IPD, lab, radiology and pharmacy as you grow." },
    { q: "Does the AI write prescriptions without the doctor?", a: "No. 1HMS Vita drafts notes and the prescription from the consultation, but the doctor always reviews, edits and signs before anything reaches the patient." },
    { q: "Can my staff use 1HMS in Hindi?", a: "Yes. 1HMS works in English and Hindi, and we train your staff in either language." },
    { q: "How do patients get their prescription?", a: "Once the doctor signs, the prescription can be printed, downloaded or sent to the patient by SMS or WhatsApp." },
    { q: "Do you help us set it up?", a: "Yes. Our team visits your hospital, configures doctors, services and rates, brings in your existing data, trains every role on site and supports you after go-live." },
    { q: "Does 1HMS help with NABH?", a: "1HMS keeps the records, checklists and audit trails that NABH assessors look for, which makes preparing for accreditation easier. Accreditation itself is granted to the hospital by NABH." },
    { q: "Where is our data stored?", a: "Clinical and billing data is hosted in India, handled in line with the DPDP Act 2023, and protected with role-based access, encryption and an audit trail." },
    { q: "Can we take our data with us if we leave?", a: EXPORT_ANSWER },
  ],
  schema: {
    name: "NexEagle 1HMS",
    category: "Hospital management system (HMS), EMR",
    description: DESCRIPTION,
  },
  analyticsTitle: "1HMS - Hospital Management System | NexEagle",
  app: HMS_APP_URL,
};

export default function Page() {
  return <ProductPage c={c} />;
}
