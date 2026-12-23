"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { BookOpen, FileLock2, History, KeyRound, MapPin, Phone, Milestone, ServerCog, UserCheck, Users } from "lucide-react";
import { Photo } from "./Photo";
import { FlyingVita } from "./FlyingVita";
import { useEffect, useState } from "react";
import { useSiteContent } from "@/components/SiteContentProvider";

/* ── Live customers (real) ──────────────────────────────────────────────────────── */
// From the CMS (Manage Website → Site content → Customers), passed down by the root layout.
export function ClientsStrip() {
  const { customers } = useSiteContent();
  const CLIENTS = customers.map((c) => ({ name: c.name, place: c.place ?? c.type, url: c.url, logo: c.logo, initials: c.initials }));
  const towns = Array.from(new Set(customers.map((c) => c.place).filter(Boolean)));
  const where = towns.length === 0 ? "Bihar" : `${towns.length === 1 ? towns[0] : `${towns.slice(0, -1).join(", ")} and ${towns[towns.length - 1]}`}, Bihar`;
  return (
    <section aria-label="Hospitals using NexEagle" className="border-y border-[#D9D4CA] bg-white/60">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-5 py-6 sm:px-8 lg:px-10">
        <p className="shrink-0 text-sm text-[#5A6578]">Running today in {where}</p>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {CLIENTS.map((c) => (
            <li key={c.name}>
              {(() => {
                const body = (
                  <>
                <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-md border border-[#D9D4CA] bg-white">
                      {c.logo ? (
                        <Image src={c.logo} alt="" width={40} height={40} className="h-8 w-8 object-contain" />
                      ) : (
                        <span className="font-display text-sm font-bold text-[#12203A]">{c.initials}</span>
                      )}
                    </span>
                    <span className="leading-tight">
                      <span className="block font-semibold text-[#12203A] group-hover:text-[#0E7A70]">{c.name}</span>
                      <span className="block text-sm text-[#5A6578]">{c.place}</span>
                    </span>
                  </>
                );
                return c.url ? (
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E7A70]">{body}</a>
                ) : (
                  <div className="group flex items-center gap-3">{body}</div>
                );
              })()}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── Onboarding: a real sequence, so numbered ───────────────────────────────────── */
const GO_LIVE = [
  { title: "We visit and map your workflow", body: "Our team sees how your OPD, wards, counters and departments run today." },
  { title: "We set it up and bring your data in", body: "Doctors, services, rates, stock and existing records are configured for you." },
  { title: "We train every role on site", body: "Reception, doctors, nurses, lab, pharmacy and accounts, in English or Hindi." },
  { title: "You go live, we stay close", body: "A named contact supports your staff through the first weeks and after." },
];

export function GoLive() {
  const reduce = useReducedMotion();
  return (
    <section className="bg-[#ECE8DF] py-20 sm:py-28" aria-labelledby="golive-title">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-12">
          <h2 id="golive-title" className="font-display text-[2.2rem] font-semibold leading-[1.04] tracking-[-0.03em] text-[#12203A] sm:text-5xl lg:col-span-6">
            Going live is our job, not your staff&apos;s
          </h2>
          <div className="flex items-end gap-5 lg:col-span-5 lg:col-start-8">
            <p className="text-lg leading-relaxed text-[#3D4A5F]">
              Software only helps once people use it. We do the setup and the training in your hospital, so day one feels normal.
            </p>
            <Image src="/assets/vita/vita-coffee.webp" alt="Vita with a cup of coffee, ready to help" width={538} height={640} sizes="130px" className="hidden h-auto w-[110px] shrink-0 sm:block lg:w-[130px]" />
          </div>
        </div>
        <motion.ol
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-15% 0px" }}
          variants={{ show: { transition: { staggerChildren: reduce ? 0 : 0.12 } } }}
          className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
        >
          <motion.span
            aria-hidden
            variants={{ hidden: { scaleX: reduce ? 1 : 0 }, show: { scaleX: 1, transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] } } }}
            className="absolute left-0 right-0 top-[1.15rem] hidden h-px origin-left bg-[#0E7A70]/50 lg:block"
          />
          {GO_LIVE.map((s, i) => (
            <motion.li
              key={s.title}
              variants={{ hidden: reduce ? {} : { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
              className="relative"
            >
              <span className="relative grid h-9 w-9 place-items-center rounded-full bg-[#12203A] font-display text-sm font-semibold text-white ring-8 ring-[#ECE8DF]">
                {i + 1}
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold leading-snug text-[#12203A]">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-[#3D4A5F]">{s.body}</p>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}

/* ── Data protection ────────────────────────────────────────────────────────────── */
const TRUST = [
  { Icon: MapPin, title: "Hosted in India", body: "Clinical and billing data is stored on servers in India." },
  { Icon: FileLock2, title: "DPDP Act aligned", body: "Built around India's Digital Personal Data Protection Act, 2023." },
  { Icon: UserCheck, title: "A login for every role", body: "Reception, doctors, billing and admin each see only what they need." },
  { Icon: History, title: "Full audit trail", body: "Every view and change to a record is logged with who and when." },
  { Icon: KeyRound, title: "Encrypted", body: "Data is encrypted in transit and at rest." },
  { Icon: ServerCog, title: "Your data stays yours", body: "Export your records whenever you need to. No lock-in." },
];

export function DataTrust() {
  return (
    <section className="bg-[#ECE8DF] py-20 sm:py-28" aria-labelledby="trust-title">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-4">
          <h2 id="trust-title" className="font-display text-[2.2rem] font-semibold leading-[1.04] tracking-[-0.03em] text-[#12203A] sm:text-5xl">
            Your patients&apos; data stays in India
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#3D4A5F]">
            Patients trust you with their records. These are the protections every NexEagle hospital gets.
          </p>
          <Link href="/security" className="mt-8 inline-flex h-12 items-center rounded-[4px] border border-[#C9C2B4] bg-white px-6 font-medium text-[#12203A] transition-[border-color,transform] hover:border-[#0E7A70] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7A70]">
            How we protect data
          </Link>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
          {TRUST.map(({ Icon, title, body }) => (
            <li key={title} data-spot className="flex gap-4 rounded-lg border border-[#D9D4CA] bg-white p-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-[#D9D4CA] text-[#0E7A70]"><Icon className="h-5 w-5" /></span>
              <span>
                <span className="block font-display text-lg font-semibold text-[#12203A]">{title}</span>
                <span className="mt-1 block leading-relaxed text-[#3D4A5F]">{body}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* Vita hovering over the closing banner: a few powered beats, then a glide, on a loop. */
function CTAFlight() {
  const [glide, setGlide] = useState(false);
  useEffect(() => {
    const id = setInterval(() => setGlide((g) => !g), 2600);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="drop-shadow-[0_30px_40px_rgba(0,0,0,0.35)]">
      <FlyingVita mode={glide ? "glide" : "flap"} beat={0.6} />
    </div>
  );
}

/* ── Closing call to action: the navy banner from redesign A, on every page ── */
// The closing band (ClosingA in home-a/HomeA) reads the CMS on the server, so pages import it from there.
