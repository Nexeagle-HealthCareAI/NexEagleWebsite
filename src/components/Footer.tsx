import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Linkedin, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { APPS } from "@/lib/site";
import { NAV, WHATSAPP_DEFAULT, type NavLink } from "@/lib/nav";
import { getSiteContent, liveSites, telHref } from "@/lib/siteContent";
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

const ring = "rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7A70]";
const linkCls = `text-[0.95rem] !text-[#AEB8C7] transition-colors hover:!text-white ${ring}`;

// Customers, the count and the contact details come from the CMS (Manage Website → Site content).
export default async function Footer() {
  const { customers, contact } = await getSiteContent();
  const live = liveSites(customers);
  return (
    <footer className="bg-[#0C1729] text-[#C9D1DD]">
      <div className="mx-auto max-w-[1280px] px-5 pb-8 pt-16 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* brand and contact */}
          <div className="lg:col-span-4">
            <Link href="/" className={`inline-flex items-center gap-2 ${ring}`}>
              <Image src="/assets/logo.webp" alt="" width={44} height={44} className="h-10 w-10 object-contain" />
              <span className="font-display text-[1.7rem] font-medium tracking-[-0.02em] !text-[#F5F3EE]">NexEagle</span>
            </Link>
            <p className="mt-4 max-w-sm leading-relaxed !text-[#AEB8C7]">
              Hospital software with Vita AI agents: 1HMS, 1Rad cloud PACS, 1Lab, 1Pharma and Doctor Dekho patient booking, on one patient record, and NexMarket for hospital marketing.
            </p>

            <p className="mt-6 inline-flex items-center gap-2 border-y border-white/15 py-2 font-mono text-[0.8rem] tracking-[0.02em] !text-[#C9D1DD]">
              <span className="h-2 w-2 rounded-full bg-[#0E7A70]" aria-hidden />
              Live in {live.words} in Bihar
            </p>

            <ul className="mt-6 space-y-3">
              <li><a href={telHref(contact.phone)} className={`inline-flex items-center gap-2.5 ${linkCls}`}><Phone className="h-4 w-4" />{contact.phone}</a></li>
              <li><a href={WHATSAPP_DEFAULT} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2.5 ${linkCls}`}><MessageCircle className="h-4 w-4" />WhatsApp us</a></li>
              <li><a href={`mailto:${contact.email}`} className={`inline-flex items-center gap-2.5 ${linkCls}`}><Mail className="h-4 w-4" />{contact.email}</a></li>
              {contact.linkedin && <li><a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2.5 ${linkCls}`}><Linkedin className="h-4 w-4" />LinkedIn</a></li>}
              <li className="inline-flex items-center gap-2.5 text-[0.95rem] !text-[#AEB8C7]"><MapPin className="h-4 w-4" />{contact.office}</li>
            </ul>
          </div>

          {/* link columns, the same groups as the top menu */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-5">
            {COLS.map((c) => (
              <nav key={c.title} aria-label={`${c.title} links`}>
                <p className="font-mono text-[0.78rem] uppercase tracking-[0.06em] !text-[#7FD1C7]">{c.title}</p>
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
            <span className="mr-1 font-mono text-[0.8rem] uppercase !text-[#AEB8C7]">Sign in</span>
            {APPS.map((a) => (
              <a key={a.href} href={a.href} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-9 items-center gap-1 rounded-[4px] border border-white/25 px-3.5 text-sm font-medium !text-[#F5F3EE] transition-colors hover:border-white/60 ${ring}`}>
                {a.name}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
          <Link href="/security" className={`inline-flex items-center gap-2 text-sm !text-[#AEB8C7] transition-colors hover:!text-white ${ring}`}>
            <ShieldCheck className="h-4 w-4 text-[#0E7A70]" />
            Data hosted in India, in line with the DPDP Act 2023
          </Link>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="!text-[#8C97A8]">© {new Date().getFullYear()} NexEagle. All rights reserved. Photography via <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer" className="!text-[#AEB8C7] hover:!text-white">Unsplash</a>.</p>
          <TrackingChoicesLink className={`self-start !text-[#8C97A8] transition-colors hover:!text-white sm:self-auto ${ring}`} />
        </div>
      </div>
    </footer>
  );
}
