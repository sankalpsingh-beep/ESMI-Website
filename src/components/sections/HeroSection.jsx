import heroImage from "../../assets/Home/Hero/1.webp";
import "../../styles/hero.css";

function HeroSection() {
  function scrollToSection(sectionId) {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <section className="hero-slider" id="home" aria-label="Sports medicine">
      <div className="hero-slide">
        <div className="hero-background">
          <img
            src={heroImage}
            alt="Illustrative sports medicine and rehabilitation scene"
            className="hero-image"
            fetchPriority="high"
          />
          <div className="hero-image-overlay" />
        </div>

        <div className="hero-content">
          <div className="hero-content-inner">
            <p className="hero-eyebrow">Excelcare Sports Medicine Institute</p>
            <h1>Sports medicine for every body.</h1>
            <p className="hero-description">
              Arthroscopic surgery, regenerative therapies and sports
              rehabilitation in one place, at Excelcare Hospital, Banashankari.
            </p>

            <div className="hero-actions">
              <button
                type="button"
                className="hero-primary-button"
                onClick={() => scrollToSection("contact")}
              >
                Book a consultation
              </button>
              <button
                type="button"
                className="hero-secondary-button"
                onClick={() => scrollToSection("core-surgery")}
              >
                See what we treat
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
