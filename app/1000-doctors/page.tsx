import type { Metadata } from "next";
import Link from "next/link";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import HomeFAQ from "@/components/home-v2/HomeFAQ";
import RealScreen, { SCREENS } from "@/components/site/RealScreen";
import { pageMetadata } from "@/lib/cmsPageText";
import { shareMeta } from "@/lib/seo";
import { CMS_ORIGIN } from "@/lib/careers";
import { SITE_URL } from "@/lib/site";
import DriveForm, { JoinBar } from "./drive-client";

// The 1,000-doctor drive. Links posted on LinkedIn, Instagram, YouTube and the rest come here with
// utm_campaign=1000-doctors and the link's code in utm_content (made in CMS → Marketing → 1,000-doctor drive), and the
// form sends both, so the CMS counts the doctor as a join from that post. A visit with no tags still counts, without a
// platform. The WhatsApp button opens the marketing number with "JOIN <code>" typed, which the CMS counts the same way.
// Design: https://claude.ai/artifact/62awz6wVL1iw2N8arAGNcz

const TITLE = "Join the 1,000-doctor drive: Doctor Dekho free for life | NexEagle";
const DESCRIPTION =
  "For doctors and clinics in India: Doctor Dekho free for life, 1HMS clinic software for up to ₹12,000 a year, and NexMarket to track every patient lead and marketing rupee. Leave your details or write JOIN on WhatsApp.";

const baseMetadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/1000-doctors" },
  keywords: ["Doctor Dekho for doctors", "free clinic listing for doctors", "clinic software price India", "1HMS price", "clinic marketing software", "patient lead tracking"],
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

const mono = "font-mono text-[0.8rem] uppercase tracking-[0.04em]";
const h2 = "font-display text-[2.1rem] font-medium leading-[1.08] sm:text-[2.75rem]";

const Tick = ({ light = false }: { light?: boolean }) => (
  <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke={light ? "#7FD6CB" : "#0E7A70"} strokeWidth="2" className="mt-[3px] shrink-0"><path d="M3 8.5 L6.5 12 L13 4" /></svg>
);

const CARDS = [
  { kicker: "Doctor Dekho", big: "Free for life", line: "Your clinic page. Patients find you by symptom and send appointment requests on WhatsApp.", dark: false },
  { kicker: "1HMS", big: "Up to ₹12,000 a year", line: "OPD, tokens, e-prescriptions and billing. Vita drafts, you check and sign.", dark: false },
  { kicker: "NexMarket · new", big: "All your marketing, one place", line: "Every lead from every platform, your field team and your marketing spend.", dark: true },
];

const STEPS = [
  { tag: "01 · Today", t: "Leave your details", d: "Send the form, or write JOIN on WhatsApp." },
  { tag: "02 · We call", t: "A short call", d: "About your clinic, your OPD days and your fees." },
  { tag: "03 · Free", t: "Your Doctor Dekho page", d: "We set it up with you. Patients can find you and send requests." },
  { tag: "04 · When ready", t: "Try 1HMS and NexMarket", d: "A demo around how you work. Start only if it suits you.", later: true },
];

const NEXMARKET = [
  { b: "Every lead in one list:", t: "WhatsApp, Facebook, Instagram, Google, your website, calls and camps." },
  { b: "Physical marketing:", t: "field staff log visits, camps and hoardings from a phone app, with photos and location." },
  { b: "Spending:", t: "ads, hoarding rent, camps and salaries against the leads and visits each one brought." },
  { b: "Follow-up:", t: "each lead has an owner and a next call, so nobody is forgotten." },
];

// Made-up figures, labelled as such on the page, to show what the NexMarket board looks like.
const SAMPLE = [
  { from: "WhatsApp", leads: 64, visits: 29, spent: 0 },
  { from: "Facebook and Instagram ads", leads: 52, visits: 14, spent: 12000 },
  { from: "Health camp", leads: 41, visits: 19, spent: 9500 },
  { from: "Hoardings (3)", leads: 18, visits: 6, spent: 10500, high: true },
  { from: "Google", leads: 11, visits: 3, spent: 6400 },
];
const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const FAQ = [
  { q: "Is Doctor Dekho really free?", a: "Yes. Doctors who join list their clinic on Doctor Dekho free for life." },
  { q: "What does 1HMS cost?", a: "Up to ₹12,000 a year. We tell you the exact price for your clinic on the call, before you start." },
  { q: "Do I have to take 1HMS to join?", a: "No. You can join Doctor Dekho on its own and look at 1HMS later." },
  { q: "What is NexMarket, and what does it cost?", a: "Software only for marketing a clinic or hospital: leads from every platform, field visits, camps, hoardings and spending in one place. We share the price on the call." },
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
  const total = SAMPLE.reduce((a, r) => ({ leads: a.leads + r.leads, visits: a.visits + r.visits, spent: a.spent + r.spent }), { leads: 0, visits: 0, spent: 0 });

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <AnalyticsTracker title="NexEagle 1,000-doctor drive" />

      {/* Hero: the offer on the left, the form beside it so a doctor can join without scrolling. */}
      <section className="border-b border-[#D9D4CA]" aria-labelledby="page-title">
        <div className="mx-auto grid max-w-[1280px] items-start gap-x-14 gap-y-8 px-5 pb-16 pt-10 sm:px-8 lg:grid-cols-[minmax(0,1fr)_28rem] lg:px-10 lg:pt-14">
          <div className="flex min-w-0 flex-col gap-7">
            <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-2 ${mono} text-[#5A6578]`}>
              <Link href="/" className="-my-2 inline-block py-2 hover:text-[#12203A]">Home</Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#12203A]">1,000-doctor drive</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#0E7A70]">For doctors and clinics</span>
            </nav>
            <h1 id="page-title" className="max-w-[42rem] font-display text-[2.6rem] font-medium leading-[1.03] tracking-[-0.02em] text-[#12203A] sm:text-[3.4rem] xl:text-[4rem]">
              Join the first 1,000 doctors on NexEagle
            </h1>
            <p className="max-w-[36rem] text-[1.08rem] leading-relaxed text-[#3D4A5F] sm:text-lg">
              List your clinic on Doctor Dekho free for life. Run your OPD on 1HMS for up to ₹12,000 a year. Track every patient lead and every rupee of marketing in NexMarket. Leave your details and we call you.
            </p>
          </div>
          <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <DriveForm waNumber={wa} />
          </div>
          <div className="flex min-w-0 flex-col gap-6">
            <div className="grid max-w-[47.5rem] gap-3.5 sm:grid-cols-3">
              {CARDS.map((c) => (
                <div key={c.kicker} className={`flex flex-col gap-2.5 rounded-lg border p-5 ${c.dark ? "border-[#12203A] bg-[#12203A] text-[#F5F3EE]" : "border-[#D9D4CA] bg-white text-[#12203A]"}`}>
                  <span className={`${mono} !text-[0.75rem] ${c.dark ? "text-[#7FD6CB]" : "text-[#0E7A70]"}`}>{c.kicker}</span>
                  <span className={`font-display text-[1.65rem] font-medium leading-[1.08] ${c.dark ? "!text-[#F5F3EE]" : "text-[#12203A]"}`}>{c.big}</span>
                  <span className={`text-[0.95rem] leading-relaxed ${c.dark ? "text-[#D5DBE5]" : "text-[#3D4A5F]"}`}>{c.line}</span>
                </div>
              ))}
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-2.5 text-[0.95rem] text-[#3D4A5F]">
              {["Doctor Dekho without 1HMS is fine", "English and Hindi", "A person from our team sets you up"].map((t) => (
                <li key={t} className="flex items-start gap-2"><Tick />{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-b border-[#D9D4CA] py-16 sm:py-20" aria-labelledby="steps-title">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <p className={`${mono} text-[#0E7A70]`}>How it works</p>
          <h2 id="steps-title" className={`mt-3 ${h2} text-[#12203A]`}>From your details to your clinic page</h2>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => (
              <li key={s.t} className={`flex flex-col gap-2 border-t-2 pt-5 ${s.later ? "border-[#D9D4CA]" : "border-[#12203A]"}`}>
                <span className={`font-mono text-sm ${s.later ? "text-[#5A6578]" : "text-[#0E7A70]"}`}>{s.tag}</span>
                <h3 className="font-display text-[1.45rem] text-[#12203A]">{s.t}</h3>
                <p className="text-[#3D4A5F]">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* NexMarket: what it tracks, and a sample board with made-up figures. */}
      <section className="border-b border-[#D9D4CA] bg-[#12203A] py-16 text-[#F5F3EE] sm:py-20" aria-labelledby="nm-title">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-14 px-5 sm:px-8 lg:px-10">
          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-5">
            <p className={`${mono} text-[#7FD6CB]`}>NexMarket · software only for marketing</p>
            <h2 id="nm-title" className={`${h2} !text-[#F5F3EE]`}>Know where every patient came from, and what it cost</h2>
            <p className="text-[1.05rem] leading-relaxed text-[#D5DBE5]">Clinics spend on Facebook ads, posters, camps and field staff, and rarely know which one brought patients in. NexMarket puts it all on one board.</p>
            <ul className="flex flex-col gap-3.5 text-base leading-relaxed">
              {NEXMARKET.map((n) => (
                <li key={n.b} className="flex gap-3"><Tick light /><span><strong className="text-white">{n.b}</strong> <span className="text-[#D5DBE5]">{n.t}</span></span></li>
              ))}
            </ul>
          </div>
          <figure className="m-0 flex min-w-0 flex-[1_1_560px] flex-col gap-4 rounded-[10px] bg-[#F5F3EE] p-5 text-[#12203A] sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <strong className="text-base">Leads this month</strong>
              <span className="rounded-full border border-[#C9C2B4] px-2.5 py-0.5 font-mono text-xs text-[#5A6578]">Sample screen</span>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {[["Leads", String(total.leads)], ["Visited the clinic", String(total.visits)], ["Spent", rupees(total.spent)]].map(([k, v]) => (
                <div key={k} className="flex flex-col gap-1 rounded-md border border-[#E5E0D6] bg-white p-3">
                  <span className="text-[0.8rem] text-[#5A6578]">{k}</span>
                  <strong className="font-display text-[1.4rem] font-medium sm:text-[1.75rem]">{v}</strong>
                </div>
              ))}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[30rem] border-collapse text-sm">
                <thead>
                  <tr className="text-left text-[0.8rem] text-[#5A6578]">
                    <th scope="col" className="border-b border-[#D9D4CA] px-1.5 py-2 font-medium">Where from</th>
                    {["Leads", "Visits", "Spent", "Per visit"].map((h) => <th key={h} scope="col" className="border-b border-[#D9D4CA] px-1.5 py-2 text-right font-medium">{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {SAMPLE.map((r) => (
                    <tr key={r.from} className="border-b border-[#ECE8DF] last:border-0">
                      <td className="px-1.5 py-2.5">{r.from}</td>
                      <td className="px-1.5 py-2.5 text-right">{r.leads}</td>
                      <td className="px-1.5 py-2.5 text-right">{r.visits}</td>
                      <td className="px-1.5 py-2.5 text-right">{rupees(r.spent)}</td>
                      <td className={`px-1.5 py-2.5 text-right ${r.high ? "font-semibold text-[#B42318]" : ""}`}>{rupees(Math.round(r.spent / r.visits))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <figcaption className="text-[0.8rem] text-[#5A6578]">Made-up figures, to show the screen.</figcaption>
          </figure>
        </div>
      </section>

      <section className="border-b border-[#D9D4CA] bg-[#ECE8DF] py-16 sm:py-20" aria-labelledby="see-title">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-12 px-5 sm:px-8 lg:px-10">
          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-3.5">
            <p className={`${mono} text-[#0E7A70]`}>How patients find you</p>
            <h2 id="see-title" className={`${h2} text-[#12203A]`}>Your page on Doctor Dekho</h2>
            <p className="text-[1.05rem] leading-relaxed text-[#3D4A5F]">Patients search by what is wrong, in Hindi or English, and find your name, specialty, clinic, OPD days, timings and fee, with a button to request a visit.</p>
            <Link href="/solutions/doctor-dekho" className="mt-1 inline-flex font-medium text-[#12203A] hover:text-[#0E7A70]">More about Doctor Dekho →</Link>
          </div>
          <figure className="m-0 min-w-0 flex-[1_1_520px] overflow-hidden rounded-lg border border-[#D9D4CA] bg-white">
            <RealScreen s={SCREENS.doctorDekho} sizes="(min-width: 1024px) 640px, 100vw" />
            <figcaption className="border-t border-[#D9D4CA] px-4 py-2.5 text-sm text-[#5A6578]">{SCREENS.doctorDekho.caption}</figcaption>
          </figure>
        </div>
      </section>

      <HomeFAQ items={FAQ} n="QUESTIONS" title="Questions doctors ask" intro="About the drive, Doctor Dekho, 1HMS and NexMarket." />

      <JoinBar waNumber={wa} />
    </main>
  );
}
