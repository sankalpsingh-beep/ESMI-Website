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
import AIGeneratedNote from "../../components/ui/AIGeneratedNote";
import "../../styles/center of excellence/CoreSportsMedicineSurgery.css";
const heroImage = "/images/core-sports-surgery-hero.png";
const introPoints = [
  {
    title: "Smaller incisions, earlier movement",
    text: "At ESMI – Excelcare Sports Medicine Institute, we provide advanced sports medicine surgery to help patients recover from sports injuries, ligament tears, cartilage damage, and joint instability. Our experienced orthopaedic surgeons use minimally invasive arthroscopic surgery to treat knee, shoulder, hip, elbow and ankle conditions through small incisions, which usually means less pain after surgery and an earlier start to rehabilitation.",
  },
  {
    title: "Every major joint covered",
    text: "We offer complete treatment for a wide range of sports injuries, including ACL reconstruction, PCL reconstruction, meniscus repair, cartilage restoration, shoulder arthroscopy, rotator cuff repair, hip arthroscopy, ankle arthroscopy and multi-ligament knee reconstruction. Every treatment plan is personalised based on your injury, age, activity level and lifestyle.",
  },
  {
    title: "One team from diagnosis to rehab",
    text: "Successful recovery requires more than just surgery. Supported by modern imaging, physiotherapy and evidence-based rehabilitation protocols, we help patients regain strength, improve mobility and return to an active, pain-free life with confidence.",
  },
];
const categories = [
  {
    icon: Bone,
    key: "knee",
    title: "Knee",
    procedures: [
      "Advanced ACL reconstruction",
      "Arthroscopic PCL reconstruction",
      "ACL reconstruction with synthetic augmentation",
      "Meniscus repair and partial meniscectomy",
      "Complex multi-ligament knee injury treatment",
      "Meniscus transplantation",
      "Cartilage restoration",
      "Alignment osteotomy",
    ],
  },
  {
    icon: Dumbbell,
    key: "shoulder",
    title: "Shoulder",
    procedures: [
      "Bankart repair for recurrent shoulder dislocation",
      "Latarjet procedure",
      "Arthroscopic rotator cuff repair",
      "AC joint reconstruction",
      "SLAP repair and biceps tenodesis",
    ],
  },
  {
    icon: Target,
    key: "hip",
    title: "Hip",
    procedures: [
      "Hip arthroscopy",
      "Femoroacetabular impingement surgery",
      "Cam and pincer correction",
      "Labral repair",
    ],
  },
  {
    icon: Activity,
    key: "elbow",
    title: "Elbow",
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
    title: "Foot & Ankle",
    procedures: [
      "Arthroscopic ankle surgery relieving pain and improving joint mobility",
      "Anterior ankle impingement",
      "OCD talus treatment preserving cartilage and ankle joint function",
      "Brostrom reconstruction restoring stability after chronic ankle ligament injuries",
    ],
  },
  {
    icon: Baby,
    key: "paediatric",
    title: "Paediatric Sports Orthopaedics",
    procedures: [
      "Growth-friendly ACL reconstruction protecting developing bones during surgery",
      "Sports injuries in children and adolescents",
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
              <p className="core-surgery-kicker">Centre of Excellence</p>
              <h1 id="core-surgery-title">
                Sports Medicine Surgery
              </h1>
              <p className="core-surgery-hero__lead">
                Keyhole surgery for sports injuries of the knee, shoulder, hip,
                elbow and ankle, planned around your return to activity.
              </p>
              <p className="core-surgery-hero__lead">
                Surgery is recommended only when it offers a clear clinical
                benefit.
              </p>
              <div className="core-surgery-hero__actions">
                <button
                  type="button"
                  className="core-surgery-button core-surgery-button--gold"
                  onClick={() => window.location.assign("/contact")}
                >
                  Book a consultation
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
          <AIGeneratedNote overlay />
        </section>
        <section className="core-surgery-intro" aria-labelledby="core-surgery-intro-title">
          <div className="core-surgery-shell">
            <div className="core-surgery-section-heading">
              <p className="core-surgery-kicker core-surgery-kicker--teal">Why ESMI</p>
              <h2 id="core-surgery-intro-title">
                Precision surgery focused on rapid recovery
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
              <p className="core-surgery-kicker">Sports medicine surgery</p>
              <h2 id="categories-title">Procedures by joint</h2>
            </div>
            <div className="core-surgery-categories__grid">
              {categories.map(({ icon: Icon, key, title, procedures }) => {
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
              <h2 id="core-surgery-cta-title">Not sure if you need surgery? Ask us.</h2>
              <p>
                Consult the ESMI team at Excelcare Hospital, Banashankari,
                Bengaluru.
              </p>
            </div>
            <a className="core-surgery-button core-surgery-button--gold" href="/contact">
              Book a consultation
              <ArrowRight size={19} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
