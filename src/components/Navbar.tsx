"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, Stethoscope, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { APPS, DOCTORDEKHO_URL } from "@/lib/site";
import { NAV, type NavGroup, type NavLink } from "@/lib/nav";
import { useSiteContent } from "@/components/SiteContentProvider";

const focusRing = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1ea99b]";

function Wordmark() {
  return (
    <span className="flex items-center gap-1.5">
      <Image src="/assets/logo.webp" alt="" width={44} height={44} priority className="h-10 w-10 object-contain" />
      <span className="font-display text-[1.35rem] font-bold leading-none tracking-[-0.03em] text-[#0e2343]">NexEagle</span>
    </span>
  );
}

function MenuLink({ l, className, children }: { l: NavLink; className?: string; children: React.ReactNode }) {
  return l.external ? (
    <a href={l.href} className={className}>{children}</a>
  ) : (
    <Link href={l.href} className={className}>{children}</Link>
  );
}

function groupActive(g: NavGroup, pathname: string) {
  const hit = (href: string) => href.startsWith("/") && (pathname === href || pathname.startsWith(href + "/"));
  return g.href ? hit(g.href) : (g.links ?? []).some((l) => hit(l.href));
}

function Dropdown({ g, pathname }: { g: NavGroup; pathname: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const links = g.links ?? [];
  const wide = links.length > 5;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const onClick = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onClick); };
  }, [open]);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-[0.95rem] font-medium transition-colors xl:px-3.5",
          focusRing,
          groupActive(g, pathname) ? "text-[#0e2343]" : "text-slate-600 hover:text-[#0e2343]"
        )}
      >
        {g.name}
        <ChevronDown aria-hidden className={cn("h-4 w-4 transition-transform duration-200", open && "rotate-180")} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.16 }}
            className={cn("absolute left-0 top-full pt-3", wide ? "w-[36rem]" : "w-[22rem]")}
          >
            <ul className={cn("grid gap-1 rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_24px_60px_-24px_rgba(14,35,67,0.35)]", wide && "grid-cols-2")}>
              {links.map((l) => (
                <li key={l.name}>
                  <MenuLink l={l} className={cn("flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-slate-50", focusRing)}>
                    {l.dot && <span aria-hidden className={cn("mt-2 h-2 w-2 shrink-0 rounded-full", l.dot)} />}
                    <span>
                      <span className="flex items-center gap-1 font-display font-semibold text-[#0e2343]">
                        {l.name}
                        {l.external && <ArrowUpRight aria-hidden className="h-3.5 w-3.5 text-slate-400" />}
                      </span>
                      {l.line && <span className="block text-sm leading-snug text-slate-500">{l.line}</span>}
                    </span>
                  </MenuLink>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);

  const { notice } = useSiteContent();
  // Close the phone menu on navigation and lock page scroll while it is open.
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {notice.on && (
        <div className="flex h-9 items-center justify-center bg-[#0e2343] px-4 text-center text-sm text-white" role="region" aria-label="Notice">
          <p className="truncate !text-white">
            {notice.text}
            {notice.link && notice.linkText && (
              notice.link.startsWith("/")
                ? <Link href={notice.link} className={cn("ml-2 font-semibold text-[#5fd6c9] underline-offset-2 hover:underline", focusRing)}>{notice.linkText} →</Link>
                : <a href={notice.link} target="_blank" rel="noopener noreferrer" className={cn("ml-2 font-semibold text-[#5fd6c9] underline-offset-2 hover:underline", focusRing)}>{notice.linkText} →</a>
            )}
          </p>
        </div>
      )}
      <div className="border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <nav className="mx-auto flex h-[4.5rem] max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12" aria-label="Main">
        <Link href="/" aria-label="NexEagle home" className={cn("rounded-lg", focusRing)}>
          <Wordmark />
        </Link>

        {/* Desktop */}
        <div className="hidden flex-1 items-center gap-0.5 pl-4 lg:flex">
          {NAV.map((g) =>
            g.href ? (
              <Link
                key={g.name}
                href={g.href}
                aria-current={groupActive(g, pathname) ? "page" : undefined}
                className={cn(
                  "whitespace-nowrap rounded-full px-3 py-2 text-[0.95rem] font-medium transition-colors xl:px-3.5",
                  focusRing,
                  groupActive(g, pathname) ? "text-[#0e2343]" : "text-slate-600 hover:text-[#0e2343]"
                )}
              >
                {g.name}
              </Link>
            ) : (
              <Dropdown key={g.name} g={g} pathname={pathname} />
            )
          )}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={DOCTORDEKHO_URL}
            className={cn("flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 text-[0.95rem] font-medium text-slate-600 transition-colors hover:text-[#0e2343]", focusRing)}
          >
            <Stethoscope aria-hidden className="h-4 w-4 text-[#12857a]" />
            <span className="hidden xl:inline">Patients: find a doctor</span>
            <span className="xl:hidden">Find a doctor</span>
          </a>
          <Link
            href="/contact"
            data-track="nav_demo"
            className={cn("whitespace-nowrap rounded-xl bg-[#0e2343] px-5 py-2.5 text-[0.95rem] font-semibold text-white transition-colors hover:bg-[#13305c]", focusRing)}
          >
            Book a demo
          </Link>
        </div>

        {/* Phone and tablet */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className={cn("-mr-1 grid h-11 w-11 place-items-center rounded-xl border border-slate-200 bg-white text-[#0e2343] lg:hidden", focusRing)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className={cn("fixed inset-x-0 bottom-0 overflow-y-auto bg-white lg:hidden", notice.on ? "top-[6.75rem]" : "top-[4.5rem]")}
          >
            <motion.div
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: reduce ? 0 : 0.03, delayChildren: 0.03 } } }}
              className="mx-auto flex min-h-full max-w-xl flex-col px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4 sm:px-8"
            >
              {NAV.map((g) => (
                <motion.div key={g.name} variants={item(reduce)} className="border-b border-slate-100 py-3">
                  {g.href ? (
                    <Link href={g.href} className="block rounded-xl px-2 py-2 font-display text-xl font-semibold text-[#0e2343] active:bg-slate-50">
                      {g.name}
                    </Link>
                  ) : (
                    <>
                      <p className="px-2 pb-1 text-sm font-medium text-slate-500">{g.name}</p>
                      <ul className="grid grid-cols-1 gap-0.5 sm:grid-cols-2">
                        {(g.links ?? []).map((l) => (
                          <li key={l.name}>
                            <MenuLink l={l} className="flex min-h-11 items-center gap-2.5 rounded-xl px-2 py-2 text-[1.05rem] font-medium text-[#0e2343] active:bg-slate-50">
                              {l.dot && <span aria-hidden className={cn("h-2 w-2 shrink-0 rounded-full", l.dot)} />}
                              {l.name}
                              {l.external && <ArrowUpRight aria-hidden className="h-4 w-4 text-slate-400" />}
                            </MenuLink>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </motion.div>
              ))}
              <motion.p variants={item(reduce)} className="px-2 pb-1 pt-5 text-sm font-medium text-slate-500">Sign in</motion.p>
              <motion.div variants={item(reduce)} className="flex flex-wrap gap-2 px-1">
                {APPS.map((a) => (
                  <a key={a.href} href={a.href} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-1 rounded-full border border-slate-200 px-4 font-semibold text-[#12857a] active:bg-slate-50">
                    {a.name}
                    <ArrowUpRight aria-hidden className="h-4 w-4" />
                  </a>
                ))}
              </motion.div>
              <motion.div variants={item(reduce)} className="mt-auto pt-8">
                <Link href="/contact" className="flex h-14 items-center justify-center rounded-xl bg-[#0e2343] font-semibold text-white">
                  Book a demo
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function item(reduce: boolean | null) {
  return {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] as const } },
  };
}
