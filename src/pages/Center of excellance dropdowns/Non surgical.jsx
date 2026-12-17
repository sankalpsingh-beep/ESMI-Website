import { useState } from "react";
import {
  ArrowRight,
  Waves,
  Zap,
  TrendingUp,
  ChevronDown,
  CircleCheck,
} from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import AIGeneratedNote from "../../components/ui/AIGeneratedNote";
import "../../styles/center of excellence/Non surgical.css";

const heroImage = "/images/esmi-non-surgical.png";
const heroBackground = "/images/esmi-non-surgical.png";

const introPoints = [
  {
    title: "Advanced Non-Surgical Sports Medicine for Faster Recovery",
    text: "Many sports injuries can be effectively treated without surgery. At ESMI – Excelcare Sports Medicine Institute, we provide comprehensive non-surgical solutions for athletes and active individuals experiencing muscle, tendon, ligament and joint injuries, focused on reducing pain and restoring movement.",
  },
  {
    title: "Personalised Sports Injury Treatment Without Surgery",
    text: "Our non-surgical sports medicine specialists combine advanced diagnostics with evidence-based treatments to manage acute injuries, chronic pain, overuse conditions and musculoskeletal disorders. From ultrasound-guided injections and regenerative therapies to therapeutic modalities, every treatment is tailored to your injury and goals.",
  },
  {
    title: "Comprehensive Sports Medicine Care Beyond Surgery",
    text: "Recovery involves more than simply relieving pain—it requires restoring strength, flexibility and confidence. Our multidisciplinary team provides consultations, diagnostic ultrasound, targeted injection therapies, pain management, rehabilitation support and objective return-to-play assessments.",
  },
];

const treatments = [
  {
    icon: Waves,
    key: "ultrasound-guided",
    title: "Ultrasound-Guided Sports Therapy",
    subtitle:
      "Precision imaging and guided treatments for accurate diagnosis and pain relief",
    points: [
      "Ultrasound-guided injections improving treatment accuracy and patient comfort",
      "Dynamic musculoskeletal ultrasound for real-time injury assessment",
      "Precise joint and tendon injections for faster pain relief",
      "Minimally invasive procedures with enhanced safety and effectiveness",
      "Accurate diagnosis supporting personalised sports injury management",
    ],
  },
  {
    icon: Zap,
    key: "pain-relief",
    title: "Advanced Pain Relief Therapies",
    subtitle:
      "Non-invasive therapies promoting healing, reducing pain, and improving recovery",
    points: [
      "Therapeutic ultrasound accelerating soft tissue healing and recovery",
      "Interferential therapy reducing pain, swelling, and muscle stiffness",
      "Laser therapy promoting tissue repair and pain relief naturally",
      "Dry needling releasing muscle tightness and improving mobility",
      "Non-surgical treatments supporting faster recovery from sports injuries",
    ],
  },
  {
    icon: TrendingUp,
    key: "return-to-sport",
    title: "Return-to-Sport Assessment",
    subtitle:
      "Objective fitness evaluation ensuring a safe return to sports activities",
    points: [
      "Comprehensive return-to-play assessments before resuming sporting activities",
      "Objective movement analysis reducing risk of recurrent injuries",
      "Functional performance testing ensuring safe return to competition",
      "Personalised clearance based on strength, balance, and function",
    ],
  },
];

const VISIBLE_COUNT = 4;

function scrollToSection(sectionId) {
  document
    .getElementById(sectionId)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function NonSurgical() {
  const [expanded, setExpanded] = useState({});
  const [activeIntro, setActiveIntro] = useState(0);

  const toggleExpanded = (key) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <>
      <Navbar />

      <main className="nonsurg-page">
        <section
          className="nonsurg-hero"
          aria-labelledby="nonsurg-title"
          style={{
            "--nonsurg-hero-image": `url("${heroBackground}")`,
          }}
        >
          <div className="nonsurg-hero__glow nonsurg-hero__glow--one" />
          <div className="nonsurg-hero__glow nonsurg-hero__glow--two" />

          <div className="nonsurg-shell nonsurg-hero__grid">
            <div className="nonsurg-hero__content">
              <p className="nonsurg-kicker">ESMI CENTRE OF EXCELLENCE</p>
              <h1 id="nonsurg-title">
                Non-Surgical<span> Sports Medicine.</span>
              </h1>
              <p className="nonsurg-hero__lead">
                Comprehensive non-surgical treatments relieving pain and
                accelerating sports injury recovery.
              </p>

              <div className="nonsurg-hero__actions">
                <button
                  type="button"
                  className="nonsurg-button nonsurg-button--gold"
                  onClick={() => window.location.assign("/contact")}
                >
                  Book a consultation{" "}
                  <ArrowRight size={19} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="nonsurg-button nonsurg-button--outline"
                  onClick={() => scrollToSection("nonsurg-treatments")}
                >
                  Explore Treatments
                </button>
              </div>
            </div>

           
          </div>
          <AIGeneratedNote overlay />
        </section>

        <section
          className="nonsurg-intro"
          aria-labelledby="nonsurg-intro-title"
        >
          <div className="nonsurg-shell">
            <div className="nonsurg-section-heading">
              <p className="nonsurg-kicker nonsurg-kicker--teal">
                Why non-surgical care
              </p>
              <h2 id="nonsurg-intro-title">
                Effective recovery, without an operating table.
              </h2>
            </div>

            <div className="nonsurg-intro__experience">
              <div
                className="nonsurg-intro__tabs"
                role="tablist"
                aria-label="Why non-surgical care topics"
              >
                {introPoints.map((point, index) => (
                  <button
                    key={point.title}
                    id={`nonsurg-tab-${index}`}
                    type="button"
                    role="tab"
                    className={`nonsurg-intro__tab${
                      activeIntro === index ? " is-active" : ""
                    }`}
                    aria-selected={activeIntro === index}
                    aria-controls="nonsurg-feature-panel"
                    tabIndex={activeIntro === index ? 0 : -1}
                    onClick={() => setActiveIntro(index)}
                    onKeyDown={(event) => {
                      const supportedKeys = [
                        "ArrowRight",
                        "ArrowLeft",
                        "ArrowDown",
                        "ArrowUp",
                        "Home",
                        "End",
                      ];

                      if (!supportedKeys.includes(event.key)) return;

                      event.preventDefault();

                      const next =
                        event.key === "Home"
                          ? 0
                          : event.key === "End"
                            ? introPoints.length - 1
                            : (activeIntro +
                                (["ArrowRight", "ArrowDown"].includes(
                                  event.key,
                                )
                                  ? 1
                                  : -1) +
                                introPoints.length) %
                              introPoints.length;

                      setActiveIntro(next);
                      document
                        .getElementById(`nonsurg-tab-${next}`)
                        ?.focus();
                    }}
                  >
                    <span className="nonsurg-intro__tab-number">
                      0{index + 1}
                    </span>
                    <span>{point.title}</span>
                    <ArrowRight size={19} aria-hidden="true" />
                  </button>
                ))}
              </div>

              <article
                className="nonsurg-intro__feature"
                id="nonsurg-feature-panel"
                role="tabpanel"
                aria-labelledby={`nonsurg-tab-${activeIntro}`}
                key={activeIntro}
              >
                <div className="nonsurg-intro__feature-top">
                  <span>THE ESMI APPROACH</span>
                  <span>
                    0{activeIntro + 1} / 0{introPoints.length}
                  </span>
                </div>

                <div className="nonsurg-intro__feature-body">
                  <span
                    className="nonsurg-intro__feature-mark"
                    aria-hidden="true"
                  >
                    0{activeIntro + 1}
                  </span>
                  <h3>{introPoints[activeIntro].title}</h3>
                  <p>{introPoints[activeIntro].text}</p>
                </div>

                <div
                  className="nonsurg-intro__feature-bottom"
                  aria-hidden="true"
                >
                  {introPoints.map((_, index) => (
                    <span
                      className={index === activeIntro ? "is-active" : ""}
                      key={index}
                    />
                  ))}
                </div>
              </article>
            </div>
          </div>
        </section>

        <section
          className="nonsurg-treatments"
          id="nonsurg-treatments"
          aria-labelledby="nonsurg-treatments-title"
        >
          <div className="nonsurg-shell">
            <div className="nonsurg-section-heading nonsurg-section-heading--light">
              <p className="nonsurg-kicker">Our treatments</p>
              <h2 id="nonsurg-treatments-title">
                Non-surgical care we provide.
              </h2>
            </div>

            <div className="nonsurg-treatments__grid">
              {treatments.map(
                ({ icon: Icon, key, title, subtitle, points }) => {
                  const isExpanded = Boolean(expanded[key]);
                  const visiblePoints = isExpanded
                    ? points
                    : points.slice(0, VISIBLE_COUNT);

                  return (
                    <article className="nonsurg-treatment-card" key={key}>
                      <div className="nonsurg-treatment-card__header">
                        <Icon
                          size={26}
                          strokeWidth={1.7}
                          aria-hidden="true"
                        />
                        <div>
                          <h3>{title}</h3>
                          <p>{subtitle}</p>
                        </div>
                      </div>

                      <ul className="nonsurg-treatment-card__list">
                        {visiblePoints.map((item) => (
                          <li key={item}>
                            <CircleCheck size={17} aria-hidden="true" />
                            {item}
                          </li>
                        ))}
                      </ul>

                      {points.length > VISIBLE_COUNT && (
                        <button
                          type="button"
                          className="nonsurg-show-more"
                          onClick={() => toggleExpanded(key)}
                          aria-expanded={isExpanded}
                        >
                          {isExpanded ? "Show Less" : "Show More"}
                          <ChevronDown
                            size={16}
                            className={
                              isExpanded
                                ? "nonsurg-show-more__icon nonsurg-show-more__icon--open"
                                : "nonsurg-show-more__icon"
                            }
                            aria-hidden="true"
                          />
                        </button>
                      )}
                    </article>
                  );
                },
              )}
            </div>
          </div>
        </section>

        <section
          className="nonsurg-cta"
          id="appointment"
          aria-labelledby="nonsurg-cta-title"
        >
          <div className="nonsurg-shell nonsurg-cta__inner">
            <div>
              <p className="nonsurg-kicker">Expert care starts here</p>
              <h2 id="nonsurg-cta-title">
                Ready to treat your injury without surgery?
              </h2>
              <p>
                Consult the ESMI team at Excelcare Hospital, Banashankari,
                Bengaluru.
              </p>
            </div>

            <a
              className="nonsurg-button nonsurg-button--gold"
              href="/contact"
            >
              Book a consultation <ArrowRight size={19} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}