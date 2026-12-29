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

const focusRing = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B6FCC]";

function Wordmark({ dark }: { dark: boolean }) {
  return (
    <span className="flex items-center gap-1.5">
      <Image src="/assets/logo.webp" alt="" width={44} height={44} priority className="h-9 w-9 object-contain" />
      <span className={cn("font-display text-[1.35rem] font-semibold leading-none tracking-[-0.02em]", dark ? "text-white" : "text-[#0A1A2F]")}>NexEagle</span>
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

function Dropdown({ g, pathname, dark }: { g: NavGroup; pathname: string; dark: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const links = g.links ?? [];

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
    // Not positioned: the panel anchors to the whole menu bar, so it opens wide and centred.
    <div ref={ref} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "flex h-11 items-center gap-1 whitespace-nowrap rounded-full px-3.5 text-[0.95rem] font-medium transition-colors",
          focusRing,
          dark
            ? (open ? "bg-white/15 text-white" : "text-white/90 hover:text-white")
            : (open || groupActive(g, pathname) ? "bg-[#DFE4E8] text-[#0A1A2F]" : "text-[#3D4A5F] hover:text-[#0A1A2F]")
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
            className="absolute inset-x-0 top-full pt-3"
          >
            <div className="grid grid-cols-12 gap-6 rounded-[28px] border border-[#DFE4E8] bg-white p-6 shadow-[0_30px_60px_-30px_rgba(10,26,47,0.35)]">
              <ul className={cn("col-span-8 grid content-start gap-1", links.length > 4 && "grid-cols-2")}>
                {links.map((l) => (
                  <li key={l.name}>
                    <MenuLink l={l} className={cn("flex min-h-11 items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-[#F4F7FA]", focusRing)}>
                      <span aria-hidden className={cn("mt-2 h-2 w-2 shrink-0 rounded-full", l.dot ?? "bg-[#0B6FCC]")} />
                      <span>
                        <span className="flex items-center gap-1 font-display text-[1.05rem] font-semibold text-[#0A1A2F]">
                          {l.name}
                          {l.external && <ArrowUpRight aria-hidden className="h-3.5 w-3.5 text-[#8A93A3]" />}
                        </span>
                        {l.line && <span className="block text-sm leading-snug text-[#55626E]">{l.line}</span>}
                      </span>
                    </MenuLink>
                  </li>
                ))}
              </ul>
              {g.preview && (
                <Link href={g.preview.href} className={cn("group col-span-4 flex flex-col gap-3 rounded-[22px] bg-[#EAF3FC] p-4", focusRing)}>
                  <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0B6FCC]">{g.preview.tag}</span>
                  <span className="overflow-hidden rounded-2xl border border-[#DFE4E8] bg-white">
                    <Image src={g.preview.img} alt={g.preview.alt} width={640} height={400} className="h-36 w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]" />
                  </span>
                  <span className="font-display text-[1.05rem] font-semibold leading-snug text-[#0A1A2F]">{g.preview.title} →</span>
                </Link>
              )}
            </div>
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
  // On the home page the menu floats over the dark photo until the visitor scrolls.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const dark = pathname === "/" && !scrolled && !open;
  // Close the phone menu on navigation and lock page scroll while it is open.
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {notice.on && (
        <div className="flex h-9 items-center justify-center bg-[#0A1A2F] px-4 text-center text-sm text-white" role="region" aria-label="Notice">
          <p className="truncate !text-white">
            {notice.text}
            {notice.link && notice.linkText && (
              notice.link.startsWith("/")
                ? <Link href={notice.link} className={cn("ml-2 font-medium text-[#3CE0A0] hover:text-white", focusRing)}>{notice.linkText} →</Link>
                : <a href={notice.link} target="_blank" rel="noopener noreferrer" className={cn("ml-2 font-medium text-[#3CE0A0] hover:text-white", focusRing)}>{notice.linkText} →</a>
            )}
          </p>
        </div>
      )}
      <div className="px-3 pt-3 sm:px-5">
      <nav
        className={cn(
          "relative mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-3 rounded-full border pl-4 pr-2 backdrop-blur-xl transition-colors duration-300 sm:pl-5",
          dark ? "border-white/25 bg-white/10" : "border-[#DFE4E8] bg-white/90 shadow-[0_12px_30px_-18px_rgba(10,26,47,0.35)]"
        )}
        aria-label="Main"
      >
        <Link href="/" aria-label="NexEagle home" className={cn("rounded-full", focusRing)}>
          <Wordmark dark={dark} />
        </Link>

        {/* Desktop */}
        <div className="hidden flex-1 items-center gap-0.5 pl-3 lg:flex">
          {NAV.map((g) =>
            g.href ? (
              <Link
                key={g.name}
                href={g.href}
                aria-current={groupActive(g, pathname) ? "page" : undefined}
                className={cn(
                  "flex h-11 items-center whitespace-nowrap rounded-full px-3.5 text-[0.95rem] font-medium transition-colors",
                  focusRing,
                  dark ? "text-white/90 hover:text-white" : groupActive(g, pathname) ? "bg-[#DFE4E8] text-[#0A1A2F]" : "text-[#3D4A5F] hover:text-[#0A1A2F]"
                )}
              >
                {g.name}
              </Link>
            ) : (
              <Dropdown key={g.name} g={g} pathname={pathname} dark={dark} />
            )
          )}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={DOCTORDEKHO_URL}
            className={cn("flex h-11 items-center gap-2 whitespace-nowrap rounded-full px-3 text-[0.95rem] font-medium transition-colors", dark ? "!text-[#3CE0A0] hover:!text-white" : "!text-[#3D4A5F] hover:!text-[#0A1A2F]", focusRing)}
          >
            <Stethoscope aria-hidden className={cn("h-4 w-4", dark ? "text-[#3CE0A0]" : "text-[#0B6FCC]")} />
            <span className="hidden [color:inherit] xl:inline">Patients: find a doctor</span>
            <span className="[color:inherit] xl:hidden">Find a doctor</span>
          </a>
          <Link
            href="/contact"
            data-track="nav_demo"
            className={cn("flex h-12 items-center whitespace-nowrap rounded-full px-5 text-[0.95rem] font-semibold transition-colors", dark ? "bg-[#3CE0A0] !text-[#0A1A2F] hover:bg-white" : "bg-[#0A1A2F] !text-white hover:bg-[#0E1F3D]", focusRing)}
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
          className={cn("grid h-12 w-12 place-items-center rounded-full lg:hidden", dark ? "bg-[#3CE0A0] text-[#0A1A2F]" : "bg-[#0A1A2F] text-white", focusRing)}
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
            className={cn("fixed inset-x-0 bottom-0 overflow-y-auto bg-[#F4F7FA] lg:hidden", notice.on ? "top-[7.25rem]" : "top-[5rem]")}
          >
            <motion.div
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: reduce ? 0 : 0.03, delayChildren: 0.03 } } }}
              className="mx-auto flex min-h-full max-w-xl flex-col px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4 sm:px-8"
            >
              {NAV.map((g) => (
                <motion.div key={g.name} variants={item(reduce)} className="border-b border-[#DFE4E8] py-3">
                  {g.href ? (
                    <Link href={g.href} className="block rounded-xl px-2 py-2 font-display text-xl font-semibold text-[#0A1A2F] active:bg-[#DFE4E8]">
                      {g.name}
                    </Link>
                  ) : (
                    <>
                      <p className="px-2 pb-1 text-sm font-medium text-[#55626E]">{g.name}</p>
                      <ul className="grid grid-cols-1 gap-0.5 sm:grid-cols-2">
                        {(g.links ?? []).map((l) => (
                          <li key={l.name}>
                            <MenuLink l={l} className="flex min-h-11 items-center gap-2.5 rounded-xl px-2 py-2 text-[1.05rem] font-medium text-[#0A1A2F] active:bg-[#DFE4E8]">
                              {l.dot && <span aria-hidden className={cn("h-2 w-2 shrink-0 rounded-full", l.dot)} />}
                              {l.name}
                              {l.external && <ArrowUpRight aria-hidden className="h-4 w-4 text-[#8A93A3]" />}
                            </MenuLink>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </motion.div>
              ))}
              <motion.p variants={item(reduce)} className="px-2 pb-1 pt-5 text-sm font-medium text-[#55626E]">Sign in</motion.p>
              <motion.div variants={item(reduce)} className="flex flex-wrap gap-2 px-1">
                {APPS.map((a) => (
                  <a key={a.href} href={a.href} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-1 rounded-full border border-[#DFE4E8] px-4 font-medium text-[#0B6FCC] active:bg-[#DFE4E8]">
                    {a.name}
                    <ArrowUpRight aria-hidden className="h-4 w-4" />
                  </a>
                ))}
              </motion.div>
              <motion.div variants={item(reduce)} className="mt-auto pt-8">
                <Link href="/contact" className="flex h-14 items-center justify-center rounded-full bg-[#0A1A2F] font-semibold !text-white">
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
