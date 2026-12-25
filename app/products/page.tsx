import type { Metadata } from "next";
import { shareMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import PageHero, { btnPrimary, btnSecondary } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Motion";
import AgentsSection from "@/components/home-v2/AgentsSection";
import { ClosingA as ClosingCTA } from "@/components/home-a/HomeA";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import { HMS_APP_URL, RAD_APP_URL } from "@/lib/site";
import { pageMetadata } from "@/lib/cmsPageText";

const baseMetadata: Metadata = {
  title: { absolute: "Products: 1HMS, 1Rad, 1Lab, 1Pharma, Doctor Dekho and NexMarket | NexEagle" },
  description: "Healthcare software for India: 1HMS hospital software, 1Rad cloud PACS, 1Lab, 1Pharma, Doctor Dekho patient booking and NexMarket hospital marketing.",
  alternates: { canonical: "/products" },
  ...shareMeta("/products", "Products: 1HMS, 1Rad, 1Lab, 1Pharma, Doctor Dekho and NexMarket | NexEagle", "Healthcare software for India: 1HMS hospital software, 1Rad cloud PACS, 1Lab, 1Pharma, Doctor Dekho patient booking and NexMarket hospital marketing."),
};

// The title and description applied for this address in the CMS (Manage Website → Page text) replace the ones above.
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/products", baseMetadata);
}

const PRODUCTS = [
  { name: "1HMS", cat: "Hospital management software & EMR", line: "OPD, IPD, e-prescriptions, AI scribe, orders and billing on one record.", href: "/solutions/1hms", dot: "bg-[#0E7A70]", for: "Hospitals, nursing homes, clinics", app: HMS_APP_URL },
  { name: "1Rad", cat: "Cloud PACS & AI radiology reporting", line: "Browser DICOM viewer, AI vision analysis and drafted reports your radiologist signs.", href: "/solutions/1rad", dot: "bg-[#2F5D8A]", for: "Diagnostic centres, hospital radiology", app: RAD_APP_URL },
  { name: "1Lab", cat: "Laboratory information system", line: "Barcoded samples, analyser results, abnormal flags and pathologist approval.", href: "/solutions/1lab", dot: "bg-[#0E7A70]", for: "Pathology labs, hospital labs" },
  { name: "1Pharma", cat: "Pharmacy & inventory", line: "Prescriptions from the doctor, barcode dispensing, expiry alerts and billing.", href: "/solutions/1pharma", dot: "bg-[#0E7A70]", for: "Hospital pharmacies, medical stores" },
  { name: "NexMarket", cat: "Hospital marketing CRM", line: "Every enquiry from WhatsApp, Google, Facebook, Instagram and field agents, followed until the patient arrives.", href: "/solutions/nexmarket", dot: "bg-[#B5552B]", for: "Hospitals, clinics, diagnostic centres" },
];

export default function Page() {
  return (
    <main>
      <AnalyticsTracker title="NexEagle Products - Healthcare Ecosystem" />
      <PageHero
        crumb="Products"
        eyebrow="Products"
        title="From the booking to the bill, one patient record, run by Vita"
        intro="Start with the product that solves your biggest problem today. Each one works on its own, and they share the same patient record when you add the next."
        actions={<><Link href="/contact" className={btnPrimary}>Book a demo</Link><Link href="/ai" className={btnSecondary}>Meet Vita</Link></>}
        pose={{ src: "/assets/vita/vita-happy.webp", w: 1006, h: 760, alt: "Vita with wings open" }}
      />
      <section className="pb-20 pt-4 sm:pb-24" aria-label="Products">
        <div className="mx-auto grid max-w-[1280px] gap-5 px-5 sm:grid-cols-2 sm:px-8 lg:px-10">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.name} delay={(i % 2) * 0.08}>
              <article data-spot className="group relative flex h-full flex-col border-t border-[#12203A] pt-6 transition-[border-color,box-shadow,transform] hover:-translate-y-0.5 hover:border-[#0E7A70]/60 sm:p-9">
                <span className="flex items-center gap-2 text-sm font-medium text-[#5A6578]"><span className={`h-2.5 w-2.5 rounded-full ${p.dot}`} />{p.cat}</span>
                <h2 className="mt-4 font-display text-4xl font-medium tracking-[-0.015em] text-[#12203A]">
                  <Link href={p.href} className="after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none">{p.name}</Link>
                </h2>
                <span className="mt-3 text-lg leading-relaxed text-[#3D4A5F]">{p.line}</span>
                <span className="mt-6 text-sm text-[#5A6578]">For: {p.for}</span>
                <span className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
                  <span className="inline-flex items-center gap-1 font-semibold text-[#0E7A70]">Explore {p.name}<ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                  {"app" in p && p.app && (
                    <a href={p.app} target="_blank" rel="noopener noreferrer" className="relative z-10 inline-flex items-center gap-1 rounded-[4px] border border-[#D9D4CA] px-3.5 py-1.5 text-sm font-semibold text-[#12203A] transition-colors hover:border-[#0E7A70] hover:text-[#0E7A70]">
                      Open {p.name}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </span>
              </article>
            </Reveal>
          ))}
          <Reveal className="sm:col-span-2">
            <Link href="/solutions/doctor-dekho" className="group flex flex-col items-start gap-6 rounded-lg bg-transparent p-7 text-white sm:flex-row sm:items-center sm:p-9">
              <Image src="/assets/vita/avatar-present.webp" alt="" width={72} height={72} className="h-16 w-16 rounded-full ring-2 ring-white/40" />
              <span className="flex-1">
                <span className="block text-sm text-white/70">Patient booking for clinics and hospitals</span>
                <span className="block font-display text-2xl font-medium text-white">Doctor Dekho, with Vita for patients</span>
                <span className="mt-1 block text-white/80">Patients describe their symptoms, find the right doctor nearby, book and get directions to your door.</span>
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-white">Explore Doctor Dekho<ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
            </Link>
          </Reveal>
        </div>
      </section>
      <AgentsSection />
      <ClosingCTA />
    </main>
  );
}
