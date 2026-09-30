import { ArrowUpRight } from "lucide-react";

import centre1 from "../../assets/Centers of excellance/core-sports-surgery.png";
import centre2 from "../../assets/Centers of excellance/orthobiologics.png";
import centre3 from "../../assets/Centers of excellance/non-surgical-sports-medicine.png";
import centre4 from "../../assets/Centers of excellance/rehabilitation-performance.png";
import centre5 from "../../assets/Centers of excellance/diagnostics-imaging.png";

import "../../styles/centres.css";

const centres = [
  {
    id: 1,
    title: "Core Sports Medicine Surgery",
    shortTitle: "Core Surgery",
    description: "Advanced Arthroscopic Care",
    image: centre1,
    target: "core-sports-surgery",
    featured: true,
  },
  {
    id: 2,
    title: "Orthobiologics & Regenerative Therapies",
    shortTitle: "Orthobiologics",
    description: "Biologic Healing Solutions",
    image: centre2,
    target: "orthobiologics",
  },
  {
    id: 3,
    title: "Non-Surgical Sports Medicine",
    shortTitle: "Non-Surgical Care",
    description: "Advanced Sports Injury Care",
    image: centre3,
    target: "non-surgical-sports-medicine",
  },
  {
    id: 4,
    title: "Rehabilitation & Performance",
    shortTitle: "Rehabilitation",
    description: "Return-to-Sport Programmes",
    image: centre4,
    target: "rehabilitation",
  },
  {
    id: 5,
    title: "Diagnostics & Imaging",
    shortTitle: "Diagnostics",
    description: "Precision Musculoskeletal Diagnosis",
    image: centre5,
    target: "diagnostics",
  },
];

function CentresSection() {
  function scrollToSection(sectionId) {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <section className="centres-section" id="centres">
      <div className="centres-container">
        <div className="centres-showcase">
          <div className="centres-header">
            <div>
              <div className="centres-eyebrow">
                <span className="centres-eyebrow-line" />
                How care is organised
              </div>

              <h2>Centre of Excellence</h2>
            </div>

            <p>
              Integrated centres delivering specialist surgery,
              orthobiologics, rehabilitation, sports injury care and
              diagnostic excellence under one roof.
            </p>
          </div>

          <div className="centres-bento">
            {centres.map((centre) => (
              <article
                className={`centre-card${
                  centre.featured ? " centre-card--featured" : ""
                }`}
                key={centre.id}
              >
                <div className="centre-card-media">
                  <img
                    src={centre.image}
                    alt={centre.title}
                    className="centre-card-image"
                    loading="lazy"
                  />
                </div>

                <div className="centre-card-panel">
                  <p>{centre.description}</p>

                  <h3>
                    {centre.featured ? centre.title : centre.shortTitle}
                  </h3>

                  <button
                    type="button"
                    onClick={() => scrollToSection(centre.target)}
                    aria-label={`Explore ${centre.title}`}
                  >
                    Explore
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="centres-footer">
            <span />
            <p>
              Five specialised centres. One multidisciplinary team.
              Complete sports medicine care.
            </p>
            <span />
          </div>
        </div>
      </div>
    </section>
  );
}

export default CentresSection;