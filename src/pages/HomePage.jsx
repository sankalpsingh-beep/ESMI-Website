import Navbar from "../components/layout/Navbar";
import HeroSection from "../components/sections/HeroSection";
import AboutSection from "../components/sections/AboutSection";
import CentresSection from "../components/sections/CentresSection";
import ServicesSection from "../components/sections/ServicesSection";
import DoctorsSection from "../components/sections/DoctorsSection";
import ReviewsSection from "../components/sections/ReviewsSection";
import FAQSection from "../components/sections/FaqSection";
import LocationSection from "../components/sections/LocationSection";
import FinalCTASection from "../components/sections/FinalCTASection";
import ESMIFooter from "../components/sections/ESMIFooter";
import { MessageCircle, Phone } from "lucide-react";
import "../styles/home.css";






function HomePage() {
  return (
    <div id="home">
      <Navbar />

     <main>
  <HeroSection />
  <AboutSection />
  <CentresSection />
  <ServicesSection />
      <DoctorsSection />
      <ReviewsSection />
<FAQSection />
<LocationSection />
   <FinalCTASection />
    <ESMIFooter />

      

       



        
      </main>

      <a
        className="home-floating-call"
        href="tel:+916362496493"
        aria-label="Call ESMI at 63624 96493"
        title="Call ESMI"
      >
        <Phone size={20} aria-hidden="true" />
        <span>Call ESMI</span>
      </a>
      <a
        className="home-floating-whatsapp"
        href="https://wa.me/916362496493"
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp ESMI"
        title="WhatsApp ESMI"
      >
        <MessageCircle size={20} aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}

export default HomePage;
