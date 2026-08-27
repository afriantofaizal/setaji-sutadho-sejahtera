import { Navbar01 } from "@/src/components/ui/shadcn-io/navbar-01";
import Footer from "@/src/components/footer";
import Hero from "@/src/sections/home/hero-section";
import FeaturesSection from "@/src/sections/home/features-section";
import { AboutValuesSection } from "@/src/sections/global/about-values-section";
import { ContactCtaSection } from "../sections/global/contact-cta-section";
import { CtaLicenseVerification } from "../sections/home/cta-license-verification";

export default function Home() {
  return (
    <div className="min-h-screen w-full">
      <Navbar01 />
      <Hero />
      <FeaturesSection />
      <AboutValuesSection />
      <ContactCtaSection />
      <CtaLicenseVerification />
      <Footer />
    </div>
  );
}
