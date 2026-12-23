import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ConsentBanner from "@/components/ConsentBanner";
import MobileCtaBar from "@/components/MobileCtaBar";
import VitaSupport from "@/components/VitaSupport";
import Spotlight from "@/components/site/Spotlight";
import ClickTracker from "@/components/site/ClickTracker";

// Every route on this site is a corporate/B2B page, so they all share the same Navbar + Footer.
// (The patient portal, which used to swap in its own chrome by pathname here, is a separate app.)
import { getSiteContent } from "@/lib/siteContent";

export default async function LayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`main-site-wrapper${(await getSiteContent()).notice.on ? " has-notice" : ""}`}>
      <Navbar />
      {children}
      <Footer />
      <MobileCtaBar />
      <ConsentBanner />
      <VitaSupport />
      <Spotlight />
      <ClickTracker />
    </div>
  );
}
