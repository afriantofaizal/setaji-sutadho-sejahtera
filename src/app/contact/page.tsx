import { Navbar01 } from "@/src/components/ui/shadcn-io/navbar-01";
import Footer from "@/src/components/footer";
import { ContactSection } from "@/src/sections/contact/contact-section";

export default function ContactPage() {
  return (
    <div className="min-h-screen w-full">
      <Navbar01 />
        <ContactSection />
      <Footer />
    </div>
  );
}