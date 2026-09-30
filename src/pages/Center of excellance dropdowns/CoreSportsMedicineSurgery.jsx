import { useEffect, useState } from "react";
import {
  ArrowRight,
  Bone,
  Dumbbell,
  Target,
  Activity,
  Footprints,
  Baby,
  ChevronDown,
  CircleCheck,
} from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import "../../styles/center of excellence/CoreSportsMedicineSurgery.css";
const heroImage = "/images/core-sports-surgery-hero.png";
const introPoints = [
  {
    title: "Advanced Sports Medicine Surgery for Faster Recovery",
    text: "At ESMI – Excelcare Sports Medicine Institute, we provide advanced sports medicine surgery to help patients recover from sports injuries, ligament tears, cartilage damage, and joint instability. Our experienced orthopaedic surgeons use minimally invasive arthroscopic surgery to treat knee, shoulder, hip, elbow and ankle conditions with greater precision, less pain and faster recovery.",
  },
  {
    title: "Comprehensive Arthroscopic Surgery for Sports Injuries",
    text: "We offer complete treatment for a wide range of sports injuries, including ACL reconstruction, PCL reconstruction, meniscus repair, cartilage restoration, shoulder arthroscopy, rotator cuff repair, hip arthroscopy, ankle arthroscopy and multi-ligament knee reconstruction. Every treatment plan is personalised based on your injury, age, activity level and lifestyle.",
  },
  {
    title: "Personalised Sports Injury Care from Diagnosis to Rehabilitation",
    text: "Successful recovery requires more than just surgery. Supported by modern imaging, physiotherapy and evidence-based rehabilitation protocols, we help patients regain strength, improve mobility and return to an active, pain-free life with confidence.",
  },
];
const categories = [
  {
    icon: Bone,
    key: "knee",
    title: "Knee Sports Medicine Surgery",
    subtitle:
      "Advanced arthroscopic knee surgery restoring stability, mobility and long-term function",
    procedures: [
      "Advanced ACL reconstruction restoring knee stability and athletic performance",
      "Arthroscopic PCL reconstruction for stable, pain-free knee movement",
      "Synthetic ACL reconstruction preserving anatomy with faster recovery potential",
      "Meniscus preservation through advanced repair and partial meniscectomy techniques",
      "Comprehensive treatment for complex multi-ligament knee injuries",
      "Meniscus transplantation restoring cushioning in damaged knee joints",
      "Cartilage restoration promoting joint preservation and improved knee function",
      "Osteotomy correcting alignment and preserving natural knee function",
    ],
  },
  {
    icon: Dumbbell,
    key: "shoulder",
    title: "Shoulder Sports Medicine Surgery",
    subtitle:
      "Advanced shoulder procedures restoring strength, stability, movement and athletic performance",
    procedures: [
      "Arthroscopic Bankart repair restoring shoulder stability after recurrent dislocations",
      "Latarjet procedure treating complex shoulder instability with bone loss",
      "Arthroscopic rotator cuff repair relieving pain and restoring movement",
      "AC joint reconstruction restoring shoulder alignment and stability effectively",
      "SLAP repair and biceps tenodesis improving shoulder function significantly",
    ],
  },
  {
    icon: Target,
    key: "hip",
    title: "Hip Arthroscopy & Preservation Surgery",
    subtitle:
      "Minimally invasive hip procedures improving mobility, comfort and joint function",
    procedures: [
      "Hip arthroscopy treating painful hip conditions with minimal incisions",
      "FAI surgery improving hip movement and reducing chronic pain",
      "Cam and pincer correction improving hip mechanics and mobility",
      "Labral repair restoring hip stability and protecting joint cartilage",
    ],
  },
  {
    icon: Activity,
    key: "elbow",
    title: "Elbow Arthroscopy & Sports Injury Surgery",
    subtitle: "Precision elbow surgery relieving pain and restoring functional movement",
    procedures: [
      "Loose body removal improving joint movement and reducing discomfort",
      "Arthroscopic elbow surgery treating pain with minimally invasive techniques",
      "Posterior impingement surgery restoring painless elbow extension and function",
      "OCD lesion treatment preserving cartilage and elbow joint health",
      "Advanced treatment for persistent tennis and golfer's elbow pain",
    ],
  },
  {
    icon: Footprints,
    key: "ankle",
    title: "Ankle Arthroscopy & Sports Surgery",
    subtitle: "Advanced ankle procedures restoring stability, mobility and confident movement",
    procedures: [
      "Arthroscopic ankle surgery relieving pain and improving joint mobility",
      "Anterior impingement treatment restoring smooth ankle movement comfortably",
      "OCD talus treatment preserving cartilage and ankle joint function",
      "Brostrom reconstruction restoring stability after chronic ankle ligament injuries",
    ],
  },
  {
    icon: Baby,
    key: "paediatric",
    title: "Paediatric Sports Orthopaedics",
    subtitle: "Specialized sports injury care for growing bones and young athletes",
    procedures: [
      "Growth-friendly ACL reconstruction protecting developing bones during surgery",
      "Specialized treatment for sports injuries affecting growing children safely",
      "Comprehensive management of Osgood-Schlatter disease in active adolescents",
      "Expert care for Sinding-Larsen-Johansson syndrome and related conditions",
      "Treatment for apophyseal injuries supporting healthy skeletal development",
    ],
  },
];
const DESKTOP_VISIBLE_COUNT = 4;
const MOBILE_VISIBLE_COUNT = 3;
function scrollToSection(sectionId) {
  document.getElementById(sectionId)?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}
export default function CoreSportsMedicineSurgery() {
  const [expanded, setExpanded] = useState({});
  const [activeIntro, setActiveIntro] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 760px)");
    const updateMobileState = () => {
      setIsMobile(mobileQuery.matches);
    };
    updateMobileState();
    mobileQuery.addEventListener("change", updateMobileState);
    return () => {
      mobileQuery.removeEventListener("change", updateMobileState);
    };
  }, []);
  const toggleExpanded = (key) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };
  return (
    <>
      <Navbar />
      <main className="core-surgery-page">
        <section
          className="core-surgery-hero"
          aria-labelledby="core-surgery-title"
          style={{ "--core-surgery-hero-image": `url("${heroImage}")` }}
        >
          <div className="core-surgery-hero__glow core-surgery-hero__glow--one" />
          <div className="core-surgery-hero__glow core-surgery-hero__glow--two" />
          <div className="core-surgery-shell core-surgery-hero__grid">
            <div className="core-surgery-hero__content">
              <p className="core-surgery-kicker">Center of Excellence</p>
              <h1 id="core-surgery-title">
                Core Sports Medicine
                <span> Surgery.</span>
              </h1>
              <p className="core-surgery-hero__lead">
                Advanced arthroscopic sports surgery restoring mobility,
                stability and peak athletic performance across the knee,
                shoulder, hip, elbow and ankle.
              </p>
              <div className="core-surgery-hero__actions">
                <button
                  type="button"
                  className="core-surgery-button core-surgery-button--gold"
                  onClick={() => scrollToSection("appointment")}
                >
                  Book an Appointment
                  <ArrowRight size={19} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="core-surgery-button core-surgery-button--outline"
                  onClick={() => scrollToSection("surgery-categories")}
                >
                  View Procedures
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="core-surgery-intro" aria-labelledby="core-surgery-intro-title">
          <div className="core-surgery-shell">
            <div className="core-surgery-section-heading">
              <p className="core-surgery-kicker core-surgery-kicker--teal">Why ESMI</p>
              <h2 id="core-surgery-intro-title">
                Precision surgery, built around your recovery.
              </h2>
            </div>
            <div className="core-surgery-intro__experience">
              <div className="core-surgery-intro__tabs" role="tablist" aria-label="Why ESMI topics">
                {introPoints.map((point, index) => (
                  <button
                    key={point.title}
                    id={`esmi-tab-${index}`}
                    type="button"
                    role="tab"
                    className={`core-surgery-intro__tab${activeIntro === index ? " is-active" : ""}`}
                    aria-selected={activeIntro === index}
                    aria-controls="esmi-feature-panel"
                    tabIndex={activeIntro === index ? 0 : -1}
                    onClick={() => setActiveIntro(index)}
                    onKeyDown={(event) => {
                      if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
                      event.preventDefault();
                      const next = event.key === "Home" ? 0
                        : event.key === "End" ? introPoints.length - 1
                        : (activeIntro + (["ArrowRight", "ArrowDown"].includes(event.key) ? 1 : -1) + introPoints.length) % introPoints.length;
                      setActiveIntro(next);
                      document.getElementById(`esmi-tab-${next}`)?.focus();
                    }}
                  >
                    <span className="core-surgery-intro__tab-number">0{index + 1}</span>
                    <span>{point.title}</span>
                    <ArrowRight size={19} aria-hidden="true" />
                  </button>
                ))}
              </div>
              <article
                className="core-surgery-intro__feature"
                id="esmi-feature-panel"
                role="tabpanel"
                aria-labelledby={`esmi-tab-${activeIntro}`}
                key={activeIntro}
              >
                <div className="core-surgery-intro__feature-top">
                  <span>THE ESMI APPROACH</span>
                  <span>0{activeIntro + 1} / 0{introPoints.length}</span>
                </div>
                <div className="core-surgery-intro__feature-body">
                  <span className="core-surgery-intro__feature-mark" aria-hidden="true">0{activeIntro + 1}</span>
                  <h3>{introPoints[activeIntro].title}</h3>
                  <p>{introPoints[activeIntro].text}</p>
                </div>
                <div className="core-surgery-intro__feature-bottom" aria-hidden="true">
                  {introPoints.map((_, index) => <span className={index === activeIntro ? "is-active" : ""} key={index} />)}
                </div>
              </article>
            </div>
          </div>
        </section>
        <section
          className="core-surgery-categories"
          id="surgery-categories"
          aria-labelledby="categories-title"
        >
          <div className="core-surgery-shell">
            <div className="core-surgery-section-heading core-surgery-section-heading--light">
              <p className="core-surgery-kicker">Procedures by joint</p>
              <h2 id="categories-title">Comprehensive arthroscopic surgery.</h2>
            </div>
            <div className="core-surgery-categories__grid">
              {categories.map(({ icon: Icon, key, title, subtitle, procedures }) => {
                const isExpanded = Boolean(expanded[key]);
                const collapsedCount = isMobile
                  ? MOBILE_VISIBLE_COUNT
                  : DESKTOP_VISIBLE_COUNT;
                const visibleProcedures = isExpanded
                  ? procedures
                  : procedures.slice(0, collapsedCount);
                const hasMore = procedures.length > collapsedCount;
                return (
                  <article className="core-surgery-category-card" key={key}>
                    <div className="core-surgery-category-card__header">
                      <Icon size={26} strokeWidth={1.7} aria-hidden="true" />
                      <div>
                        <h3>{title}</h3>
                        <p>{subtitle}</p>
                      </div>
                    </div>
                    <ul className="core-surgery-category-card__list">
                      {visibleProcedures.map((procedure) => (
                        <li key={procedure}>
                          <CircleCheck size={17} aria-hidden="true" />
                          {procedure}
                        </li>
                      ))}
                    </ul>
                    {hasMore && (
                      <button
                        type="button"
                        className="core-surgery-show-more"
                        onClick={() => toggleExpanded(key)}
                        aria-expanded={isExpanded}
                      >
                        {isExpanded ? "Show Less" : "Show More"}
                        <ChevronDown
                          size={16}
                          className={isExpanded ? "core-surgery-show-more__icon core-surgery-show-more__icon--open" : "core-surgery-show-more__icon"}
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
        <section className="core-surgery-cta" id="appointment" aria-labelledby="core-surgery-cta-title">
          <div className="core-surgery-shell core-surgery-cta__inner">
            <div>
              <p className="core-surgery-kicker">Expert care starts here</p>
              <h2 id="core-surgery-cta-title">Ready to move forward?</h2>
              <p>
                Consult the ESMI team at Excelcare Hospital, Banashankari,
                Bengaluru.
              </p>
            </div>
            <a className="core-surgery-button core-surgery-button--gold" href="/appointment">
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
