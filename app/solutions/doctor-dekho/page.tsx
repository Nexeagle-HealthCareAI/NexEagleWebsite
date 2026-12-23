import type { Metadata } from "next";
import { SCREENS } from "@/components/site/RealScreen";
import { DOCTORDEKHO_URL } from "@/lib/site";
import { BarChart3, BellRing, BookOpenCheck, Building2, CalendarCheck, ClipboardList, MapPin, MessageSquare, User } from "lucide-react";
import ProductPage, { type ProductConfig } from "@/components/site/ProductPage";
import { STEPS, type Step } from "@/lib/journeySteps";
import { BookingDemo } from "@/components/site/ProductDemos";
import { pageMetadata } from "@/lib/cmsPageText";

// Doctor Dekho is the patient app (a separate deployment at DOCTORDEKHO_URL). This page explains it
// to clinics and hospitals; patients are sent to the app itself from the menu.
const TITLE = "Online Doctor Appointment Booking for Clinics | Doctor Dekho";
const DESCRIPTION =
  "Doctor Dekho lets patients describe their symptoms, find your clinic, see your fees and open slots, and book. Confirmation and directions go out on WhatsApp.";

const baseMetadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["doctor appointment booking software", "online appointment booking for clinics", "clinic appointment app India", "patient booking WhatsApp", "doctor listing", "Doctor Dekho"],
  alternates: { canonical: "/solutions/doctor-dekho" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/solutions/doctor-dekho", images: [{ url: "/og/home.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og/home.png"] },
};

// The title and description applied for this address in the CMS (Manage Website → Page text) replace the ones above.
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/solutions/doctor-dekho", baseMetadata);
}

const BOOKING: Step = {
  agent: "Vita for patients",
  avatar: "/assets/vita/avatar-think.webp",
  title: "A patient describes how they feel and books your clinic",
  body: "The patient writes their symptoms in their own words. Vita suggests the specialty, shows nearby doctors with fees and open slots, and books the one they pick.",
  inn: { title: "Comes in", items: ["Symptoms in the patient's words", "Their location", "When they can come"] },
  vita: { title: "Vita does", items: ["Suggests the right specialty", "Shows doctors with fees and slots", "Books and confirms on WhatsApp"] },
  out: { title: "Your clinic gets", items: ["A booked slot", "Patient's name and phone", "Directions sent to the patient"] },
};

const c: ProductConfig = {
  slug: "doctor-dekho",
  name: "Doctor Dekho",
  category: "Patient booking for clinics and hospitals",
  dot: "bg-[#e8774f]",
  pose: { src: "/assets/vita/vita-happy.webp", w: 1006, h: 760, alt: "Vita with wings open" },
  h1: "Patients find your clinic, book a slot and arrive on time",
  sub: "On Doctor Dekho, patients describe how they feel and Vita suggests the right specialty. They see your fees and open slots, book in a few taps, and get the confirmation and directions on WhatsApp.",
  points: ["Booking from symptoms", "WhatsApp confirmation", "Bookings arrive in 1HMS"],
  price: { label: "Free", per: "to appear", gst: false, note: "No doctor or clinic pays to appear on Doctor Dekho.", includes: ["Your clinic page with doctors, specialties, timings and fees, set up by the team", "A WhatsApp confirmation, a reminder and directions for every patient who books"] },
  agentTitle: "Vita for patients",
  screen: SCREENS.doctorDekho,
  demo: <BookingDemo />,
  app: DOCTORDEKHO_URL,
  modulesTitle: "From a patient's symptoms to a booked slot",
  modulesIntro: "Patients don't need to know which specialist they need. They say what's wrong, and Doctor Dekho does the rest.",
  modules: [
    { Icon: MessageSquare, title: "Search by symptom", body: "Patients describe how they feel in their own words, and Vita suggests the specialty that fits." },
    { Icon: User, title: "Your clinic's page", body: "Your doctors, specialties, timings and fees on one page patients can find and share." },
    { Icon: CalendarCheck, title: "Open slots and booking", body: "Patients see the slots you have free and book the one that suits them." },
    { Icon: BellRing, title: "WhatsApp confirmation and reminders", body: "The booking is confirmed on WhatsApp, with a reminder before the visit." },
    { Icon: MapPin, title: "Directions to your door", body: "Patients get directions to the clinic, so fewer calls asking how to reach you." },
    { Icon: ClipboardList, title: "Check-in from the booking", body: "With 1HMS, the booking arrives in your OPD list and reception checks the patient in with a click." },
    { Icon: BarChart3, title: "See how patients find you", body: "See how often your page was searched for or opened, and what patients searched. No names or phone numbers are attached." },
    { Icon: Building2, title: "Hospitals, labs and scan centres too", body: "Hospitals, labs and diagnostic centres can be listed as well, so patients can book a test or a scan." },
    { Icon: BookOpenCheck, title: "Health articles that lead to you", body: "Articles on common conditions, written with sources and approved before they go live. Each one links to doctors on Doctor Dekho, so a reader can book." },
  ],
  stepsTitle: "How a booking reaches your OPD",
  stepsIntro: "The patient books once, and the details follow them to your reception desk.",
  steps: [BOOKING, STEPS[0]],
  worksWith: [
    { name: "1HMS", href: "/solutions/1hms", line: "Bookings arrive in your OPD list and queue" },
    { name: "1Lab", href: "/solutions/1lab", line: "Patients find your lab and book a test" },
    { name: "1Rad", href: "/solutions/1rad", line: "Patients find your centre and book a scan" },
    { name: "1Pharma", href: "/solutions/1pharma", line: "Medicines from the visit ready at the counter" },
  ],
  faq: [
    { q: "Does a doctor pay to appear on Doctor Dekho?", a: "No. No doctor or clinic pays to appear on Doctor Dekho, so a place in the list cannot be bought." },
    { q: "How does my clinic get on Doctor Dekho?", a: "Contact us and we will set up your clinic's page with your doctors, specialties, timings and fees." },
    { q: "Does Vita diagnose the patient?", a: "No. Vita suggests which specialty fits the symptoms and helps the patient book. Diagnosis and treatment are always the doctor's." },
    { q: "What does the patient get after booking?", a: "A confirmation on WhatsApp, a reminder before the visit and directions to your clinic." },
    { q: "Do I need 1HMS to use Doctor Dekho?", a: "No. Doctor Dekho is linked to 1HMS, so with 1HMS bookings arrive straight in your OPD list and patients are checked in from the booking. Without 1HMS, your clinic can still be listed on Doctor Dekho so patients can find you." },
    { q: "Can I see how patients find my clinic?", a: "Yes. You can see how often your page was searched for or opened, and the search text, with no names or phone numbers attached." },
    { q: "I'm a patient. Where do I book?", a: "Open Doctor Dekho, describe how you feel and book a doctor near you. For an emergency, call 112 or go to the nearest hospital." },
  ],
  schema: {
    name: "Doctor Dekho by NexEagle",
    category: "Doctor appointment booking",
    description: DESCRIPTION,
  },
  analyticsTitle: "Doctor Dekho for Clinics | NexEagle",
};

export default function Page() {
  return <ProductPage c={c} />;
}
