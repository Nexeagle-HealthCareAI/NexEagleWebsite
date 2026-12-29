"use client";

// Vita, NexEagle's AI assistant, on every page.
// - Typed questions go to /api/vita: the CMS answers with an AI model, only from the site's own pages and Site facts,
//   in the visitor's language. If that fails, Vita falls back to the approved answers in src/lib/vitaKnowledge.ts.
// - The quick-reply chips answer instantly from those approved answers.
// - "Book a demo" (a chip, or when the AI sees the visitor wants one) opens a short form in the chat that saves a
//   sales lead in the CMS through /api/demo-request.
// - "Talk to a person" opens the team's live chat with the conversation so far waiting in its box.

import { lazy, Suspense, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp, CalendarCheck, MessageCircle, Phone, Sparkles, X } from "lucide-react";
import { STARTERS, TOPICS, liveAnswer, matchTopic, type Topic } from "@/lib/vitaKnowledge";
import { useSiteContent } from "@/components/SiteContentProvider";
import { telHref } from "@/lib/siteContent";

const LiveChat = lazy(() => import("./LiveChat"));
// Same name as KEY_CHAT_ACTIVE in LiveChat.tsx. Not imported, so the chat code stays out of the first load.
const KEY_CHAT_ACTIVE = "nex_eagle_chat_active";

type ALink = { text: string; href: string };
type Msg = { id: number; from: "vita" | "me"; text: string; topic?: Topic; links?: ALink[]; handoff?: boolean; demo?: boolean };

const WA = (m: string) => `/whatsapp?text=${encodeURIComponent(m)}`;
const byId = (id: string) => TOPICS.find((t) => t.id === id)!;
const ring = "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3CE0A0] focus-visible:ring-offset-2";
const TIMES = ["Today", "Tomorrow morning", "Tomorrow afternoon", "Tomorrow evening", "Any time this week"];

function DemoCard({ onDone, transcript }: { onDone: (name: string, ok: boolean) => void; transcript: string }) {
  const [f, setF] = useState({ name: "", phone: "", hospital: "", city: "", time: TIMES[1] });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF((x) => ({ ...x, [k]: e.target.value }));
  const digits = f.phone.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.name.trim()) return setErr("Please add your name.");
    if (!/^[6-9]\d{9}$/.test(digits)) return setErr("Please add a 10-digit mobile number.");
    setErr(""); setBusy(true);
    try {
      const r = await fetch("/api/demo-request", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: f.name.trim(), phone: digits, organisation: f.hospital.trim(), city: f.city.trim(), page: "Vita chat",
          landingPage: typeof window !== "undefined" ? window.location.pathname : undefined,
          message: `Asked for a demo in the Vita chat. Best time to call: ${f.time}.${transcript ? `\n\nChat so far:\n${transcript}` : ""}`.slice(0, 1900),
        }),
      });
      onDone(f.name.trim(), r.ok);
    } catch { onDone(f.name.trim(), false); }
    setBusy(false);
  };
  const field = "h-10 w-full rounded-xl border border-[#C9D4DF] bg-white px-3 text-[0.9rem] text-[#0A1A2F] outline-none focus:border-[#0B6FCC] focus:ring-4 focus:ring-[#0B6FCC]/15";
  return (
    <form onSubmit={submit} className="mt-3 space-y-2" aria-label="Book a demo">
      <input className={field} placeholder="Your name" value={f.name} onChange={set("name")} autoComplete="name" aria-label="Your name" />
      <input className={field} placeholder="Mobile / WhatsApp number" value={f.phone} onChange={set("phone")} inputMode="tel" autoComplete="tel" aria-label="Mobile number" />
      <div className="flex gap-2">
        <input className={field} placeholder="Hospital or clinic" value={f.hospital} onChange={set("hospital")} autoComplete="organization" aria-label="Hospital or clinic" />
        <input className={`${field} max-w-[38%]`} placeholder="City" value={f.city} onChange={set("city")} autoComplete="address-level2" aria-label="City" />
      </div>
      <label className="block text-xs font-medium text-[#55626E]">
        Best time to call
        <select className={`${field} mt-1`} value={f.time} onChange={set("time")}>
          {TIMES.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      {err && <p className="text-xs font-medium text-[#B42318]" role="alert">{err}</p>}
      <button type="submit" disabled={busy} className={`flex h-10 w-full items-center justify-center gap-2 rounded-full bg-[#3CE0A0] text-sm font-semibold text-[#0A1A2F] hover:bg-[#2fd093] disabled:opacity-60 ${ring}`}>
        <CalendarCheck className="h-4 w-4" />{busy ? "Booking…" : "Book my 30-minute demo"}
      </button>
      <p className="text-[11px] leading-snug text-[#8A93A3]">The NexEagle team uses these details only to call you about the demo.</p>
    </form>
  );
}

export default function VitaSupport() {
  const content = useSiteContent();
  const reduce = useReducedMotion();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [team, setTeam] = useState(false); // team chat visible
  const [teamMounted, setTeamMounted] = useState(false);
  const [teamUnread, setTeamUnread] = useState(0); // team replies that arrived while their chat was not on screen
  const [handover, setHandover] = useState("");

  // A team chat is still open from an earlier visit: load it now, so a reply shows on the launcher.
  useEffect(() => {
    try { if (localStorage.getItem(KEY_CHAT_ACTIVE) === "1") setTeamMounted(true); } catch { /* ignore */ }
  }, []);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const [nudge, setNudge] = useState(false);
  const [booked, setBooked] = useState(false);
  const idRef = useRef(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // A small hello bubble once per visit: after a while, and only once the visitor has scrolled a
  // little, so it never sits on top of the homepage hero.
  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("vita-nudged") === "1"; } catch { /* ignore */ }
    if (seen) return;
    let ready = false;
    let scrolled = window.scrollY > 160;
    const show = () => { if (ready && scrolled) { setNudge(true); try { sessionStorage.setItem("vita-nudged", "1"); } catch { /* ignore */ } window.removeEventListener("scroll", onScroll); } };
    const onScroll = () => { if (window.scrollY > 160) { scrolled = true; show(); } };
    window.addEventListener("scroll", onScroll, { passive: true });
    const t = setTimeout(() => { ready = true; show(); }, 12000);
    return () => { clearTimeout(t); window.removeEventListener("scroll", onScroll); };
  }, []);

  useEffect(() => {
    if (open && msgs.length === 0) {
      setMsgs([{ id: ++idRef.current, from: "vita", text: "Hi, I'm Vita, NexEagle's AI assistant. Ask me anything about 1HMS, 1Rad, Doctor Dekho or NexMarket, in English or Hindi. I can also book you a demo or put you through to the team." }]);
    }
    if (open) setTimeout(() => inputRef.current?.focus(), 250);
  }, [open, msgs.length]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, typing]);

  useEffect(() => {
    if (!open || team) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, team]);

  const push = (m: Omit<Msg, "id">) => setMsgs((xs) => [...xs, { ...m, id: ++idRef.current }]);

  const transcript = (list: Msg[] = msgs) =>
    list.filter((m) => m.text && !m.demo).slice(-8).map((m) => `${m.from === "me" ? "Me" : "Vita (AI)"}: ${m.text}`).join("\n").slice(0, 1200);

  const demoMsg = (): Omit<Msg, "id"> => ({ from: "vita", text: booked ? "You're already booked; the team will call you. Anything else I can help with?" : "Happy to set that up. A demo is a 30-minute call built around your own hospital's workflow. Leave your details and the team calls you within one working day.", demo: !booked });

  const local = (q: string, topic?: Topic): Omit<Msg, "id"> => {
    const hit = topic ?? matchTopic(q);
    if (hit?.id === "demo") return demoMsg();
    if (hit) return { from: "vita", text: liveAnswer(hit, content), topic: hit, handoff: hit.id === "support" };
    return { from: "vita", text: "I don't have a ready answer for that one. The team can help: chat with them here, or reach them on WhatsApp or by phone.", handoff: true };
  };

  const ask = async (text: string, topic?: Topic) => {
    const q = text.trim();
    if (!q || typing) return;
    const mine: Msg = { id: ++idRef.current, from: "me", text: q };
    const history = [...msgs, mine];
    setMsgs(history);
    setDraft("");
    // Chips answer from the approved list straight away.
    if (topic) {
      setTyping(true);
      setTimeout(() => { setTyping(false); push(local(q, topic)); }, reduce ? 0 : 450);
      return;
    }
    setTyping(true);
    const started = Date.now();
    let m: Omit<Msg, "id"> | null = null;
    try {
      const res = await fetch("/api/vita", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          page: path,
          messages: history.filter((x) => x.text && !x.demo).map((x) => ({ role: x.from === "me" ? "user" : "assistant", text: x.text })),
        }),
      });
      const r = (await res.json().catch(() => null)) as { success?: boolean; limited?: boolean; data?: { reply: string; action: string; links: ALink[] } } | null;
      if (r?.success && r.data?.reply) {
        const d = r.data;
        m = { from: "vita", text: d.reply, links: d.links, handoff: d.action === "human", demo: d.action === "demo" && !booked };
      } else if (r?.limited) {
        m = { from: "vita", text: "You've asked a lot in a minute; give me a moment and ask again, or talk to the team.", handoff: true };
      }
    } catch { /* fall back below */ }
    const wait = Math.max(0, (reduce ? 0 : 500) - (Date.now() - started));
    setTimeout(() => { setTyping(false); push(m ?? local(q)); }, wait);
  };

  const toTeam = () => {
    setHandover(msgs.some((m) => m.from === "me") ? `Hi, I was chatting with Vita.\n${transcript()}` : "");
    setTeamMounted(true); setTeam(true);
  };

  const onBooked = (name: string, ok: boolean) => {
    setMsgs((xs) => xs.map((x) => (x.demo ? { ...x, demo: false } : x)));
    if (ok) {
      setBooked(true);
      push({ from: "vita", text: `Thank you, ${name}. Your demo request is in. The NexEagle team will call you within one working day, at the time you picked if they can. Anything you'd like me to answer meanwhile?` });
    } else {
      push({ from: "vita", text: "Sorry, that didn't go through. Please message the team on WhatsApp or call, and they'll set up the demo.", handoff: true });
    }
  };

  const lastVita = [...msgs].reverse().find((m) => m.from === "vita");
  const chips = (lastVita?.topic?.next?.length ? lastVita.topic.next : msgs.length <= 1 ? STARTERS : []).map(byId);

  return (
    <>
      {/* Team live chat, kept mounted once opened so the conversation survives switching back to Vita */}
      {teamMounted && (
        <Suspense fallback={null}>
          <LiveChat embedded visible={open && team} onBack={() => setTeam(false)} onUnread={setTeamUnread} prefill={handover} />
        </Suspense>
      )}

      {/* Launcher */}
      <AnimatePresence>
        {!open && (
          <motion.div initial={{ opacity: 0, y: 20, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ type: "spring", stiffness: 300, damping: 22, delay: 0.4 }} className="fixed bottom-[6rem] right-4 z-50 flex items-end gap-2 sm:right-6 lg:bottom-6">
            <AnimatePresence>
              {nudge && (
                <motion.button
                  initial={{ opacity: 0, x: 10, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => { setNudge(false); setOpen(true); }}
                  className="mb-2 hidden max-w-[230px] rounded-2xl rounded-br-md bg-white px-4 py-3 text-left text-sm text-[#0A1A2F] shadow-[0_16px_40px_-16px_rgba(10,26,47,0.45)] ring-1 ring-[#DFE4E8] sm:block"
                >
                  <span className="block font-semibold text-[#0A1A2F]">Questions about NexEagle?</span>
                  <span className="text-[#55626E]">Ask Vita in English or Hindi.</span>
                </motion.button>
              )}
            </AnimatePresence>
            <button
              onClick={() => { setNudge(false); if (teamUnread > 0) setTeam(true); setOpen(true); }}
              aria-label={teamUnread > 0 ? `The team replied: ${teamUnread} new message${teamUnread === 1 ? "" : "s"}. Open the chat` : "Ask Vita, NexEagle's AI assistant"}
              className="group relative flex h-16 items-center gap-2.5 rounded-full bg-[#0A1A2F] p-1.5 text-white shadow-[0_18px_40px_-14px_rgba(10,26,47,0.7)] ring-1 ring-white/10 transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#3CE0A0]/50 sm:pr-5"
            >
              <motion.span animate={reduce ? undefined : { rotate: [0, -8, 8, -4, 0] }} transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 5 }} className="relative block">
                <Image src="/assets/vita/avatar-present.webp" alt="" width={52} height={52} className="h-[52px] w-[52px] rounded-full ring-2 ring-[#3CE0A0]/60" />
                <span className="absolute bottom-0.5 right-0.5 h-3 w-3 rounded-full border-2 border-[#0A1A2F] bg-[#3CE0A0]" />
              </motion.span>
              <span className="hidden leading-tight sm:block"><span className="block text-[11px] font-medium !text-[#C5DDF5]">{teamUnread > 0 ? "NexEagle team" : "AI assistant"}</span><span className="block font-semibold !text-white">{teamUnread > 0 ? "New reply" : "Ask Vita"}</span></span>
              {teamUnread > 0 && (
                <span className="absolute -right-1 -top-1 flex h-6 min-w-[24px] items-center justify-center rounded-full border-2 border-white bg-red-500 px-1 text-xs font-bold text-white" aria-hidden="true">{teamUnread > 9 ? "9+" : teamUnread}</span>
              )}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Vita panel */}
      <AnimatePresence>
        {open && !team && (
          <motion.div
            role="dialog"
            aria-label="Vita, NexEagle's AI assistant"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-white sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[640px] sm:max-h-[calc(100vh-3rem)] sm:w-[400px] sm:rounded-[24px] sm:shadow-[0_30px_80px_-20px_rgba(10,26,47,0.5)] sm:ring-1 sm:ring-[#DFE4E8]"
          >
            {/* Header */}
            <div className="relative overflow-hidden bg-[#0A1A2F] px-4 pb-4 pt-4 text-white">
              <div aria-hidden className="pointer-events-none absolute -right-10 -top-16 h-44 w-44 rounded-full bg-[#0B6FCC]/40 blur-3xl" />
              <div aria-hidden className="pointer-events-none absolute -bottom-20 left-10 h-32 w-32 rounded-full bg-[#3CE0A0]/20 blur-3xl" />
              <div className="relative flex items-center gap-3">
                <span className="relative">
                  <Image src="/assets/vita/avatar-present.webp" alt="" width={46} height={46} className="h-[46px] w-[46px] rounded-full ring-2 ring-[#3CE0A0]/60" />
                  <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#0A1A2F] bg-[#3CE0A0]" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-lg font-semibold leading-tight !text-white">Vita</p>
                  <p className="flex items-center gap-1.5 text-xs !text-[#C5DDF5]"><Sparkles className="h-3.5 w-3.5 text-[#3CE0A0]" aria-hidden />AI assistant · English और हिंदी</p>
                </div>
                <button onClick={() => setOpen(false)} aria-label="Close" className={`grid h-9 w-9 place-items-center rounded-full text-white hover:bg-white/15 ${ring}`}>
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="relative mt-3 flex gap-2">
                <button onClick={() => ask("Book a demo", byId("demo"))} className={`inline-flex h-8 items-center gap-1.5 rounded-full bg-[#3CE0A0] px-3 text-xs font-semibold text-[#0A1A2F] ${ring}`}><CalendarCheck className="h-3.5 w-3.5" />Book a demo</button>
                <button onClick={toTeam} className={`inline-flex h-8 items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 text-xs font-semibold !text-white hover:bg-white/20 ${ring}`}><MessageCircle className="h-3.5 w-3.5" />Talk to a person</button>
              </div>
            </div>

            {teamUnread > 0 && (
              <button onClick={() => setTeam(true)} className="flex items-center justify-between gap-3 border-b border-[#DFE4E8] bg-[#EAF5EE] px-4 py-2.5 text-left text-sm font-semibold text-[#0A1A2F]">
                <span className="text-[#0A1A2F]">The team replied ({teamUnread > 9 ? "9+" : teamUnread} new)</span>
                <span className="inline-flex items-center gap-1.5 text-[#1B6B3A]"><MessageCircle className="h-4 w-4" />Open chat</span>
              </button>
            )}

            {/* Conversation */}
            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-[#F4F7FA] px-4 py-4" aria-live="polite">
              {msgs.map((m) => (
                <motion.div key={m.id} initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={m.from === "me" ? "flex justify-end" : "flex items-end gap-2"}>
                  {m.from === "vita" && <Image src="/assets/vita/avatar-present.webp" alt="" width={28} height={28} className="h-7 w-7 shrink-0 rounded-full" />}
                  <div className={m.from === "me" ? "max-w-[80%] rounded-2xl rounded-br-md bg-[#0B6FCC] px-3.5 py-2.5 text-[0.92rem] text-white" : "max-w-[86%] rounded-2xl rounded-bl-md bg-white px-3.5 py-2.5 text-[0.92rem] text-[#0A1A2F] shadow-[0_4px_14px_-8px_rgba(10,26,47,0.25)] ring-1 ring-[#E3E9EF]"}>
                    <p className={`whitespace-pre-line ${m.from === "me" ? "!text-white" : "text-[#0A1A2F]"}`}>{m.text}</p>
                    {(() => {
                      const links = m.links ?? (m.topic?.link ? [m.topic.link] : []);
                      return links.length > 0 ? (
                        <div className="mt-2 flex flex-wrap gap-2">
                          {links.map((l) => l.href.startsWith("http") ? (
                            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={`inline-flex rounded-full border border-[#C5DDF5] px-3 py-1.5 text-sm font-semibold text-[#0B6FCC] hover:bg-[#EAF3FC] ${ring}`}>{l.text}</a>
                          ) : (
                            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={`inline-flex rounded-full border border-[#C5DDF5] px-3 py-1.5 text-sm font-semibold text-[#0B6FCC] hover:bg-[#EAF3FC] ${ring}`}>{l.text}</Link>
                          ))}
                        </div>
                      ) : null;
                    })()}
                    {m.demo && <DemoCard onDone={onBooked} transcript={transcript()} />}
                    {m.handoff && (
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        <button onClick={toTeam} className={`inline-flex items-center gap-1.5 rounded-full bg-[#0A1A2F] px-3 py-1.5 text-sm font-semibold text-white ${ring}`}><MessageCircle className="h-4 w-4" /><span className="!text-white">Chat with the team</span></button>
                        <a href={WA(msgs.some((x) => x.from === "me") ? `Hi NexEagle, I was chatting with Vita: ${msgs.filter((x) => x.from === "me").slice(-1)[0]?.text ?? ""}` : "Hi NexEagle, I have a question.")} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center rounded-full bg-[#25d366] px-3 py-1.5 text-sm font-semibold text-[#073b1f] ${ring}`}>WhatsApp</a>
                        <a href={telHref(content.contact.phone)} className={`inline-flex items-center gap-1.5 rounded-full border border-[#B9C3CC] px-3 py-1.5 text-sm font-semibold text-[#0A1A2F] ${ring}`}><Phone className="h-3.5 w-3.5" />Call</a>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
              {typing && (
                <div className="flex items-end gap-2" aria-label="Vita is typing">
                  <Image src="/assets/vita/avatar-present.webp" alt="" width={28} height={28} className="h-7 w-7 rounded-full" />
                  <div className="flex gap-1 rounded-2xl rounded-bl-md bg-white px-3.5 py-3 ring-1 ring-[#E3E9EF]">
                    {[0, 1, 2].map((k) => (
                      <motion.span key={k} className="h-1.5 w-1.5 rounded-full bg-[#0B6FCC]/60" animate={reduce ? undefined : { y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: k * 0.12 }} />
                    ))}
                  </div>
                </div>
              )}
              {!typing && chips.length > 0 && (
                <div className="flex flex-wrap gap-2 pl-9 pt-1">
                  {chips.map((t) => (
                    <button key={t.id} onClick={() => ask(t.label, t)} className={`rounded-full border border-[#C5DDF5] bg-white px-3 py-1.5 text-sm font-medium text-[#0B6FCC] transition-colors hover:bg-[#EAF3FC] ${ring}`}>
                      {t.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Composer */}
            <form onSubmit={(e) => { e.preventDefault(); void ask(draft); }} className="flex items-center gap-2 border-t border-[#DFE4E8] bg-white p-3">
              <input
                ref={inputRef}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Ask in English or Hindi…"
                maxLength={500}
                aria-label="Your question"
                className="h-11 flex-1 rounded-full border border-[#C9D4DF] bg-[#F9FBFC] px-4 text-[0.95rem] text-[#0A1A2F] outline-none focus:border-[#0B6FCC] focus:bg-white focus:ring-4 focus:ring-[#0B6FCC]/15"
              />
              <button type="submit" disabled={!draft.trim() || typing} aria-label="Send" className={`grid h-11 w-11 place-items-center rounded-full bg-[#3CE0A0] text-[#0A1A2F] transition-opacity disabled:opacity-40 ${ring}`}>
                <ArrowUp className="h-5 w-5" />
              </button>
            </form>
            <p className="bg-white px-4 pb-3 text-[11px] leading-snug text-[#8A93A3]">Vita is an AI assistant and can make mistakes. It gives general information about NexEagle, not medical advice.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
