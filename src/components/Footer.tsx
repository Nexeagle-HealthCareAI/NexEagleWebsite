import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Linkedin, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { APPS } from "@/lib/site";
import { NAV, WHATSAPP_DEFAULT, type NavLink } from "@/lib/nav";
import { CUSTOMERS } from "@/lib/customers";
import TrackingChoicesLink from "./TrackingChoicesLink";

// Redesign A (Dec 2026): the footer is built from the same groups as the top menu (src/lib/nav.ts),
// so a page added to the menu shows up here too. Customers sits under "Who it's for", and the
// legal pages get a column of their own.
const group = (name: string) => NAV.find((g) => g.name === name)?.links ?? [];
const COLS: { title: string; links: NavLink[] }[] = [
  { title: "Products", links: group("Products") },
  { title: "Who it's for", links: [...group("Who it's for"), { name: "Customers", href: "/customers" }] },
  { title: "Resources", links: group("Resources") },
  { title: "Company", links: group("Company") },
  { title: "Legal", links: [{ name: "Privacy policy", href: "/privacy" }, { name: "Terms of service", href: "/terms" }] },
];

const HOSPITALS = CUSTOMERS.filter((c) => !c.type.toLowerCase().includes("diagnos")).length;
const CENTRES = CUSTOMERS.length - HOSPITALS;

const ring = "rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1ea99b]";
const linkCls = `text-[0.95rem] text-slate-400 transition-colors hover:text-white ${ring}`;

export default function Footer() {
  return (
    <footer className="bg-[#0a1a33] text-slate-300">
      <div className="mx-auto max-w-[1320px] px-5 pb-8 pt-16 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* brand and contact */}
          <div className="lg:col-span-4">
            <Link href="/" className={`inline-flex items-center gap-2 ${ring}`}>
              <Image src="/assets/logo.webp" alt="" width={44} height={44} className="h-10 w-10 object-contain" />
              <span className="font-display text-2xl font-bold tracking-[-0.03em] text-white">NexEagle</span>
            </Link>
            <p className="mt-4 max-w-sm leading-relaxed !text-slate-400">
              Hospital software with Vita AI agents: 1HMS, 1Rad cloud PACS, 1Lab, 1Pharma and Doctor Dekho patient booking, on one patient record.
            </p>

            <p className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-sm text-slate-300">
              <span className="h-2 w-2 rounded-full bg-[#1ea99b]" aria-hidden />
              Live in {HOSPITALS} hospitals and {CENTRES === 1 ? "a diagnostic centre" : `${CENTRES} diagnostic centres`} in Bihar
            </p>

            <ul className="mt-6 space-y-3">
              <li><a href="tel:+918074906808" className={`inline-flex items-center gap-2.5 ${linkCls}`}><Phone className="h-4 w-4" />+91 80749 06808</a></li>
              <li><a href={WHATSAPP_DEFAULT} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2.5 ${linkCls}`}><MessageCircle className="h-4 w-4" />WhatsApp us</a></li>
              <li><a href="mailto:info@nexeagle.com" className={`inline-flex items-center gap-2.5 ${linkCls}`}><Mail className="h-4 w-4" />info@nexeagle.com</a></li>
              <li><a href="https://linkedin.com/company/nexeagle" target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2.5 ${linkCls}`}><Linkedin className="h-4 w-4" />LinkedIn</a></li>
              <li className="inline-flex items-center gap-2.5 text-[0.95rem] text-slate-400"><MapPin className="h-4 w-4" />Kolkata, West Bengal, India</li>
            </ul>
          </div>

          {/* link columns, the same groups as the top menu */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-5">
            {COLS.map((c) => (
              <nav key={c.title} aria-label={`${c.title} links`}>
                <p className="font-display text-sm font-bold uppercase tracking-[0.12em] text-white">{c.title}</p>
                <ul className="mt-4 space-y-3">
                  {c.links.map((l) => (
                    <li key={l.href + l.name}>
                      {l.external ? (
                        <a href={l.href} className={linkCls}>{l.name}</a>
                      ) : (
                        <Link href={l.href} className={linkCls}>{l.name}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* sign in and data */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-sm text-slate-500">Sign in</span>
            {APPS.map((a) => (
              <a key={a.href} href={a.href} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-9 items-center gap-1 rounded-xl border border-white/15 px-3.5 text-sm font-medium text-slate-300 transition-colors hover:border-white/40 hover:text-white ${ring}`}>
                {a.name}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
          <Link href="/security" className={`inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white ${ring}`}>
            <ShieldCheck className="h-4 w-4 text-[#1ea99b]" />
            Data hosted in India, in line with the DPDP Act 2023
          </Link>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-slate-500">© {new Date().getFullYear()} NexEagle. All rights reserved. Photography via <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:text-white hover:underline">Unsplash</a>.</p>
          <TrackingChoicesLink className={`self-start text-slate-500 transition-colors hover:text-white sm:self-auto ${ring}`} />
        </div>
      </div>
    </footer>
  );
}
