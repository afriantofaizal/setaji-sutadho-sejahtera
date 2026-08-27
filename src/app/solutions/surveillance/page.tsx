import { Navbar01 } from "@/src/components/ui/shadcn-io/navbar-01";
import Footer from "@/src/components/footer";
import { SurveillanceHeroSection } from "@/src/sections/solutions/surveillance/surveillance-hero-section";
import { SurveillanceProductSolutions } from "@/src/sections/solutions/surveillance/surveillance-product-solutions";

export default function SurveillancePage() {
  return (
    <div className="min-h-screen w-full">
      <Navbar01 />
        <SurveillanceHeroSection />
        <SurveillanceProductSolutions />
      <Footer />
    </div>
  );
}