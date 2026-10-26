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
    title: "Advanced AC Joint Reconstruction for Shoulder Stability",
    text: "The acromioclavicular (AC) joint connects the collarbone to the shoulder blade and helps maintain normal shoulder movement and stability. Falls, cycling accidents, contact sports, and direct trauma can injure its supporting ligaments. At ESMI, arthroscopic and open reconstruction techniques restore alignment, relieve pain, and support a return to an active lifestyle.",
  },
  {
    label: "Personalized care",
    title: "A treatment plan built around your injury",
    text: "Every AC joint injury is different. The shoulder team assesses ligament damage, joint stability, activity level, and functional demands before recommending surgery. Reconstruction restores collarbone alignment and rebuilds the supporting ligaments, with personalized rehabilitation to regain strength, mobility, and confidence.",
  },
  {
    label: "Rehabilitation",
    title: "Comprehensive care from diagnosis to return to activity",
    text: "Care combines clinical assessment, imaging, surgery when appropriate, and evidence-based rehabilitation. Physiotherapy restores flexibility, strength, stability, and functional movement while protecting the reconstructed ligaments as they heal. Follow-up supports a safe return to work, recreation, and sport.",
  },
];

const indicationChips = [
  "Acute Grade III–V AC joint separation",
  "Chronic AC joint instability",
  "Persistent pain or visible deformity",
  "Active athletes and manual workers",
];

const understandingPanels = [
  {
    short: "Why it's done",
    question: "Why is AC Joint Reconstruction performed?",
    points: [
      "Restores stability after severe ligament tears",
      "Improves shoulder alignment and function",
      "Helps address pain, weakness, and deformity",
    ],
    answer:
      "AC Joint Reconstruction is used for severe injuries where the supporting ligaments have been completely torn. Without appropriate treatment, patients may have chronic pain, shoulder weakness, visible deformity, reduced arm function, and difficulty with overhead activities. Reconstruction restores joint alignment and helps improve shoulder function.",
  },
  {
    short: "When it's advised",
    question: "When is AC Joint Reconstruction recommended?",
    points: [
      "Acute Grade III–V AC joint separation",
      "Chronic instability or persistent symptoms",
      "When non-surgical treatment has not helped",
    ],
    answer:
      "Reconstruction may be recommended for acute Grade III–V AC joint separations, chronic instability, persistent pain, shoulder deformity, or failure of conservative treatment. It may be especially beneficial for athletes, manual workers, and active people who need shoulder stability and strength. Examination and imaging help guide the technique.",
  },
  {
    short: "Benefits",
    question: "What are the benefits of AC Joint Reconstruction?",
    points: [
      "Restores normal shoulder alignment and stability",
      "Supports improved strength, mobility, and pain relief",
      "Helps patients return to lifting, work, and sport",
    ],
    answer:
      "AC Joint Reconstruction restores shoulder alignment, improves joint stability, relieves pain, and can enhance shoulder strength and mobility. Alongside structured rehabilitation, it supports confidence with lifting, overhead movements, and sports, and helps reduce the risk of ongoing instability and arthritis.",
  },
  {
    short: "How it's done",
    question: "How is AC Joint Reconstruction performed?",
    points: [
      "Arthroscopic, open, or combined techniques are used",
      "The displaced collarbone is repositioned",
      "Damaged ligaments are rebuilt with grafts or fixation",
    ],
    answer:
      "The approach depends on injury severity and how long ago it occurred. The surgeon repositions the collarbone and reconstructs the damaged ligaments using a graft or specialized fixation devices to restore joint alignment. A structured rehabilitation programme follows to support safe recovery.",
  },
];

const recoveryPhases = [
  {
    stage: "Protection",
    title: "Sling support & protected movement",
    text: "The arm is supported in a sling while the reconstructed ligaments begin to heal. Guided movement is introduced in line with the treating team's instructions.",
  },
  {
    stage: "Mobility",
    title: "Gradual return of shoulder movement",
    text: "Supervised physiotherapy progressively restores shoulder flexibility and range of motion while protecting the reconstruction.",
  },
  {
    stage: "Strength",
    title: "Progressive strengthening & stability",
    text: "As healing advances, exercises build shoulder strength, stability, and control for everyday and occupational demands.",
  },
  {
    stage: "Return",
    title: "Functional training & follow-up",
    text: "Follow-up assessments guide functional and sport-specific conditioning and help determine a safe return to work, recreation, and sport.",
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
      id="ac-joint-tabpanel"
      aria-labelledby={`ac-joint-tab-${index}`}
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

export default function ACJointReconstruction() {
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
          aria-labelledby="ac-joint-title"
          style={{ "--latarjet-hero-image": 'url("/images/services/core-surgery/02.png")' }}
        >
          <div className="latarjet-shell latarjet-hero__grid">
            <div className="latarjet-hero__content">
              <p className="latarjet-kicker latarjet-kicker--gold">Core Sports Medicine Surgery</p>
              <h1 id="ac-joint-title">
                <span>AC Joint Reconstruction</span>
              </h1>
              <p className="latarjet-hero__lead">
                Advanced reconstruction to restore shoulder alignment, stability, and function after AC joint injury.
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
                  onClick={() => scrollToSection("ac-joint-understanding")}
                >
                  Understand the Procedure
                </button>
              </div>
            </div>

            <aside className="latarjet-hero__card" aria-label="When reconstruction may be considered">
              <p className="latarjet-hero__card-title">When it may be considered</p>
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

        <section className="latarjet-overview" aria-labelledby="ac-joint-overview-title">
          <div className="latarjet-shell">
            <div className="latarjet-section-heading">
              <p className="latarjet-kicker">The ESMI approach</p>
              <h2 id="ac-joint-overview-title">Personalized care for lasting shoulder function.</h2>
            </div>
            <CoreSurgeryOverviewCards cards={overviewCards} />
          </div>
        </section>

        <section
          className="latarjet-understanding"
          id="ac-joint-understanding"
          aria-labelledby="ac-joint-understanding-title"
        >
          <div className="latarjet-shell">
            <div className="latarjet-section-heading latarjet-section-heading--glass">
              <p className="latarjet-kicker latarjet-kicker--gold">Understanding the procedure</p>
              <h2 id="ac-joint-understanding-title">What to know about AC joint surgery.</h2>
            </div>

            <div className="latarjet-split">
              <div className="latarjet-tabs" role="tablist" aria-label="AC joint procedure questions">
                {understandingPanels.map((panel, index) => (
                  <button
                    key={panel.question}
                    type="button"
                    role="tab"
                    id={`ac-joint-tab-${index}`}
                    aria-selected={index === openPanel}
                    aria-controls="ac-joint-tabpanel"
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

        <section className="latarjet-recovery" aria-labelledby="ac-joint-recovery-title">
          <div className="latarjet-shell">
            <div className="latarjet-section-heading">
              <p className="latarjet-kicker">Recovery after surgery</p>
              <h2 id="ac-joint-recovery-title">A supervised, step-by-step return to shoulder use.</h2>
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

        <section className="latarjet-cta" id="appointment" aria-labelledby="ac-joint-cta-title">
          <div className="latarjet-shell">
            <div className="latarjet-cta__card">
              <div className="latarjet-cta__text">
                <p className="latarjet-kicker latarjet-kicker--gold">Expert care starts here</p>
                <h2 id="ac-joint-cta-title">Ready to discuss AC joint treatment?</h2>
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