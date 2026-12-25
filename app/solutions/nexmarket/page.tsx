import type { Metadata } from "next";
import { BarChart3, Bot, Camera, ClipboardList, Globe, Inbox, LayoutGrid, MapPin, MessageCircle, PenLine, Star, Tent } from "lucide-react";
import ProductPage, { type ProductConfig } from "@/components/site/ProductPage";
import type { Step } from "@/lib/journeySteps";
import { LeadsDemo } from "@/components/site/ProductDemos";
import { pageMetadata } from "@/lib/cmsPageText";

const TITLE = "Hospital Marketing CRM and Lead Tracking | NexMarket by NexEagle";
const DESCRIPTION =
  "NexMarket is a marketing CRM for hospitals and clinics in India: enquiries from WhatsApp, Google, Facebook, Instagram, field agents and health camps in one place, followed until the patient arrives.";

const baseMetadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["hospital marketing software", "hospital CRM India", "healthcare lead management", "patient lead tracking", "hospital WhatsApp marketing", "clinic marketing CRM", "Google reviews for hospitals", "doctor marketing software"],
  alternates: { canonical: "/solutions/nexmarket" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/solutions/nexmarket", images: [{ url: "/og/home.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og/home.png"] },
};

// The title and description applied for this address in the CMS (Manage Website → Page text) replace the ones above.
export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/solutions/nexmarket", baseMetadata);
}

const NIGHT: Step = {
  agent: "NexMarket AI",
  avatar: "/assets/vita/avatar-coffee.webp",
  title: "A patient asks on WhatsApp late in the evening",
  body: "Someone clicks your Google ad and writes on WhatsApp after the desk has closed. NexMarket answers in the language they wrote in, asks for everything it needs in one message, and books only after they confirm.",
  inn: { title: "Comes in", items: ["WhatsApp message in Hindi", "Click from a Google ad", "After office hours"] },
  vita: { title: "AI does", items: ["Replies in Hindi", "Asks for the details at once", "Books after the patient confirms"] },
  out: { title: "Your team gets", items: ["Appointment in the OPD list", "Lead credited to the ad", "Chat saved for the desk"] },
};

const FIELD: Step = {
  agent: "NexMarket AI",
  avatar: "/assets/vita/avatar-think.webp",
  title: "A field agent comes back from the villages",
  body: "Your outreach team visits villages, chemists and health camps. Each contact they meet is entered in the Android app, in the agent's own language, and lands on the same board as the online enquiries.",
  inn: { title: "Comes in", items: ["Contacts from a village visit", "Voice notes from the agent", "Camp pre-bookings"] },
  vita: { title: "AI does", items: ["Turns notes into leads", "Sets follow-up reminders", "Spots repeat contacts"] },
  out: { title: "Your team gets", items: ["One list, online and offline", "Who to call back today", "Each agent's visits and leads"] },
};

const WEEK: Step = {
  agent: "NexMarket AI",
  avatar: "/assets/vita/avatar-present.webp",
  title: "The weekly report shows what brought patients in",
  body: "Ad spend, calls, messages and reviews from Google, Facebook, Instagram and WhatsApp sit next to the patients who actually came. You see the cost of each patient by channel, not only clicks.",
  inn: { title: "Comes in", items: ["Google and Meta ad results", "Leads from every channel", "Arrived and admitted patients"] },
  vita: { title: "AI does", items: ["Matches leads to channels", "Works out cost per patient", "Suggests what to change"] },
  out: { title: "Your team gets", items: ["Cost per patient by channel", "Plain-language summary", "Changes you approve"] },
};

const c: ProductConfig = {
  slug: "nexmarket",
  name: "NexMarket",
  category: "Hospital marketing CRM",
  dot: "bg-[#B5552B]",
  pose: { src: "/assets/vita/vita-present.webp", w: 753, h: 760, alt: "NexMarket AI presenting" },
  h1: "Every patient enquiry in one place, followed until the patient walks in",
  sub: "NexMarket brings in enquiries from WhatsApp, Google, Facebook, Instagram, your website, field agents and health camps, replies in the patient's own language, and shows which channel actually brings patients to your hospital.",
  points: ["Every channel on one board", "Hindi, Bengali, Urdu and English", "NMC checks before anything goes out"],
  agentTitle: "NexMarket AI",
  demo: <LeadsDemo />,
  modulesTitle: "Everything your marketing team needs to reach patients online",
  modulesIntro: "One place for every enquiry, every channel and every result, with AI doing the repetitive work and a person approving what goes out in public.",
  modules: [
    { Icon: ClipboardList, title: "Lead tracking", body: "Every enquiry is recorded with where it came from, and followed from first message to booked, arrived and admitted." },
    { Icon: Globe, title: "All platforms connected", body: "WhatsApp Business, Facebook and Instagram messages and lead forms, Google Business Profile, Search Console, Analytics, YouTube, Google Ads and your website forms." },
    { Icon: Inbox, title: "WhatsApp inbox and booking", body: "One shared inbox with templates and broadcasts. The assistant asks for the details in one go and books an appointment only after the patient confirms." },
    { Icon: Bot, title: "Automated AI replies and follow-ups", body: "Replies drafted in the language the patient wrote in, and follow-ups sent within limits you set, with quiet hours at night." },
    { Icon: Star, title: "Google reviews", body: "Every review in one list, with replies drafted in simple words for your team to approve." },
    { Icon: BarChart3, title: "Ad results to patients", body: "Spend, clicks and calls from Google and Meta campaigns next to the patients who came, so you see the cost of each patient." },
    { Icon: MapPin, title: "Field agent app", body: "An Android app in Hindi, Hinglish, English and Bengali for your outreach team: visits, contacts, voice notes and hoarding sites." },
    { Icon: Tent, title: "Health camps", body: "Online pre-booking for camps, camp leads on the same board, and a report of what patients came with." },
    { Icon: PenLine, title: "Website and SEO", body: "Pages and posts drafted around what people in your area search for, reviewed by the doctor before they go live." },
    { Icon: Camera, title: "Content studio", body: "The questions patients really ask, answered in Hindi, Bengali and Urdu, with a version for each platform, approved before posting." },
    { Icon: LayoutGrid, title: "Team board and chat", body: "Tasks, plans and team chat with calls, so marketing work is planned and tracked in the same place." },
    { Icon: MessageCircle, title: "Works with Claude", body: "A connector lets your team ask Claude to reply to enquiries, draft review replies and update pages, straight from a chat." },
  ],
  stepsTitle: "How NexMarket helps patients reach you",
  stepsIntro: "From the first message to the patient at your front desk, every step is on one record.",
  steps: [NIGHT, FIELD, WEEK],
  worksWith: [
    { name: "1HMS", href: "/solutions/1hms", line: "Appointments booked from a chat go straight to the hospital's OPD list" },
  ],
  faq: [
    { q: "What is NexMarket?", a: "NexMarket is a marketing CRM made for hospitals and clinics. It brings enquiries from every online and offline channel onto one board, helps your team reply quickly in the patient's language, and shows which channels bring patients to the hospital." },
    { q: "Which platforms does NexMarket connect to?", a: "WhatsApp Business, Facebook and Instagram (messages, lead forms and ad results), Google Business Profile, Search Console, Google Analytics, YouTube and Google Ads, as well as your website forms and the NexMarket field agent app." },
    { q: "Does the AI send messages on its own?", a: "It can reply to new enquiries and send follow-ups within limits you set, such as how many messages a person gets and quiet hours at night. Public content, such as posts, review replies and website pages, waits for a person to approve it." },
    { q: "Does NexMarket follow the NMC advertising guidelines?", a: "Every draft is checked for wording the NMC guidelines restrict, such as superlatives, promises of cure and patient testimonials, and the doctor approves public content before it goes out. Responsibility for what is published stays with the hospital." },
    { q: "Does NexMarket spend money on ads?", a: "No ad is changed without a person's approval. NexMarket reads the results of your Google and Meta campaigns and shows them next to the patients who came, and any change to a campaign or budget needs a named approver." },
    { q: "Who is NexMarket for?", a: "Hospitals, nursing homes, clinics and diagnostic centres that want more patients to find them online and want to know which marketing actually works. It is running at a hospital in Purnea, Bihar." },
    { q: "Which languages does it work in?", a: "Replies and content in Hindi, English, Bengali and Urdu, and the field agent app in Hindi, Hinglish, English and Bengali." },
  ],
  schema: {
    name: "NexEagle NexMarket",
    category: "Healthcare marketing CRM",
    description: DESCRIPTION,
  },
  analyticsTitle: "NexMarket - Hospital Marketing CRM | NexEagle",
};

export default function Page() {
  return <ProductPage c={c} />;
}
