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
    title: "Minimally invasive hip preservation",
    text: "Hip arthroscopy uses small keyhole incisions to diagnose and treat persistent hip pain, sports injuries, femoroacetabular impingement (FAI), labral tears, and other intra-articular problems. ESMI specializes in arthroscopy for FAI, labral repair, and cam or pincer resection to preserve the natural hip joint.",
  },
  {
    label: "Personalized care",
    title: "Treatment guided by careful assessment",
    text: "Clinical assessment and advanced imaging help identify the cause of pain and restricted movement. Hip arthroscopy may allow precise treatment of labral tears, cartilage damage, impingement, and loose bodies while preserving healthy joint structures.",
  },
  {
    label: "Rehabilitation",
    title: "A supported return to movement and activity",
    text: "Personalized physiotherapy focuses on restoring hip strength, mobility, balance, and functional movement. Rehabilitation is tailored to the procedure, protects repaired tissues, and gradually prepares patients to return to work, recreation, and sport.",
  },
];

const indicationChips = [
  "Femoroacetabular impingement (FAI)",
  "Labral tear or cartilage injury",
  "Loose bodies or limited hip movement",
  "Persistent symptoms despite conservative care",
];

const understandingPanels = [
  {
    short: "Why it's done",
    question: "Why is hip arthroscopy performed?",
    points: [
      "Treats pain and movement restriction inside the hip joint",
      "Addresses labral tears, cartilage injury, and impingement",
      "Aims to preserve the natural hip joint",
    ],
    answer:
      "Hip arthroscopy may be used for painful hip conditions that do not improve with medication, physiotherapy, or activity modification. It can help repair labral tears and cartilage, correct bone abnormalities, remove loose bodies, and relieve impingement. Treatment aims to improve function, reduce pain, and preserve the natural joint.",
  },
  {
    short: "When it's advised",
    question: "When may hip arthroscopy be recommended?",
    points: [
      "Persistent hip pain or femoroacetabular impingement",
      "Labral tears, cartilage injuries, or loose bodies",
      "Limited movement despite conservative treatment",
    ],
    answer:
      "Hip arthroscopy may be recommended for persistent hip pain, femoroacetabular impingement, labral tears, cartilage injuries, loose bodies, or limited movement despite conservative treatment. It may be considered for athletes and active people whose symptoms affect sport or everyday activity. Examination and imaging help determine whether it is appropriate.",
  },
  {
    short: "Benefits",
    question: "What are the benefits of hip arthroscopy?",
    points: [
      "Small incisions and minimal soft tissue disruption",
      "Can improve pain, flexibility, and hip mobility",
      "Supports a return to work, sport, and daily activity",
    ],
    answer:
      "Hip arthroscopy uses small incisions and can minimize soft tissue damage. Depending on the condition, treatment may improve hip mechanics, relieve pain, and restore flexibility and mobility while preserving the natural joint. Structured rehabilitation supports a progressive return to activity.",
  },
  {
    short: "How it's done",
    question: "How is hip arthroscopy performed?",
    points: [
      "A camera and instruments enter through small incisions",
      "Labral tears and cartilage injuries may be treated",
      "Abnormal cam/pincer bone and loose bodies may be addressed",
    ],
    answer:
      "The surgeon examines the hip using an arthroscope and specialized instruments inserted through small keyhole incisions. Depending on the findings, labral tears may be repaired, abnormal bone causing impingement reshaped, loose bodies removed, and cartilage injuries treated. This minimally invasive approach provides visualization while limiting tissue damage.",
  },
];

const recoveryPhases = [
  {
    stage: "Early recovery",
    title: "Pain control & protected movement",
    text: "Early rehabilitation focuses on comfort and gradually restoring hip movement while protecting tissues treated during surgery.",
  },
  {
    stage: "Mobility",
    title: "Flexibility & gait correction",
    text: "Guided exercises progressively improve hip flexibility and walking mechanics according to the procedure-specific plan.",
  },
  {
    stage: "Strength",
    title: "Progressive strength & balance",
    text: "Strength and balance training rebuild hip control and functional movement as recovery allows.",
  },
  {
    stage: "Return",
    title: "Functional & sport-specific rehabilitation",
    text: "Follow-up assessments guide a safe return to work, recreation, and sport through gradual activity-specific training.",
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
      id="hip-tabpanel"
      aria-labelledby={`hip-tab-${index}`}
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

export default function HipArthroscopy() {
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
          aria-labelledby="hip-title"
          style={{ "--latarjet-hero-image": 'url("/images/services/core-surgery/09.png")' }}
        >
          <div className="latarjet-shell latarjet-hero__grid">
            <div className="latarjet-hero__content">
              <p className="latarjet-kicker latarjet-kicker--gold">Core Sports Medicine Surgery</p>
              <h1 id="hip-title"><span>Hip Arthroscopy</span></h1>
              <p className="latarjet-hero__lead">
                Minimally invasive hip preservation to reduce pain and restore natural movement.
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
                  onClick={() => scrollToSection("hip-understanding")}
                >
                  Understand the Procedure
                </button>
              </div>
            </div>
            <aside className="latarjet-hero__card" aria-label="Conditions hip arthroscopy may address">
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

        <section className="latarjet-overview" aria-labelledby="hip-overview-title">
          <div className="latarjet-shell">
            <div className="latarjet-section-heading">
              <p className="latarjet-kicker">The ESMI approach</p>
              <h2 id="hip-overview-title">Personalized care to preserve hip function.</h2>
            </div>
            <CoreSurgeryOverviewCards cards={overviewCards} />
          </div>
        </section>

        <section
          className="latarjet-understanding"
          id="hip-understanding"
          aria-labelledby="hip-understanding-title"
        >
          <div className="latarjet-shell">
            <div className="latarjet-section-heading latarjet-section-heading--glass">
              <p className="latarjet-kicker latarjet-kicker--gold">Understanding the procedure</p>
              <h2 id="hip-understanding-title">What to know about hip arthroscopy.</h2>
            </div>
            <div className="latarjet-split">
              <div className="latarjet-tabs" role="tablist" aria-label="Hip arthroscopy questions">
                {understandingPanels.map((panel, index) => (
                  <button
                    key={panel.question}
                    type="button"
                    role="tab"
                    id={`hip-tab-${index}`}
                    aria-selected={index === openPanel}
                    aria-controls="hip-tabpanel"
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

        <section className="latarjet-recovery" aria-labelledby="hip-recovery-title">
          <div className="latarjet-shell">
            <div className="latarjet-section-heading">
              <p className="latarjet-kicker">Recovery after surgery</p>
              <h2 id="hip-recovery-title">A gradual, procedure-specific return to activity.</h2>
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

        <section className="latarjet-cta" id="appointment" aria-labelledby="hip-cta-title">
          <div className="latarjet-shell">
            <div className="latarjet-cta__card">
              <div className="latarjet-cta__text">
                <p className="latarjet-kicker latarjet-kicker--gold">Expert care starts here</p>
                <h2 id="hip-cta-title">Ready to discuss hip treatment?</h2>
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