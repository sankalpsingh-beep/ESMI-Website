import { useState } from "react";
import {
  ArrowRight,
  Droplet,
  Bone,
  Sparkles,
  Waves,
  Syringe,
  Layers,
  ChevronDown,
  CircleCheck,
  ArrowRightCircle,
} from "lucide-react";

import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import "../../styles/center of excellence/Orthobiologics.css";

const heroImage = "/images/esmi-orthobiologics.png";
const heroBackground = "/images/OrthobiologicsHERO.png";

const introPoints = [
  {
    title: "Advanced Orthobiologics & Regenerative Therapies for Natural Healing",
    text: "Orthobiologics and regenerative therapies use your body's natural healing potential to repair damaged tissues, reduce pain, and improve joint function. At ESMI, we offer advanced treatments including PRP, BMAC, Stem Cell Therapy, Hyaluronic Acid injections, and Prolotherapy to support recovery from sports injuries, tendon disorders, cartilage damage, and early osteoarthritis.",
  },
  {
    title: "Personalised Regenerative Treatments for Joint Preservation and Recovery",
    text: "Not every orthopaedic condition requires surgery. Our regenerative medicine treatments are designed to stimulate natural tissue healing, reduce inflammation, and delay disease progression, with individualised treatment plans built on evidence-based biologic therapies.",
  },
  {
    title: "Innovative Biologic Therapies for Better Healing and Long-Term Outcomes",
    text: "Biologic therapies such as PRP and BMAC may also be used alongside procedures like rotator cuff repair, meniscus repair, and cartilage restoration to support tissue healing and optimise recovery, with less pain, improved function and greater confidence.",
  },
];

const treatments = [
  {
    icon: Droplet,
    key: "prp",
    title: "Platelet-Rich Plasma (PRP) Therapy",
    subtitle: "Natural healing therapy using your body's own growth factors",
    points: [
      "PRP injections for tendon and ligament injuries",
      "PRP treatment for early osteoarthritis",
      "PRP-assisted recovery after sports injuries",
      "PRP therapy for muscle injuries",
    ],
  },
  {
    icon: Bone,
    key: "bmac",
    title: "Bone Marrow Aspirate Concentrate (BMAC)",
    subtitle: "Advanced regenerative treatment promoting cartilage and tissue healing",
    points: [
      "BMAC for cartilage lesions",
      "BMAC therapy for refractory tendinopathy",
      "Autologous bone marrow concentrate injections",
      "Regenerative treatment for difficult-to-heal injuries",
    ],
  },
  {
    icon: Sparkles,
    key: "stem-cell",
    title: "Stem Cell Therapy",
    subtitle: "Regenerative medicine supporting tissue repair and joint preservation",
    points: [
      "Allogeneic stem cell therapy",
      "Autologous stem cell therapy",
      "Stem cell treatment for cartilage damage",
      "Stem cell treatment for tendon disorders",
      "Stem cell therapy for osteoarthritis",
    ],
  },
  {
    icon: Waves,
    key: "viscosupplementation",
    title: "Hyaluronic Acid / Viscosupplementation",
    subtitle: "Joint lubrication therapy reducing pain and improving smooth movement",
    points: [
      "Knee viscosupplementation injections",
      "Hip joint lubrication therapy",
      "Shoulder hyaluronic acid injections",
      "Ankle viscosupplementation treatment",
      "Early osteoarthritis management",
    ],
  },
  {
    icon: Syringe,
    key: "prolotherapy",
    title: "Prolotherapy",
    subtitle: "Targeted injections strengthening weakened ligaments and chronic tendon injuries",
    points: [
      "Prolotherapy for ligament laxity",
      "Joint stabilization injections",
      "Chronic tendon pain treatment",
      "Non-surgical regenerative pain management",
    ],
  },
  {
    icon: Layers,
    key: "biologic-augmented",
    title: "Biologic-Augmented Surgery",
    subtitle: "Combining regenerative medicine with surgery for enhanced healing outcomes",
    points: [
      "PRP-assisted rotator cuff repair",
      "BMAC-enhanced meniscus repair",
      "Biologic-assisted cartilage restoration",
      "Regenerative support during arthroscopic surgery",
      "Advanced biologic healing techniques",
    ],
  },
];

const VISIBLE_COUNT = 4;

function scrollToSection(sectionId) {
  document.getElementById(sectionId)?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}

function Orthobiologics() {
  const [expanded, setExpanded] = useState({});
  const [activeIntro, setActiveIntro] = useState(0);

  const toggleExpanded = (key) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <>
      <Navbar />

      <main className="orthobio-page">
        <section className="orthobio-hero" aria-labelledby="orthobio-title" style={{ "--orthobio-hero-image": `url("${heroBackground}")` }}>
          <div className="orthobio-hero__glow orthobio-hero__glow--one" />
          <div className="orthobio-hero__glow orthobio-hero__glow--two" />

          <div className="orthobio-shell orthobio-hero__grid">
            <div className="orthobio-hero__content">
              <p className="orthobio-kicker">Center of Excellence</p>
              <h1 id="orthobio-title">
                Orthobiologics &amp;
                <span> Regenerative Therapies.</span>
              </h1>
              <p className="orthobio-hero__lead">
                Innovative regenerative treatments promoting natural healing,
                tissue repair and joint preservation.
              </p>

              <div className="orthobio-hero__actions">
              <a
                  href="/appointment"
                  type="button"
                  className="orthobio-button orthobio-button--gold"
                >
                  Book an Appointment
                  <ArrowRight size={19} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className="orthobio-button orthobio-button--outline"
                  onClick={() => scrollToSection("orthobio-treatments")}
                >
                  Explore Treatments
                </button>
              </div>
            </div>

            
          </div>
        </section>

        <section className="orthobio-intro" aria-labelledby="orthobio-intro-title">
          <div className="orthobio-shell">
            <div className="orthobio-section-heading">
              <p className="orthobio-kicker orthobio-kicker--teal">Why regenerative medicine</p>
              <h2 id="orthobio-intro-title">Healing supported by your body's own biology.</h2>
            </div>

            <div className="orthobio-intro__experience">
              <div className="orthobio-intro__tabs" role="tablist" aria-label="Why regenerative medicine topics">
                {introPoints.map((point, index) => (
                  <button key={point.title} id={`orthobio-tab-${index}`} type="button" role="tab" className={`orthobio-intro__tab${activeIntro === index ? " is-active" : ""}`} aria-selected={activeIntro === index} aria-controls="orthobio-feature-panel" tabIndex={activeIntro === index ? 0 : -1} onClick={() => setActiveIntro(index)}>
                    <span className="orthobio-intro__tab-number">0{index + 1}</span><span>{point.title}</span><ArrowRightCircle size={19} aria-hidden="true" />
                  </button>
                ))}
              </div>
              <article className="orthobio-intro__feature" id="orthobio-feature-panel" role="tabpanel" aria-labelledby={`orthobio-tab-${activeIntro}`} key={activeIntro}>
                <div className="orthobio-intro__feature-top"><span>THE ESMI APPROACH</span><span>0{activeIntro + 1} / 0{introPoints.length}</span></div>
                <div className="orthobio-intro__feature-body"><span className="orthobio-intro__feature-mark">ESMI · REGENERATIVE CARE</span><h3>{introPoints[activeIntro].title}</h3><p>{introPoints[activeIntro].text}</p></div>
                <div className="orthobio-intro__feature-bottom" aria-hidden="true">{introPoints.map((point, index) => <span key={point.title} className={activeIntro === index ? "is-active" : ""} />)}</div>
              </article>
            </div>
          </div>
        </section>

        <section className="orthobio-treatments" id="orthobio-treatments" aria-labelledby="treatments-title">
          <div className="orthobio-shell">
            <div className="orthobio-section-heading orthobio-section-heading--light">
              <p className="orthobio-kicker">Our therapies</p>
              <h2 id="treatments-title">Regenerative treatments we offer.</h2>
            </div>

            <div className="orthobio-treatments__grid">
              {treatments.map(({ icon: Icon, key, title, subtitle, points }) => {
                const isExpanded = Boolean(expanded[key]);
                const visiblePoints = isExpanded ? points : points.slice(0, VISIBLE_COUNT);
                const hasMore = points.length > VISIBLE_COUNT;

                return (
                  <article className="orthobio-treatment-card" key={key}>
                    <div className="orthobio-treatment-card__header">
                      <Icon size={26} strokeWidth={1.7} aria-hidden="true" />
                      <div>
                        <h3>{title}</h3>
                        <p>{subtitle}</p>
                      </div>
                    </div>

                    <ul className="orthobio-treatment-card__list">
                      {visiblePoints.map((item) => (
                        <li key={item}>
                          <CircleCheck size={17} aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    {hasMore && (
                      <button
                        type="button"
                        className="orthobio-show-more"
                        onClick={() => toggleExpanded(key)}
                        aria-expanded={isExpanded}
                      >
                        {isExpanded ? "Show Less" : "Show More"}
                        <ChevronDown
                          size={16}
                          className={isExpanded ? "orthobio-show-more__icon orthobio-show-more__icon--open" : "orthobio-show-more__icon"}
                          aria-hidden="true"
                        />
                      </button>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="orthobio-cta" id="appointment" aria-labelledby="orthobio-cta-title">
          <div className="orthobio-shell orthobio-cta__inner">
            <div>
              <p className="orthobio-kicker">Expert care starts here</p>
              <h2 id="orthobio-cta-title">Ready to explore regenerative care?</h2>
              <p>
                Consult the ESMI team at Excelcare Hospital, Banashankari,
                Bengaluru.
              </p>
            </div>
            <a className="orthobio-button orthobio-button--gold" href="/appointment">
              Book an Appointment
              <ArrowRight size={19} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Orthobiologics;
