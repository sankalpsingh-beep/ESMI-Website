import Navbar from "../components/layout/Navbar";
import HeroSection from "../components/sections/HeroSection";
import AboutSection from "../components/sections/AboutSection";
import CentresSection from "../components/sections/CentresSection";
import ServicesSection from "../components/sections/ServicesSection";
import DoctorsSection from "../components/sections/DoctorsSection";
import ReviewsSection from "../components/sections/ReviewsSection";
import FAQSection from "../components/sections/FAQSection";
import LocationSection from "../components/sections/LocationSection";
import FinalCTASection from "../components/sections/FinalCTASection";
import ESMIFooter from "../components/sections/ESMIFooter";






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
    </div>
  );
}

export default HomePage;