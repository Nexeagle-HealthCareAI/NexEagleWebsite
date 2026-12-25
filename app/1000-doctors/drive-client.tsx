"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

// The drive's form. It sends the campaign tag (1000-doctors, also when the visitor came without tags) and the link's
// code from utm_content, so the CMS counts the doctor as a join from that post. The CMS checks every field again.

const CAMPAIGN = "1000-doctors";
const STATES = [
  "Bihar", "Jharkhand", "West Bengal", "Uttar Pradesh", "Odisha", "Assam", "Delhi", "Madhya Pradesh", "Rajasthan", "Maharashtra",
  "Gujarat", "Karnataka", "Tamil Nadu", "Telangana", "Andhra Pradesh", "Kerala", "Punjab", "Haryana", "Chhattisgarh", "Uttarakhand",
  "Himachal Pradesh", "Jammu and Kashmir", "Goa", "Tripura", "Meghalaya", "Manipur", "Nagaland", "Mizoram", "Arunachal Pradesh", "Sikkim", "Other",
];
const field = "h-12 w-full rounded-[4px] border border-[#C9C2B4] bg-white px-4 text-[0.98rem] text-[#12203A] outline-none transition-colors placeholder:text-[#8A93A3] focus:border-[#0E7A70] focus:ring-4 focus:ring-[#0E7A70]/15";

/** The link's code (LI-0111) from utm_content, when it looks like one. */
export function driveCode(search: string): string | null {
  const c = (new URLSearchParams(search).get("utm_content") ?? "").trim().toUpperCase();
  return /^[A-Z]{2}-[A-Z0-9]{2,8}$/.test(c) ? c : null;
}

export default function DriveClient({ waNumber }: { waNumber: string | null }) {
  const [form, setForm] = useState({ name: "", phone: "", specialty: "", clinic: "", city: "", state: STATES[0], email: "", website: "" });
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [code, setCode] = useState<string | null>(null);
  useEffect(() => { setCode(driveCode(window.location.search)); }, []);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const waLink = waNumber ? `https://wa.me/${waNumber}?text=${encodeURIComponent(code ? `JOIN ${code}` : "JOIN")}` : null;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    const q = new URLSearchParams(window.location.search);
    try {
      const r = await fetch("/api/demo-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name, phone: form.phone, email: form.email || undefined, organisation: form.clinic || undefined, city: form.city || undefined, state: form.state,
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

  return (
    <div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-10">
      <div className="lg:col-span-5">
        <p className="font-mono text-[0.8rem] uppercase tracking-[0.04em] text-[#0E7A70]">03 · Join</p>
        <h2 className="mt-3 font-display text-[2.1rem] font-medium leading-[1.08] text-[#12203A] sm:text-[2.75rem]">Leave your details</h2>
        <p className="mt-4 max-w-md text-[1.05rem] leading-relaxed text-[#3D4A5F]">We call you to set up your Doctor Dekho page, and show you 1HMS if you would like to see it.</p>
        {waLink && (
          <a href={waLink} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("drive_join", { via: "whatsapp", code: code ?? "none" })}
            className="mt-7 inline-flex h-12 items-center rounded-[4px] bg-[#25d366] px-6 font-semibold text-[#073b1f]">
            Or write JOIN on WhatsApp
          </a>
        )}
      </div>
      <div className="border-t border-[#12203A] pt-6 lg:col-span-7">
        {state === "sent" ? (
          <div className="py-10 text-center" role="status">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#0E7A70] text-white"><Check className="h-8 w-8" strokeWidth={3} /></span>
            <h3 className="mt-6 font-display text-3xl font-medium text-[#12203A]">Thank you, {form.name.split(" ")[0] || "Doctor"}.</h3>
            <p className="mx-auto mt-3 max-w-md text-[#3D4A5F]">You are on the list. We will call you on {form.phone} to set up your clinic.</p>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block"><span className="mb-1.5 block text-sm font-medium text-[#12203A]">Your name</span><input required className={field} value={form.name} onChange={set("name")} autoComplete="name" placeholder="Dr " /></label>
              <label className="block"><span className="mb-1.5 block text-sm font-medium text-[#12203A]">Phone / WhatsApp</span><input required type="tel" className={field} value={form.phone} onChange={set("phone")} autoComplete="tel" placeholder="+91" /></label>
              <label className="block"><span className="mb-1.5 block text-sm font-medium text-[#12203A]">Specialty</span><input className={field} value={form.specialty} onChange={set("specialty")} placeholder="General physician" /></label>
              <label className="block"><span className="mb-1.5 block text-sm font-medium text-[#12203A]">Clinic or hospital</span><input className={field} value={form.clinic} onChange={set("clinic")} autoComplete="organization" /></label>
              <label className="block"><span className="mb-1.5 block text-sm font-medium text-[#12203A]">City or town</span><input required className={field} value={form.city} onChange={set("city")} autoComplete="address-level2" /></label>
              <label className="block"><span className="mb-1.5 block text-sm font-medium text-[#12203A]">State</span>
                <select className={field} value={form.state} onChange={set("state")}>{STATES.map((s) => <option key={s}>{s}</option>)}</select>
              </label>
              <label className="block sm:col-span-2"><span className="mb-1.5 block text-sm font-medium text-[#12203A]">Email <span className="font-normal text-[#8A93A3]">(optional)</span></span><input type="email" className={field} value={form.email} onChange={set("email")} autoComplete="email" /></label>
            </div>
            {/* Hidden from people; bots fill it and the CMS drops the message. */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={form.website} onChange={set("website")} />
            {state === "error" && <p className="rounded-md bg-[#ECE8DF] px-4 py-3 text-sm text-rose-700">That didn&apos;t send. Please try again{waLink ? ", or write JOIN on WhatsApp" : ""}.</p>}
            <button type="submit" disabled={state === "sending"} className="h-[3.25rem] w-full rounded-[4px] bg-[#12203A] font-semibold text-white transition-colors hover:bg-[#1D3050] disabled:opacity-60">
              {state === "sending" ? "Sending…" : "Join the drive"}
            </button>
            <p className="text-center text-xs text-[#5A6578]">We use these details only to contact you about joining NexEagle.</p>
          </form>
        )}
      </div>
    </div>
  );
}
