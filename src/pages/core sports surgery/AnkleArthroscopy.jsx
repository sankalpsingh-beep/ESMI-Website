import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  MapPin,
} from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import CoreSurgeryOverviewCards from "../../components/sections/CoreSurgeryOverviewCards";
import Footer from "../../components/layout/Footer";
import "../../styles/core sports surgery/Shoulderarthroscopylatarjet.css";

const overviewCards = [
  {
    label: "Overview",
    title: "Minimally invasive treatment for ankle conditions",
    text: "Ankle arthroscopy uses small keyhole incisions to diagnose and treat problems such as sports injuries, impingement, cartilage damage, chronic instability, and persistent pain. ESMI offers arthroscopy for anterior impingement, osteochondral defects of the talus, and chronic ankle instability, including arthroscopic Broström reconstruction.",
  },
  {
    label: "Personalized care",
    title: "Treatment guided by your symptoms and imaging",
    text: "The sports medicine team evaluates symptoms, examination findings, and imaging to identify the cause of pain or instability. Depending on the condition, arthroscopy may address cartilage injury, inflamed tissue, loose fragments, impingement, or damaged ligaments.",
  },
  {
    label: "Rehabilitation",
    title: "Rebuilding balance, stability, and movement",
    text: "Care continues after surgery with personalized physiotherapy and return-to-sport rehabilitation. Recovery focuses on ankle mobility, muscle strength, balance, proprioception, and walking mechanics while helping reduce the risk of recurrent sprains.",
  },
];

const indicationChips = [
  "Anterior ankle impingement",
  "Osteochondral defect of the talus",
  "Recurrent sprains or chronic instability",
  "Persistent symptoms despite conservative care",
];

const understandingPanels = [
  {
    short: "Why it's done",
    question: "Why is ankle arthroscopy performed?",
    points: [
      "Treats persistent pain, instability, or restricted movement",
      "Addresses cartilage damage and impingement",
      "Allows targeted treatment while preserving healthy tissue",
    ],
    answer:
      "Ankle arthroscopy may be used for persistent ankle pain, instability, or movement restriction caused by sports injuries, cartilage damage, impingement, or ligament injuries. When non-surgical treatment has not provided enough relief, arthroscopy allows the underlying problem to be treated while preserving healthy joint structures.",
  },
  {
    short: "When it's advised",
    question: "When may ankle arthroscopy be recommended?",
    points: [
      "Chronic ankle pain or anterior impingement",
      "Osteochondral lesions of the talus",
      "Recurrent sprains or chronic ankle instability",
    ],
    answer:
      "Ankle arthroscopy may be recommended for chronic ankle pain, anterior impingement, osteochondral lesions of the talus, recurrent ankle sprains, chronic instability, or symptoms that do not improve with conservative treatment. Clinical evaluation and imaging help determine whether surgery is appropriate.",
  },
  {
    short: "Benefits",
    question: "What are the benefits of ankle arthroscopy?",
    points: [
      "Small incisions and minimal soft tissue disruption",
      "Can improve pain, mobility, and ankle stability",
      "Supports a guided return to work and sport",
    ],
    answer:
      "Ankle arthroscopy uses small incisions and can limit soft tissue damage. Depending on the condition, treatment may relieve pain, restore stability, improve mobility, and support joint function while preserving healthy tissue. Personalized rehabilitation helps patients progress toward work and sport.",
  },
  {
    short: "How it's done",
    question: "How is ankle arthroscopy performed?",
    points: [
      "A camera and instruments enter through small incisions",
      "The surgeon treats the identified joint problem",
      "Ligament stabilization may be added when indicated",
    ],
    answer:
      "The surgeon examines the ankle joint with an arthroscope and specialized instruments inserted through small keyhole incisions. Depending on the condition, damaged tissue or loose fragments may be removed, cartilage lesions treated, impingement relieved, or damaged ligaments reconstructed, including with a Broström procedure when indicated.",
  },
];

const recoveryPhases = [
  {
    stage: "Early recovery",
    title: "Comfort, swelling & ankle movement",
    text: "Early rehabilitation focuses on managing pain and swelling and beginning ankle movement in line with the surgical plan.",
  },
  {
    stage: "Mobility",
    title: "Restore walking mechanics",
    text: "Guided exercises progressively improve ankle mobility and gait as recovery allows.",
  },
  {
    stage: "Stability",
    title: "Strength, balance & proprioception",
    text: "Strength and balance training rebuild control around the ankle and help reduce the risk of recurrent sprains.",
  },
  {
    stage: "Return",
    title: "Functional & sport-specific rehabilitation",
    text: "Follow-up assessments guide progression to activity-specific training and a safe return to work, recreation, and sport.",
  },
];

const pad = (number) => String(number + 1).padStart(2, "0");

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}

function DetailPanel({ panel, index, total, onNext }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      className="latarjet-panel"
      role="tabpanel"
      id="ankle-tabpanel"
      aria-labelledby={`ankle-tab-${index}`}
    >
      <div className="latarjet-panel__top">
        <span>QUESTION {pad(index)}</span>
        <span>{pad(index)} / {String(total).padStart(2, "0")}</span>
      </div>
      <h3>{panel.question}</h3>
      <ul className="latarjet-points">
        {panel.points.map((point) => (
          <li key={point}>
            <CheckCircle2 size={20} strokeWidth={1.8} aria-hidden="true" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
      <div className={`latarjet-more${isExpanded ? " is-open" : ""}`}>
        <div className="latarjet-more__inner"><p>{panel.answer}</p></div>
      </div>
      <div className="latarjet-panel__nav">
        <button
          type="button"
          className="latarjet-link"
          aria-expanded={isExpanded}
          onClick={() => setIsExpanded((expanded) => !expanded)}
        >
          {isExpanded ? "Show less" : "Read full explanation"}
          <ChevronDown
            size={16}
            className={isExpanded ? "is-flipped" : ""}
            aria-hidden="true"
          />
        </button>
        <button type="button" className="latarjet-link" onClick={onNext}>
          Next question <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
      <div className="latarjet-panel__dots" aria-hidden="true">
        {Array.from({ length: total }).map((_, dotIndex) => (
          <span key={dotIndex} className={dotIndex === index ? "is-active" : ""} />
        ))}
      </div>
    </div>
  );
}

export default function AnkleArthroscopy() {
  const [openPanel, setOpenPanel] = useState(0);
  const [phase, setPhase] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollableHeight > 0
        ? Math.min(100, (window.scrollY / scrollableHeight) * 100)
        : 0);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  const currentPhase = recoveryPhases[phase];

  return (
    <>
      <Navbar />
      <div className="latarjet-progress" style={{ width: `${progress}%` }} aria-hidden="true" />
      <main className="latarjet-page">
        <section
          className="latarjet-hero"
          aria-labelledby="ankle-title"
          style={{ "--latarjet-hero-image": 'url("/images/services/core-surgery/07.png")' }}
        >
          <div className="latarjet-shell latarjet-hero__grid">
            <div className="latarjet-hero__content">
              <p className="latarjet-kicker latarjet-kicker--gold">Core Sports Medicine Surgery</p>
              <h1 id="ankle-title"><span>Ankle Arthroscopy</span></h1>
              <p className="latarjet-hero__lead">
                Precision arthroscopic care to restore ankle stability, mobility, and comfortable movement.
              </p>
              <div className="latarjet-hero__actions">
                <button
                  type="button"
                  className="latarjet-button latarjet-button--gold"
                  onClick={() => window.location.assign("/contact")}
                >
                  Request Appointment <ArrowRight size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="latarjet-button latarjet-button--outline"
                  onClick={() => scrollToSection("ankle-understanding")}
                >
                  Understand the Procedure
                </button>
              </div>
            </div>
            <aside className="latarjet-hero__card" aria-label="Conditions ankle arthroscopy may address">
              <p className="latarjet-hero__card-title">Conditions treated</p>
              <ul>
                {indicationChips.map((indication) => (
                  <li key={indication}>
                    <span className="latarjet-tick"><Check size={14} strokeWidth={3} aria-hidden="true" /></span>
                    {indication}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section className="latarjet-overview" aria-labelledby="ankle-overview-title">
          <div className="latarjet-shell">
            <div className="latarjet-section-heading">
              <p className="latarjet-kicker">The ESMI approach</p>
              <h2 id="ankle-overview-title">Personalized care for ankle pain and instability.</h2>
            </div>
            <CoreSurgeryOverviewCards cards={overviewCards} />
          </div>
        </section>

        <section
          className="latarjet-understanding"
          id="ankle-understanding"
          aria-labelledby="ankle-understanding-title"
        >
          <div className="latarjet-shell">
            <div className="latarjet-section-heading latarjet-section-heading--glass">
              <p className="latarjet-kicker latarjet-kicker--gold">Understanding the procedure</p>
              <h2 id="ankle-understanding-title">What to know about ankle arthroscopy.</h2>
            </div>
            <div className="latarjet-split">
              <div className="latarjet-tabs" role="tablist" aria-label="Ankle arthroscopy questions">
                {understandingPanels.map((panel, index) => (
                  <button
                    key={panel.question}
                    type="button"
                    role="tab"
                    id={`ankle-tab-${index}`}
                    aria-selected={index === openPanel}
                    aria-controls="ankle-tabpanel"
                    className={`latarjet-tab${index === openPanel ? " is-active" : ""}`}
                    onClick={() => setOpenPanel(index)}
                  >
                    <span className="latarjet-tab__number">{pad(index)}</span>
                    <span className="latarjet-tab__label">{panel.short}</span>
                    <ArrowRight size={16} className="latarjet-tab__arrow" aria-hidden="true" />
                  </button>
                ))}
              </div>
              <DetailPanel
                key={openPanel}
                panel={understandingPanels[openPanel]}
                index={openPanel}
                total={understandingPanels.length}
                onNext={() => setOpenPanel((openPanel + 1) % understandingPanels.length)}
              />
            </div>
          </div>
        </section>

        <section className="latarjet-recovery" aria-labelledby="ankle-recovery-title">
          <div className="latarjet-shell">
            <div className="latarjet-section-heading">
              <p className="latarjet-kicker">Recovery after surgery</p>
              <h2 id="ankle-recovery-title">A progressive return to ankle function and stability.</h2>
            </div>
            <ol className="latarjet-stepper" style={{ "--fill-n": phase / (recoveryPhases.length - 1) }}>
              {recoveryPhases.map((recoveryPhase, index) => {
                const state = index === phase ? "is-active" : index < phase ? "is-done" : "";
                return (
                  <li key={recoveryPhase.stage} className={`latarjet-step ${state}`}>
                    <button
                      type="button"
                      onClick={() => setPhase(index)}
                      aria-current={index === phase ? "step" : undefined}
                    >
                      <span className="latarjet-step__node">
                        {index < phase ? <Check size={20} strokeWidth={2.6} aria-hidden="true" /> : index + 1}
                      </span>
                      <span className="latarjet-step__name">{recoveryPhase.stage}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <div className="latarjet-phase" key={phase}>
              <div>
                <p className="latarjet-phase__stage">Phase {phase + 1} of {recoveryPhases.length} · {currentPhase.stage}</p>
                <h3>{currentPhase.title}</h3>
                <p>{currentPhase.text}</p>
              </div>
              <div className="latarjet-phase__nav">
                <button type="button" aria-label="Previous phase" disabled={phase === 0} onClick={() => setPhase(phase - 1)}>
                  <ArrowLeft size={20} />
                </button>
                <button type="button" aria-label="Next phase" disabled={phase === recoveryPhases.length - 1} onClick={() => setPhase(phase + 1)}>
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="latarjet-cta" id="appointment" aria-labelledby="ankle-cta-title">
          <div className="latarjet-shell">
            <div className="latarjet-cta__card">
              <div className="latarjet-cta__text">
                <p className="latarjet-kicker latarjet-kicker--gold">Expert care starts here</p>
                <h2 id="ankle-cta-title">Ready to discuss ankle treatment?</h2>
                <p className="latarjet-cta__loc">
                  <MapPin size={18} aria-hidden="true" />
                  Consult the ESMI team at Excelcare Hospital, Banashankari, Bengaluru.
                </p>
              </div>
              <a className="latarjet-button latarjet-button--gold" href="/contact">
                <CalendarCheck size={18} aria-hidden="true" /> Request Appointment
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
