import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/site/PageHero";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import HomeFAQ from "@/components/home-v2/HomeFAQ";
import { pageMetadata } from "@/lib/cmsPageText";
import { shareMeta } from "@/lib/seo";
import { CMS_ORIGIN } from "@/lib/careers";
import { SITE_URL } from "@/lib/site";
import DriveClient from "./drive-client";

// The 1,000-doctor drive. Links posted on LinkedIn, Instagram, YouTube and the rest come here with
// utm_campaign=1000-doctors and the link's code in utm_content (made in CMS → Marketing → 1,000-doctor drive), and the
// form sends both, so the CMS counts the doctor as a join from that post. A visit with no tags still counts, without a
// platform. The WhatsApp button opens the marketing number with "JOIN <code>" typed, which the CMS counts the same way.

const TITLE = "Join the 1,000-doctor drive: Doctor Dekho free for life | NexEagle";
const DESCRIPTION =
  "For doctors and clinics in India: list your clinic on Doctor Dekho free for life, and run your OPD on 1HMS for up to ₹12,000 a year. Leave your details or write JOIN on WhatsApp.";

const baseMetadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/1000-doctors" },
  keywords: ["Doctor Dekho for doctors", "free clinic listing for doctors", "clinic software price India", "1HMS price", "OPD software for doctors"],
  ...shareMeta("/1000-doctors", TITLE, DESCRIPTION),
};

// The title and description applied for this address in the CMS (Manage Website → Page text) replace the ones above.
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/1000-doctors", baseMetadata);
}

// The marketing WhatsApp number, from the drive's settings in the CMS; read again every five minutes.
export const revalidate = 300;

async function waNumber(): Promise<string | null> {
  try {
    const r = await fetch(`${CMS_ORIGIN}/api/v1/marketing/drive/public`, { next: { revalidate: 300 }, signal: AbortSignal.timeout(5_000) });
    if (!r.ok) return null;
    const j = (await r.json()) as { data?: { waNumber?: string | null } };
    const n = (j.data?.waNumber ?? "").replace(/\D/g, "");
    return n.length >= 10 ? n : null;
  } catch {
    return null;
  }
}

const OFFER = [
  {
    name: "Doctor Dekho",
    price: "Free for life",
    lines: [
      "Your clinic's page with your OPD days, timings and fees",
      "Patients find you by their symptom, in Hindi or English",
      "Appointment requests come to you on WhatsApp",
    ],
    href: "/solutions/doctor-dekho",
  },
  {
    name: "1HMS",
    price: "Up to ₹12,000 a year",
    lines: [
      "OPD, appointments, tokens and billing in one place",
      "Vita drafts notes and prescriptions for you to check and sign",
      "Runs in the browser on the computer you already have",
    ],
    href: "/solutions/1hms",
  },
];

const STEPS = [
  { t: "Leave your details", d: "Fill in the form, or write JOIN to us on WhatsApp." },
  { t: "We call you", d: "A short call to understand your clinic and your OPD days." },
  { t: "Your Doctor Dekho page goes up", d: "We set up your page with you. It is free for life." },
  { t: "Try 1HMS when you are ready", d: "A demo around how you work today. Start only if it suits you." },
];

const FAQ = [
  { q: "Is Doctor Dekho really free?", a: "Yes. Doctors who join list their clinic on Doctor Dekho free for life." },
  { q: "What does 1HMS cost?", a: "Up to ₹12,000 a year. We tell you the exact price for your clinic on the call, before you start." },
  { q: "Do I have to take 1HMS to join?", a: "No. You can join Doctor Dekho on its own and look at 1HMS later." },
  { q: "Why 1,000 doctors?", a: "We are starting with the first 1,000 doctors so that each clinic gets set up properly, with a person from our team." },
  { q: "Who sees my phone number?", a: "Only the NexEagle team, to call you about joining. We do not share it." },
];

export default async function DrivePage() {
  const wa = await waNumber();
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": `${SITE_URL}/1000-doctors`, url: `${SITE_URL}/1000-doctors`, name: TITLE, description: DESCRIPTION },
      { "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <AnalyticsTracker title="NexEagle 1,000-doctor drive" />
      <PageHero
        crumb="1,000-doctor drive"
        eyebrow="For doctors and clinics"
        title="Join the first 1,000 doctors on NexEagle"
        intro="List your clinic on Doctor Dekho free for life. Run your OPD on 1HMS for up to ₹12,000 a year. Leave your details and we will call you."
        pose={{ src: "/assets/vita/vita-present.webp", w: 753, h: 760, alt: "Vita waving hello" }}
      />

      <section className="py-16 sm:py-20" aria-labelledby="offer-title">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <p className="font-mono text-[0.8rem] uppercase tracking-[0.04em] text-[#0E7A70]">01 · What you get</p>
          <h2 id="offer-title" className="mt-3 font-display text-[2.1rem] font-medium leading-[1.08] text-[#12203A] sm:text-[2.75rem]">Doctor Dekho and 1HMS</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {OFFER.map((o) => (
              <div key={o.name} className="border-t border-[#12203A] pt-6">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="font-display text-[1.8rem] text-[#12203A]">{o.name}</h3>
                  <span className="rounded-full bg-[#0E7A70] px-4 py-1.5 text-sm font-semibold text-white">{o.price}</span>
                </div>
                <ul className="mt-5 space-y-3 text-[1.02rem] text-[#3D4A5F]">
                  {o.lines.map((l) => <li key={l} className="flex gap-3"><span aria-hidden="true" className="text-[#0E7A70]">✓</span>{l}</li>)}
                </ul>
                <Link href={o.href} className="mt-5 inline-flex font-medium text-[#12203A] hover:text-[#0E7A70]">More about {o.name} →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#D9D4CA] bg-[#ECE8DF]/50 py-16 sm:py-20" aria-labelledby="steps-title">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <p className="font-mono text-[0.8rem] uppercase tracking-[0.04em] text-[#0E7A70]">02 · How it works</p>
          <h2 id="steps-title" className="mt-3 font-display text-[2.1rem] font-medium leading-[1.08] text-[#12203A] sm:text-[2.75rem]">From your details to your clinic page</h2>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.t} className="border-t border-[#12203A] pt-5">
                <span className="font-mono text-sm text-[#0E7A70]">0{i + 1}</span>
                <h3 className="mt-2 font-display text-[1.35rem] text-[#12203A]">{s.t}</h3>
                <p className="mt-2 text-[#3D4A5F]">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="join" className="py-16 sm:py-20" aria-label="Join the drive">
        <DriveClient waNumber={wa} />
      </section>

      <HomeFAQ items={FAQ} n="04 · QUESTIONS" title="Questions doctors ask" intro="About the drive, Doctor Dekho and 1HMS." />
    </main>
  );
}
