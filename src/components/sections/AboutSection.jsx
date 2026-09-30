import {
  Activity,
  ArrowUpRight,
  HeartPulse,
  Star,
  Users,
} from "lucide-react";

import aboutBackground from "../../assets/Home/Hero/Untitled design (4).png";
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
  "Advanced Arthroscopy",
  "Joint Preservation",
  "Orthobiologics",
  "Sports Rehabilitation",
];

function AboutSection() {
  function scrollToCentres() {
    document.getElementById("centres")?.scrollIntoView({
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
            alt="ESMI sports medicine and rehabilitation"
            className="about-background-image"
          />

          <div className="about-background-overlay" />

          {/* Main floating glass panel */}

          <div className="about-glass-content">
            <div className="about-label">
              <span className="about-label-dot" />
              About ESMI
            </div>

            <h2 className="about-title">
              Sports Medicine.
              <br />
              Joint Preservation.
              <br />
              <span>Stronger Recovery.</span>
            </h2>

            <p className="about-introduction">
              ESMI is a dedicated Centre of Excellence for Sports
              Medicine, Arthroscopy, Orthobiologics and Athletic
              Rehabilitation at Excelcare Hospital, Banashankari.
            </p>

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
              onClick={scrollToCentres}
            >
              Explore Our Expertise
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