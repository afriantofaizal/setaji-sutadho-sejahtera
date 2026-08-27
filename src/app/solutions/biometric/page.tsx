import { Navbar01 } from "@/src/components/ui/shadcn-io/navbar-01";
import Footer from "@/src/components/footer";
import { BiometricHeroSection } from "@/src/sections/solutions/biometrics/biometric-hero-solutions";
import { BiometricProductSolutions } from "@/src/sections/solutions/biometrics/biometric-product-solutions";

export default function BiometricPage() {
  return (
    <div className="min-h-screen w-full">
      <Navbar01 />
        <BiometricHeroSection />
        <BiometricProductSolutions />
      <Footer />
    </div>
  );
}