import Image from "next/image";

// A screenshot of the real product. Taken on NexEagle's development server with made-up demo patients
// (their names end in "(Demo)"); no real patient data is ever shown on this site.
export type Screen = { src: string; w: number; h: number; alt: string; caption: string; /** false when the screen shows no patients at all */ patients?: boolean };

export const screenTag = (s: Screen) => (s.patients === false ? "REAL SCREEN" : "REAL SCREEN · DEMO PATIENTS");
export const screenNote = (s: Screen) => (s.patients === false ? "Real screen." : "Real screen, demo patients.");

export const SCREENS = {
  opd: { src: "/assets/screens/1hms-opd-queue.webp", w: 1288, h: 827, alt: "The 1HMS appointment dashboard with today's OPD queue of five demo patients, their tokens, doctors and status", caption: "Today's OPD queue in 1HMS: tokens, doctors, vitals due and bills, live." },
  consult: { src: "/assets/screens/1hms-consultation.webp", w: 916, h: 467, alt: "A 1HMS consultation screen with the patient's details and the chief complaints sore throat and fever for 3 days", caption: "The doctor's consultation screen in 1HMS, with Type, Voice and Handwrite modes." },
  vitals: { src: "/assets/screens/1hms-vitals.webp", w: 578, h: 610, alt: "The 1HMS vitals panel with blood pressure, heart rate, temperature, oxygen saturation, height, weight and BMI", caption: "Vitals in 1HMS, recorded by the nurse before the doctor sees the patient." },
  doctorDekho: { src: "/assets/screens/doctor-dekho-search.webp", w: 1140, h: 690, alt: "Doctor Dekho's search page with a symptom typed in and Purnea, Bihar chosen as the place", caption: "Doctor Dekho: patients search by symptom, doctor or hospital near them.", patients: false },
  radDashboard: { src: "/assets/screens/1rad-dashboard.webp", w: 1316, h: 890, alt: "The 1Rad dashboard for a diagnostic centre: patients, money billed and collected, unpaid bills, reports waiting and tests by scan type", caption: "The 1Rad dashboard: patients, bills, collections and reports waiting, by scan type.", patients: false },
  radViewer: { src: "/assets/screens/1rad-viewer.webp", w: 1316, h: 914, alt: "The 1Rad image viewer showing a demo chest X-ray, with scroll, zoom, brightness, measure, arrow, keep and compare tools", caption: "The 1Rad viewer with a public sample chest X-ray. The name line is blurred." },
} satisfies Record<string, Screen>;

export default function RealScreen({ s, priority = false, sizes = "(min-width: 1024px) 720px, 100vw" }: { s: Screen; priority?: boolean; sizes?: string }) {
  return (
    <Image src={s.src} alt={s.alt} width={s.w} height={s.h} sizes={sizes} priority={priority} className="block h-auto w-full" />
  );
}
