import { Navbar01 } from "@/src/components/ui/shadcn-io/navbar-01";
import Footer from "@/src/components/footer";
import LicenseVerification from "@/src/sections/verifications/verification-section";


export default function ContactPage() {
  return (
    <div className="min-h-screen w-full">
      <Navbar01 />
        <LicenseVerification />
      <Footer />
    </div>
  );
}