import {
  Activity,
  ArrowUpRight,
  HeartPulse,
  Star,
  Users,
} from "lucide-react";

import aboutBackground from "../../assets/Home/Hero/esmi-about-reception.webp";
import "../../styles/about.css";

const statistics = [
  {
    id: 1,
    number: "5+",
    label: "Expert Team Members",
    icon: Users,
  },
  {
    id: 2,
    number: "20+",
    label: "Advanced Sports Surgeries",
    icon: Activity,
  },
  {
    id: 3,
    number: "300+",
    label: "Positive Patient Reviews",
    icon: Star,
  },
  {
    id: 4,
    number: "75K+",
    label: "Lives Touched & Healed",
    icon: HeartPulse,
  },
];

const expertise = [
  "Arthroscopy",
  "Joint Preservation",
  "Orthobiologics",
  "Sports Rehabilitation",
];

function AboutSection() {
  function scrollToTeam() {
    document.getElementById("team")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <div className="about-showcase">
          {/* Full background image */}

          <img
            src={aboutBackground}
            alt="Illustrative reception interior with a sports medicine institute sign"
            className="about-background-image"
          />

          <div className="about-background-overlay" />

          {/* Main floating glass panel */}

          <div className="about-glass-content">
            <div className="about-label">
              <span className="about-label-dot" />
              About ESMI
            </div>

            <div className="about-parent-brand" aria-label="Excelcare Hospital">
              <img src="/images/services/core-surgery/esmi-excelcare-sports-medicine-logo.png" alt="Excelcare Hospital and ESMI logo" />
              <span>Excelcare Hospital</span>
              <span className="about-nabh-mark">NABH Accredited</span>
            </div>

            <h2 className="about-title">
              Repair. Rejuvenate. Recover.
            </h2>

            <p className="about-introduction">
              ESMI is the sports medicine unit of Excelcare Hospital, a 100-bed
              NABH-accredited hospital in Banashankari, Bengaluru. Surgeons,
              sports physiotherapists and a sports scientist work as one team,
              from your first consultation to your return to play.
            </p>

            <p className="about-pillars-label">Our three pillars</p>
            <div className="about-pillars" aria-label="ESMI care pillars">
              <span>Prepare</span>
              <span>Perform</span>
              <span>Recover</span>
            </div>

            <p className="about-description">
              Led by{" "}
              <strong>Dr. Akshay Dhanda</strong> and{" "}
              <strong>Dr. Barath Suresh</strong>, our team combines
              minimally invasive surgery, regenerative therapies and
              performance-focused rehabilitation under one roof.
            </p>

            <div className="about-expertise">
              {expertise.map((item) => (
                <div className="about-expertise-item" key={item}>
                  <span className="about-expertise-check">
                    ✓
                  </span>

                  <span>{item}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="about-button"
              onClick={scrollToTeam}
            >
              Meet the team
              <ArrowUpRight size={17} />
            </button>
          </div>

          {/* Glass statistics strip */}

          <div className="about-statistics-glass">
            {statistics.map((statistic) => {
              const Icon = statistic.icon;

              return (
                <article
                  className="about-stat-card"
                  key={statistic.id}
                >
                  <div className="about-stat-icon">
                    <Icon size={20} strokeWidth={1.8} />
                  </div>

                  <div className="about-stat-information">
                    <strong>{statistic.number}</strong>
                    <p>{statistic.label}</p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Decorative institute name */}

          <div className="about-institute-name">
            ESMI · Excelcare Sports Medicine Institute
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
