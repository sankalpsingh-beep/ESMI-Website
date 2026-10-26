import { useState } from "react";
import {
  ArrowRight,
  Activity,
  Bone,
  ClipboardCheck,
  Bandage,
  TrendingUp,
  ScanSearch,
  ShieldCheck,
  Dumbbell,
  Apple,
  HeartPulse,
  ChevronDown,
  CircleCheck,
} from "lucide-react";

import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import "../../styles/center of excellence/Rehabilitation.css";

const heroImage = "/images/esmi-rehabilitation.png";

const introPoints = [
  {
    title: "Comprehensive Sports Rehabilitation for Faster Recovery",
    text: "Recovering from an injury requires more than rest—it requires expert rehabilitation. Every rehabilitation plan at ESMI is personalized and supervised by experienced sports physiotherapists working closely with orthopaedic surgeons for the best possible outcomes.",
  },
  {
    title: "Advanced Performance Rehabilitation for Athletes and Active Individuals",
    text: "Whether recovering from surgery, managing a sports injury, or improving athletic performance, our team uses evidence-based techniques and advanced technology—strength training, movement analysis, functional testing, sports taping and sport-specific rehabilitation—to help patients regain confidence and prevent re-injury.",
  },
  {
    title: "Personalized Rehabilitation Programs for Every Stage of Recovery",
    text: "Rehabilitation begins even before surgery and continues until you return to your desired activity level, with prehabilitation, post-operative physiotherapy, return-to-sport assessments, movement screening, nutrition guidance and performance conditioning under one integrated plan.",
  },
];

const programs = [
  {
    icon: Activity,
    key: "sports-physio",
    title: "Sports Physiotherapy",
    subtitle: "Specialized rehabilitation restoring movement, strength, and athletic performance",
    points: [
      "Sports-trained physiotherapists delivering personalized rehabilitation for every patient",
      "Advanced rehabilitation using force plates and isokinetic strength testing",
      "Surgeon and physiotherapist coordinated care throughout complete recovery journey",
      "Sport-specific rehabilitation improving performance and preventing recurrent injuries",
    ],
  },
  {
    icon: Bone,
    key: "post-surgical",
    title: "Post-Surgical Rehabilitation",
    subtitle: "Structured recovery programs promoting faster healing after orthopaedic surgery",
    points: [
      "Personalized ACL rehabilitation restoring knee stability and confident movement",
      "Meniscus repair rehabilitation supporting safe recovery and joint preservation",
      "Comprehensive rotator cuff rehabilitation improving shoulder strength and mobility",
      "Cartilage restoration rehabilitation enhancing long-term joint health and function",
      "Shoulder stabilization programs enabling safe return to sports activities",
    ],
  },
  {
    icon: ClipboardCheck,
    key: "prehabilitation",
    title: "Prehabilitation Programs",
    subtitle: "Pre-surgical conditioning improving strength, recovery, and surgical outcomes",
    points: [
      "Pre-operative strengthening improving recovery after orthopaedic surgical procedures",
      "Personalized conditioning reducing complications and enhancing surgical outcomes",
      "Improving flexibility, endurance, and muscle strength before planned surgery",
      "Functional exercise programs preparing patients for successful rehabilitation",
    ],
  },
  {
    icon: Bandage,
    key: "sports-taping",
    title: "Sports Taping",
    subtitle: "Professional taping techniques supporting joints, muscles, and sports performance",
    points: [
      "Kinesiology taping reducing pain while improving functional movement patterns",
      "Athletic rigid taping providing enhanced joint stability during activities",
      "McConnell taping improving patellar alignment and knee function effectively",
      "Sports taping supporting injury prevention and confident athletic participation",
    ],
  },
  {
    icon: TrendingUp,
    key: "return-to-sport",
    title: "Return-to-Sport Assessment",
    subtitle: "Objective performance testing ensuring safe return to competitive sports",
    points: [
      "Comprehensive strength testing before returning to competitive sporting activities",
      "Hop tests evaluating balance, stability, and lower limb function",
      "Sport-specific performance assessment minimizing future injury and reinjury risk",
      "Evidence-based return-to-play clearance following injury or surgery",
    ],
  },
  {
    icon: ScanSearch,
    key: "movement-screening",
    title: "Movement Screening",
    subtitle: "Functional movement analysis identifying risks and optimizing athletic performance",
    points: [
      "Functional Movement Screen identifying injury risks before symptoms develop",
      "Personalized movement correction improving performance and reducing injury risks",
      "SFMA assessment evaluating movement limitations causing persistent musculoskeletal pain",
      "Early identification of biomechanical deficits affecting athletic performance",
    ],
  },
  {
    icon: ShieldCheck,
    key: "athlete-screening",
    title: "Athlete Screening",
    subtitle: "Comprehensive health assessments ensuring safe participation in competitive sports",
    points: [
      "Pre-participation screening identifying hidden musculoskeletal and cardiac concerns",
      "Comprehensive athlete evaluations supporting safe sports participation confidently",
      "Customized screening programs for schools, clubs, and competitive athletes",
      "Early risk assessment helping prevent sports-related injuries effectively",
    ],
  },
  {
    icon: Dumbbell,
    key: "strength-conditioning",
    title: "Strength & Conditioning",
    subtitle: "Performance-focused training improving strength, endurance, and injury prevention",
    points: [
      "Individualized strength training improving athletic performance and resilience",
      "Conditioning programs enhancing speed, agility, balance, and coordination",
      "Performance-focused rehabilitation supporting successful return to competitive sports",
      "Progressive exercise plans reducing reinjury while maximizing physical performance",
    ],
  },
  {
    icon: Apple,
    key: "sports-nutrition",
    title: "Sports Nutrition Consultation",
    subtitle: "Personalized nutrition plans supporting recovery, healing, and athletic performance",
    points: [
      "Dietitian-guided nutrition supporting injury recovery and tissue healing",
      "Personalized meal plans improving energy, strength, and sports performance",
      "Evidence-based dietary guidance for active individuals and competitive athletes",
      "Nutrition strategies optimizing recovery before and after surgical procedures",
    ],
  },
  {
    icon: HeartPulse,
    key: "functional-medicine",
    title: "Functional Medicine Consultation",
    subtitle: "Holistic medical care optimizing recovery, health, and long-term performance",
    points: [
      "Personalized consultations addressing chronic inflammation and recovery challenges",
      "Comprehensive hormonal and metabolic health optimization for active individuals",
      "Gut health assessment supporting improved recovery and athletic performance",
      "Integrative care promoting long-term wellness and performance longevity",
    ],
  },
];

const VISIBLE_COUNT = 4;

function scrollToSection(sectionId) {
  document.getElementById(sectionId)?.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "start",
  });
}

function Rehabilitation() {
  const [expanded, setExpanded] = useState({});
  const [activeIntro, setActiveIntro] = useState(0);

  const toggleExpanded = (key) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <>
      <Navbar />

      <main className="rehab-page">
        <section
          className="rehab-hero"
          aria-labelledby="rehab-title"
          style={{ "--rehab-hero-image": `url("${heroImage}")` }}
        >
          <div className="rehab-hero__glow rehab-hero__glow--one" />
          <div className="rehab-hero__glow rehab-hero__glow--two" />

          <div className="rehab-shell rehab-hero__grid">
            <div className="rehab-hero__content">
              <p className="rehab-kicker">Center of Excellence</p>
              <h1 id="rehab-title">
                Rehabilitation &amp;
                <span> Performance.</span>
              </h1>
              <p className="rehab-hero__lead">
                Personalized rehabilitation and performance programs
                restoring strength, movement and confidence for athletes and
                active individuals.
              </p>

              <div className="rehab-hero__actions">
                <button
                  type="button"
                  className="rehab-button rehab-button--gold"
                  onClick={() => window.location.assign("/contact")}
                >
                  Request Appointment
                  <ArrowRight size={19} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="rehab-button rehab-button--outline"
                  onClick={() => scrollToSection("rehab-programs")}
                >
                  View Programs
                </button>
              </div>
            </div>

            
          </div>
        </section>

        <section className="rehab-intro" aria-labelledby="rehab-intro-title">
          <div className="rehab-shell">
            <div className="rehab-section-heading">
              <p className="rehab-kicker rehab-kicker--teal">Why rehabilitation matters</p>
              <h2 id="rehab-intro-title">Recovery built around movement, not just rest.</h2>
            </div>

            <div className="rehab-intro__experience">
              <div
                className="rehab-intro__tabs"
                role="tablist"
                aria-label="Rehabilitation approach"
                aria-orientation="vertical"
              >
                {introPoints.map((point, index) => (
                  <button
                    key={point.title}
                    id={`rehab-tab-${index}`}
                    type="button"
                    role="tab"
                    className={`rehab-intro__tab${activeIntro === index ? " is-active" : ""}`}
                    aria-selected={activeIntro === index}
                    aria-controls="rehab-feature-panel"
                    tabIndex={activeIntro === index ? 0 : -1}
                    onClick={() => setActiveIntro(index)}
                    onKeyDown={(event) => {
                      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
                      event.preventDefault();
                      const next = event.key === "Home" ? 0
                        : event.key === "End" ? introPoints.length - 1
                        : (index + (event.key === "ArrowDown" ? 1 : -1) + introPoints.length) % introPoints.length;
                      setActiveIntro(next);
                      document.getElementById(`rehab-tab-${next}`)?.focus();
                    }}
                  >
                    <span className="rehab-intro__tab-number">0{index + 1}</span>
                    <span>{point.title}</span>
                    <ArrowRight size={19} aria-hidden="true" />
                  </button>
                ))}
              </div>

              <article
                className="rehab-intro__feature"
                id="rehab-feature-panel"
                role="tabpanel"
                aria-labelledby={`rehab-tab-${activeIntro}`}
                tabIndex={0}
                key={activeIntro}
              >
                <div className="rehab-intro__feature-top">
                  <span>THE ESMI APPROACH</span>
                  <span>0{activeIntro + 1} / 0{introPoints.length}</span>
                </div>
                <div className="rehab-intro__feature-body">
                  <span className="rehab-intro__feature-mark">ESMI · REHABILITATION</span>
                  <h3>{introPoints[activeIntro].title}</h3>
                  <p>{introPoints[activeIntro].text}</p>
                </div>
                <div className="rehab-intro__feature-bottom" aria-hidden="true">
                  {introPoints.map((point, index) => (
                    <span key={point.title} className={activeIntro === index ? "is-active" : ""} />
                  ))}
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="rehab-programs" id="rehab-programs" aria-labelledby="programs-title">
          <div className="rehab-shell">
            <div className="rehab-section-heading rehab-section-heading--light">
              <p className="rehab-kicker">Our programs</p>
              <h2 id="programs-title">Complete rehabilitation and performance care.</h2>
            </div>

            <div className="rehab-programs__grid">
              {programs.map(({ icon: Icon, key, title, subtitle, points }) => {
                const isExpanded = Boolean(expanded[key]);
                const visiblePoints = isExpanded ? points : points.slice(0, VISIBLE_COUNT);
                const hasMore = points.length > VISIBLE_COUNT;

                return (
                  <article className="rehab-program-card" key={key}>
                    <div className="rehab-program-card__header">
                      <Icon size={26} strokeWidth={1.7} aria-hidden="true" />
                      <div>
                        <h3>{title}</h3>
                        <p>{subtitle}</p>
                      </div>
                    </div>

                    <ul className="rehab-program-card__list" id={`rehab-points-${key}`}>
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
                        className="rehab-show-more"
                        onClick={() => toggleExpanded(key)}
                        aria-expanded={isExpanded}
                        aria-controls={`rehab-points-${key}`}
                        aria-label={`${isExpanded ? "Show fewer" : "Show all"} details for ${title}`}
                      >
                        {isExpanded ? "Show Less" : "Show More"}
                        <ChevronDown
                          size={16}
                          className={isExpanded ? "rehab-show-more__icon rehab-show-more__icon--open" : "rehab-show-more__icon"}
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

        <section className="rehab-cta" id="appointment" aria-labelledby="rehab-cta-title">
          <div className="rehab-shell rehab-cta__inner">
            <div>
              <p className="rehab-kicker">Expert care starts here</p>
              <h2 id="rehab-cta-title">Ready to start your recovery?</h2>
              <p>
                Consult the ESMI rehabilitation team at Excelcare Hospital,
                Banashankari, Bengaluru.
              </p>
            </div>
            <a className="rehab-button rehab-button--gold" href="/contact">
              Request Appointment
              <ArrowRight size={19} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Rehabilitation;