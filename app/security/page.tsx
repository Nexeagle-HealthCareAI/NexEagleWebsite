import type { Metadata } from "next";
import Link from "next/link";
import { Bot, ChevronRight, Download, FileText, KeyRound, MapPin, Scale, ShieldCheck, UserCheck } from "lucide-react";
import PageHero, { btnPrimary, btnSecondary } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Motion";
import LegalPage from "@/components/site/LegalPage";
import LegalCards from "@/components/site/LegalCards";
import { ClosingA as ClosingCTA } from "@/components/home-a/HomeA";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import { CERTS, SECURITY } from "@/lib/legal/security";
import { SITE_URL } from "@/lib/site";
import { pageMetadata } from "@/lib/cmsPageText";

// The old /trust page was folded into this one (redesign A, Dec 2026); /trust redirects here.
const TITLE = "Security and Trust: Patient Data, DPDP, ABDM | NexEagle";
const DESCRIPTION =
  "How NexEagle protects hospital and patient data: hosted in India, role-based access, audit trails, encryption, clinician sign-off on AI, and the DPDP Act 2023.";

const baseMetadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/security" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/security", images: [{ url: "/og/home.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og/home.png"] },
};

// The title and description applied for this address in the CMS (Manage Website → Page text) replace the ones above.
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/security", baseMetadata);
}

const PILLARS = [
  { Icon: MapPin, title: "Your data stays in India", body: "Clinical and billing data is hosted on servers in India." },
  { Icon: KeyRound, title: "Each role sees only its work", body: "Reception, doctors, nurses, lab, pharmacy and accounts each have their own login and permissions." },
  { Icon: UserCheck, title: "Every action is recorded", body: "An audit trail shows who viewed or changed a record, and when." },
  { Icon: Bot, title: "AI drafts, people decide", body: "Vita drafts notes, prescriptions and reports. A doctor, radiologist or pathologist reviews and signs every one." },
  { Icon: Scale, title: "In line with the DPDP Act", body: "Personal and health data is handled in line with India's Digital Personal Data Protection Act, 2023." },
  { Icon: ShieldCheck, title: "Your data is yours", body: "Hospitals can export all of their data whenever they ask, including if they leave NexEagle. Patients can ask to access or correct theirs." },
];

const DOCS = [
  { title: "Privacy policy", body: "What we collect, why, how long we keep it and your rights.", href: "/privacy" },
  { title: "Terms of service", body: "The terms for using NexEagle products and services.", href: "/terms" },
  { title: "Guides", body: "What ABDM, NABH and DHIS mean for your hospital, in plain words.", href: "/guides" },
];

const REQUEST_DOCS = "mailto:info@nexeagle.com?subject=Security%20documentation%20request";

export default function SecurityPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/security#page`,
    url: `${SITE_URL}/security`,
    name: "Security and trust at NexEagle",
    description: DESCRIPTION,
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <AnalyticsTracker title="NexEagle Security and Trust" />
      <PageHero
        crumb="Security and trust"
        eyebrow="Security and trust"
        title="Patient data is the most sensitive thing you'll give us"
        intro="Here's how we look after it: where it lives, who can see it, how AI is kept in check, how it's stored and what happens if something goes wrong."
        actions={<><a href={REQUEST_DOCS} className={btnPrimary}>Request security documents</a><a href="#details" className={btnSecondary}>Read the details</a></>}
        pose={{ src: "/assets/vita/vita-relax.webp", w: 725, h: 640, alt: "Vita relaxing" }}
      />

      <section className="py-16 sm:py-20" aria-label="How we protect data">
        <ul className="mx-auto grid max-w-[1280px] gap-4 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-3 lg:px-10">
          {PILLARS.map(({ Icon, title, body }, i) => (
            <Reveal as="li" key={title} delay={(i % 3) * 0.06} className="border-t border-[#12203A] pt-6">
              <span className="grid h-11 w-11 place-items-center rounded-md border border-[#D9D4CA] text-[#0E7A70]"><Icon className="h-5 w-5" /></span>
              <h2 className="mt-4 font-display text-lg font-medium text-[#12203A]">{title}</h2>
              <p className="mt-1.5 leading-relaxed text-[#3D4A5F]">{body}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <div id="details" className="scroll-mt-20 border-t border-[#D9D4CA] bg-white pt-16">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <h2 className="font-display text-[2rem] font-medium tracking-[-0.015em] text-[#12203A] sm:text-[2.6rem]">The details</h2>
          <p className="mt-3 max-w-2xl text-[#3D4A5F]">
            How systems and data are protected in practice. We name a certificate only once it has been issued.
          </p>
        </div>
        <LegalPage
          sections={SECURITY}
          before={<LegalCards title="Standards we work to" items={CERTS.map((c) => ({ title: c.name, description: c.description, tag: c.status }))} />}
          contact={{ title: "Found a security issue?", body: "Tell us privately and our team will look into it straight away.", email: "info@nexeagle.com" }}
        />
      </div>

      <section className="bg-[#F5F3EE] py-20 sm:py-24" aria-labelledby="docs-title">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <h2 id="docs-title" className="font-display text-[2rem] font-medium tracking-[-0.015em] text-[#12203A] sm:text-[2.6rem]">Policies and documents</h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {DOCS.map((d) => (
              <li key={d.href}>
                <Link href={d.href} data-spot className="group flex h-full flex-col border-t border-[#12203A] pt-6 transition-colors hover:border-[#0E7A70]">
                  <FileText className="h-5 w-5 text-[#0E7A70]" />
                  <span className="mt-4 font-display text-xl font-medium text-[#12203A]">{d.title}</span>
                  <span className="mt-1 text-[#3D4A5F]">{d.body}</span>
                  <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-[#0E7A70]">Read<ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-4 border-t border-[#12203A] pt-6 sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <div>
              <p className="font-display text-xl font-medium text-[#12203A]">For your IT team</p>
              <p className="mt-1 max-w-xl text-[#3D4A5F]">We share detailed security documentation with hospitals evaluating NexEagle. Write to us and we will send it.</p>
            </div>
            <a href={REQUEST_DOCS} className={`${btnPrimary} gap-2`}>
              <Download className="h-4 w-4" />
              <span className="text-white">Request documents</span>
            </a>
          </div>
        </div>
      </section>
      <ClosingCTA />
    </main>
  );
}
