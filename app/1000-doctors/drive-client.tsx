"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

// The drive's form, its thank-you, and the phone's Join bar. The form sends the campaign tag (1000-doctors, also when
// the visitor came without tags) and the link's code from utm_content, so the CMS counts the doctor as a join from
// that post. The CMS checks every field again.

const CAMPAIGN = "1000-doctors";
const STATES = [
  "Bihar", "Jharkhand", "West Bengal", "Uttar Pradesh", "Odisha", "Assam", "Delhi", "Madhya Pradesh", "Rajasthan", "Maharashtra",
  "Gujarat", "Karnataka", "Tamil Nadu", "Telangana", "Andhra Pradesh", "Kerala", "Punjab", "Haryana", "Chhattisgarh", "Uttarakhand",
  "Himachal Pradesh", "Jammu and Kashmir", "Goa", "Tripura", "Meghalaya", "Manipur", "Nagaland", "Mizoram", "Arunachal Pradesh", "Sikkim", "Other",
];
const field = "h-12 w-full min-w-0 rounded-[4px] border border-[#C9C2B4] bg-white px-3.5 text-base text-[#12203A] outline-none transition-colors placeholder:text-[#8A93A3] focus:border-[#0E7A70] focus:ring-4 focus:ring-[#0E7A70]/15";
const label = "flex flex-col gap-1.5 text-sm font-medium text-[#12203A]";

/** The link's code (LI-0111) from utm_content, in the CMS's shape. */
export function driveCode(search: string): string | null {
  const c = (new URLSearchParams(search).get("utm_content") ?? "").trim().toUpperCase();
  return /^[A-Z]{2}-[A-Z0-9]{2,8}$/.test(c) ? c : null;
}

/** The marketing number with "JOIN <code>" typed. */
export function joinLink(waNumber: string | null, code: string | null): string | null {
  return waNumber ? `https://wa.me/${waNumber}?text=${encodeURIComponent(code ? `JOIN ${code}` : "JOIN")}` : null;
}

function useCode() {
  const [code, setCode] = useState<string | null>(null);
  useEffect(() => { setCode(driveCode(window.location.search)); }, []);
  return code;
}

const WaIcon = ({ color }: { color: string }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round"><path d="M4 20 L5.3 16.2 A8 8 0 1 1 8 18.8 Z" /></svg>
);

export default function DriveForm({ waNumber }: { waNumber: string | null }) {
  const [form, setForm] = useState({ name: "", phone: "", specialty: "", city: "", state: STATES[0], clinic: "", website: "" });
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const code = useCode();
  const wa = joinLink(waNumber, code);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    const q = new URLSearchParams(window.location.search);
    try {
      const r = await fetch("/api/demo-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name, phone: form.phone, organisation: form.clinic || undefined, city: form.city || undefined, state: form.state,
          message: form.specialty ? `Specialty: ${form.specialty}` : undefined, page: "1,000-doctor drive", landingPage: window.location.pathname,
          utmSource: q.get("utm_source") ?? undefined, utmMedium: q.get("utm_medium") ?? undefined, utmCampaign: CAMPAIGN,
          utmTerm: q.get("utm_term") ?? undefined, utmContent: code ?? undefined,
          gclid: q.get("gclid") ?? undefined, gbraid: q.get("gbraid") ?? undefined, wbraid: q.get("wbraid") ?? undefined,
          website: form.website || undefined,
        }),
      });
      if (!r.ok) throw new Error();
      setState("sent");
      trackEvent("drive_join", { via: "form", code: code ?? "none" });
    } catch {
      setState("error");
    }
  };

  if (state === "sent") {
    const first = form.name.trim().split(/\s+/).filter((w) => !/^dr\.?$/i.test(w))[0];
    return (
      <div id="join" role="status" className="flex flex-col gap-5 rounded-lg border border-[#12203A] bg-white p-6 sm:p-7">
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-[#0E7A70] text-white"><Check className="h-8 w-8" strokeWidth={3} /></span>
          <h2 className="font-display text-[2rem] font-medium leading-tight text-[#12203A]">Thank you{first ? `, Dr ${first}` : ""}</h2>
          <p className="text-[#3D4A5F]">You are on the list. We will call you on {form.phone} to set up your clinic.</p>
        </div>
        <div className="rounded-lg border border-[#D9D4CA] px-5 py-3">
          <p className="mb-1 font-mono text-xs uppercase tracking-[0.04em] text-[#0E7A70]">What happens next</p>
          {[
            ["Your details reached our team", true],
            ["A short call about your clinic", false],
            ["Your Doctor Dekho page goes up, free for life", false],
          ].map(([t, done], i) => (
            <div key={t as string} className={`flex items-start gap-3 py-2.5 text-[0.95rem] ${i < 2 ? "border-b border-[#ECE8DF]" : ""}`}>
              {done ? <Check className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#0E7A70]" strokeWidth={2.5} aria-label="Done" />
                : <span aria-hidden="true" className="mt-0.5 h-[18px] w-[18px] shrink-0 rounded-full border-2 border-[#C9C2B4]" />}
              <span>{t}</span>
            </div>
          ))}
        </div>
        {wa && (
          <a href={wa} target="_blank" rel="noopener noreferrer" className="flex h-[3.25rem] items-center justify-center gap-2.5 rounded-[4px] bg-[#1E9E55] font-semibold !text-white">
            <WaIcon color="#FFFFFF" />Message us on WhatsApp
          </a>
        )}
        <p className="text-center text-sm text-[#5A6578]">Know another doctor? Share this page with them.</p>
      </div>
    );
  }

  return (
    <form id="join" onSubmit={submit} aria-labelledby="form-title" className="flex flex-col gap-4 rounded-lg border border-[#12203A] bg-white p-6 sm:p-7">
      <div className="flex flex-col gap-1.5">
        <h2 id="form-title" className="font-display text-[1.9rem] font-medium leading-tight text-[#12203A]">Join the drive</h2>
        <p className="text-sm text-[#5A6578]">Takes a minute. We call you to set up your clinic.</p>
      </div>
      <label className={label}>Your name<input required className={field} value={form.name} onChange={set("name")} autoComplete="name" placeholder="Dr " /></label>
      <label className={label}>Phone / WhatsApp<input required type="tel" inputMode="tel" className={field} value={form.phone} onChange={set("phone")} autoComplete="tel" placeholder="+91" /></label>
      <div className="grid grid-cols-2 gap-3">
        <label className={label}>Specialty<input className={field} value={form.specialty} onChange={set("specialty")} placeholder="General physician" /></label>
        <label className={label}>City or town<input required className={field} value={form.city} onChange={set("city")} autoComplete="address-level2" placeholder="Purnea" /></label>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <label className={label}>State<select className={field} value={form.state} onChange={set("state")}>{STATES.map((s) => <option key={s}>{s}</option>)}</select></label>
        <label className={label}>Clinic<input className={field} value={form.clinic} onChange={set("clinic")} autoComplete="organization" placeholder="Optional" /></label>
      </div>
      {/* Hidden from people; bots fill it and the CMS drops the message. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={form.website} onChange={set("website")} />
      {state === "error" && <p role="alert" className="rounded-md bg-[#FEF3F2] px-4 py-3 text-sm text-[#B42318]">That didn&apos;t send. Please try again{wa ? ", or write JOIN on WhatsApp" : ""}.</p>}
      <button type="submit" disabled={state === "sending"} className="h-[3.25rem] rounded-[4px] bg-[#12203A] font-semibold text-white transition-colors hover:bg-[#1D3050] disabled:opacity-60">
        {state === "sending" ? "Sending…" : "Join the drive"}
      </button>
      {wa && (
        <>
          <div className="flex items-center gap-3 text-[0.8rem] text-[#5A6578]"><span className="h-px flex-1 bg-[#E5E0D6]" />or<span className="h-px flex-1 bg-[#E5E0D6]" /></div>
          <a href={wa} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("drive_join", { via: "whatsapp", code: code ?? "none" })}
            className="flex h-[3.25rem] items-center justify-center gap-2.5 rounded-[4px] border border-[#1E9E55] font-semibold !text-[#0B5E31] hover:bg-[#EAF7EF]">
            <WaIcon color="#1E9E55" />Write JOIN on WhatsApp
          </a>
        </>
      )}
      <p className="text-[0.8rem] leading-relaxed text-[#5A6578]">We use these details only to contact you about joining NexEagle.</p>
    </form>
  );
}

/** Phones and tablets: Join and WhatsApp JOIN always one tap away. */
export function JoinBar({ waNumber }: { waNumber: string | null }) {
  const code = useCode();
  const wa = joinLink(waNumber, code);
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#D9D4CA] bg-[#F5F3EE]/95 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur lg:hidden">
      <div className={`mx-auto grid max-w-md gap-2.5 ${wa ? "grid-cols-2" : "grid-cols-1"}`}>
        <a href="#join" className="flex h-12 items-center justify-center rounded-[4px] bg-[#12203A] font-semibold !text-white">Join</a>
        {wa && (
          <a href={wa} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("drive_join", { via: "whatsapp", code: code ?? "none" })}
            className="flex h-12 items-center justify-center rounded-[4px] border border-[#1E9E55] font-semibold !text-[#0B5E31]">WhatsApp JOIN</a>
        )}
      </div>
    </div>
  );
}
