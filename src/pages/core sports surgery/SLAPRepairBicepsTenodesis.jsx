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
    title: "Arthroscopic treatment for labral and biceps injuries",
    text: "SLAP (superior labrum anterior to posterior) tears and biceps tendon injuries can cause shoulder pain, especially in athletes, overhead workers, and active people. Repetitive overhead movement, sports trauma, falls, or shoulder instability may contribute. ESMI offers arthroscopic SLAP repair and biceps tenodesis to relieve pain and restore shoulder function.",
  },
  {
    label: "Personalised care",
    title: "The right procedure for your shoulder",
    text: "The shoulder team evaluates the injury, age, activity level, occupation, and functional needs before recommending treatment. Depending on the condition, care may involve repairing the labrum or repositioning the damaged biceps tendon with tenodesis. The aim is to restore shoulder stability, strength, and long-term function.",
  },
  {
    label: "Rehabilitation",
    title: "A supported path from surgery to activity",
    text: "Treatment combines assessment and imaging with arthroscopic surgery when appropriate, personalised physiotherapy, and progressive rehabilitation. The programme focuses on mobility, strength, flexibility, and function while protecting healing tissues, with follow-up to guide a safe return to work and sport.",
  },
];

const indicationChips = [
  "Symptomatic SLAP tear",
  "Biceps tendon injury",
  "Persistent shoulder pain or instability",
  "Overhead athletes and active workers",
];

const understandingPanels = [
  {
    short: "Why it's done",
    question: "Why are SLAP repair or biceps tenodesis performed?",
    points: [
      "Address pain from labral or biceps tendon injury",
      "Restore shoulder stability and function",
      "Improve movement for daily and overhead activity",
    ],
    answer:
      "SLAP repair or biceps tenodesis may be performed to relieve persistent shoulder pain, restore stability, and improve function caused by a labral tear or biceps tendon injury. Without appropriate treatment, symptoms can include ongoing pain, weakness, reduced range of motion, and difficulty with overhead activities or sports.",
  },
  {
    short: "When it's advised",
    question: "When is surgery recommended?",
    points: [
      "Symptomatic SLAP tears or biceps tendon injuries",
      "Shoulder instability or pain that persists",
      "When conservative treatment has not helped",
    ],
    answer:
      "Surgery may be recommended for symptomatic SLAP tears, biceps tendon injuries, shoulder instability, or persistent pain that does not improve with conservative treatment. It is often considered for throwing or overhead athletes, active people, and patients whose work involves repetitive shoulder movement. Examination and MRI help guide the procedure choice.",
  },
  {
    short: "Benefits",
    question: "What are the benefits of arthroscopic treatment?",
    points: [
      "Small keyhole incisions and limited soft tissue disruption",
      "Relief of pain with improved shoulder stability",
      "A structured path back to work and sport",
    ],
    answer:
      "Arthroscopic treatment uses small incisions and may reduce postoperative pain and soft tissue disruption compared with more invasive approaches. The procedure aims to restore shoulder stability, improve strength, relieve pain, and support rehabilitation toward work, recreation, and sports.",
  },
  {
    short: "How it's done",
    question: "What happens during SLAP repair or biceps tenodesis?",
    points: [
      "A camera and instruments are inserted through small incisions",
      "Suture anchors reattach the torn labrum during SLAP repair",
      "Tenodesis reattaches the biceps tendon to the upper arm bone",
    ],
    answer:
      "The procedure is performed arthroscopically using a high-definition camera and specialised instruments. For SLAP repair, the torn labrum is reattached to the shoulder socket using suture anchors. For biceps tenodesis, the damaged tendon is released from its original attachment and secured to the upper arm bone to relieve pain while preserving strength and function.",
  },
];

const recoveryPhases = [
  {
    stage: "Protection",
    title: "Sling support & tissue protection",
    text: "The arm is supported in a sling at first to protect the repaired labrum or biceps tendon while healing begins.",
  },
  {
    stage: "Mobility",
    title: "Guided movement & flexibility",
    text: "Supervised physiotherapy gradually restores shoulder mobility and flexibility while following the surgeon's precautions.",
  },
  {
    stage: "Strength",
    title: "Progressive strength & stability",
    text: "As recovery advances, progressive exercises rebuild shoulder strength, control, and stability.",
  },
  {
    stage: "Return",
    title: "Functional & sport-specific training",
    text: "Follow-up assessments guide conditioning and a safe return to work, recreation, and competitive sports.",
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
      id="slap-tabpanel"
      aria-labelledby={`slap-tab-${index}`}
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

export default function SLAPRepairBicepsTenodesis() {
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
          aria-labelledby="slap-title"
          style={{ "--latarjet-hero-image": 'url("/images/services/core-surgery/03.png")' }}
        >
          <div className="latarjet-shell latarjet-hero__grid">
            <div className="latarjet-hero__content">
              <p className="latarjet-kicker latarjet-kicker--gold">Core Sports Medicine Surgery</p>
              <h1 id="slap-title"><span>SLAP Repair &amp; Biceps Tenodesis</span></h1>
              <p className="latarjet-hero__lead">
                Advanced arthroscopic shoulder care to relieve pain and restore overhead function.
              </p>
              <div className="latarjet-hero__actions">
                <button
                  type="button"
                  className="latarjet-button latarjet-button--gold"
                  onClick={() => window.location.assign("/contact")}
                >
                  Book a consultation <ArrowRight size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="latarjet-button latarjet-button--outline"
                  onClick={() => scrollToSection("slap-understanding")}
                >
                  Understand the Procedure
                </button>
              </div>
            </div>
            <aside className="latarjet-hero__card" aria-label="Who may be considered for treatment">
              <p className="latarjet-hero__card-title">Who it may help</p>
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

        <section className="latarjet-overview" aria-labelledby="slap-overview-title">
          <div className="latarjet-shell">
            <div className="latarjet-section-heading">
              <p className="latarjet-kicker">The ESMI approach</p>
              <h2 id="slap-overview-title">Personalised care for labral and biceps injuries.</h2>
            </div>
            <CoreSurgeryOverviewCards cards={overviewCards} />
          </div>
        </section>

        <section
          className="latarjet-understanding"
          id="slap-understanding"
          aria-labelledby="slap-understanding-title"
        >
          <div className="latarjet-shell">
            <div className="latarjet-section-heading latarjet-section-heading--glass">
              <p className="latarjet-kicker latarjet-kicker--gold">Understanding the procedure</p>
              <h2 id="slap-understanding-title">Choosing the right approach for your shoulder.</h2>
            </div>
            <div className="latarjet-split">
              <div className="latarjet-tabs" role="tablist" aria-label="SLAP and biceps procedure questions">
                {understandingPanels.map((panel, index) => (
                  <button
                    key={panel.question}
                    type="button"
                    role="tab"
                    id={`slap-tab-${index}`}
                    aria-selected={index === openPanel}
                    aria-controls="slap-tabpanel"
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

        <section className="latarjet-recovery" aria-labelledby="slap-recovery-title">
          <div className="latarjet-shell">
            <div className="latarjet-section-heading">
              <p className="latarjet-kicker">Recovery after surgery</p>
              <h2 id="slap-recovery-title">A gradual, supervised return to shoulder function.</h2>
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

        <section className="latarjet-cta" id="appointment" aria-labelledby="slap-cta-title">
          <div className="latarjet-shell">
            <div className="latarjet-cta__card">
              <div className="latarjet-cta__text">
                <p className="latarjet-kicker latarjet-kicker--gold">Expert care starts here</p>
                <h2 id="slap-cta-title">Ready to discuss your shoulder treatment?</h2>
                <p className="latarjet-cta__loc">
                  <MapPin size={18} aria-hidden="true" />
                  Consult the ESMI team at Excelcare Hospital, Banashankari, Bengaluru.
                </p>
              </div>
              <a className="latarjet-button latarjet-button--gold" href="/contact">
                <CalendarCheck size={18} aria-hidden="true" /> Book a consultation
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}