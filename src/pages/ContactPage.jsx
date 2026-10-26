import Navbar from "../components/layout/Navbar";
import ContactSection from "../components/sections/ContactSection";
import ESMIFooter from "../components/sections/ESMIFooter";

function ContactPage() {
  return (
    <div className="contact-page">
      <Navbar />
      <main>
        <ContactSection />
      </main>
      <ESMIFooter />
    </div>
  );
}

export default ContactPage;
