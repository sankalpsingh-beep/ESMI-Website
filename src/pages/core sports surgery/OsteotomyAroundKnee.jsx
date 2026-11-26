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
    label: "Joint preservation",
    title: "Realigning the knee to reduce painful pressure",
    text: "High Tibial Osteotomy (HTO) and Distal Femoral Osteotomy (DFO) correct abnormal leg alignment and reduce pressure on damaged areas of the knee. They may be considered for selected young, active patients with early arthritis, cartilage damage, or ligament-related instability, with the aim of preserving the natural joint.",
  },
  {
    label: "Personalised planning",
    title: "A correction planned around your alignment",
    text: "Clinical assessment and advanced imaging help the team determine the source of malalignment and the correction needed. HTO or DFO can redistribute body weight toward healthier cartilage and improve knee biomechanics. Each treatment plan is individualized to the patient's condition and functional goals.",
  },
  {
    label: "Comprehensive care",
    title: "Integrated treatment for complex knee problems",
    text: "Osteotomy is part of a wider joint-preservation approach that includes precise planning, surgery, and structured rehabilitation. In selected patients, it may be combined with cartilage restoration, meniscus transplantation, or ligament reconstruction to address more than one knee problem.",
  },
];

const indicationChips = [
  "Bow-legged or knock-kneed alignment",
  "Early knee arthritis or cartilage damage",
  "Meniscus deficiency or ligament instability",
  "Young and physically active patients",
];

const understandingPanels = [
  {
    short: "Why it's done",
    question: "Why is osteotomy around the knee performed?",
    points: [
      "Corrects abnormal leg alignment",
      "Shifts load away from damaged cartilage",
      "Helps preserve the natural knee joint",
    ],
    answer:
      "Osteotomy corrects abnormal leg alignment that causes uneven pressure in the knee. By shifting weight away from the damaged compartment, it can reduce pain, slow cartilage degeneration, improve knee function, and preserve the natural joint. In appropriately selected younger patients, it may be an alternative to knee replacement.",
  },
  {
    short: "When it's advised",
    question: "When may HTO or DFO be recommended?",
    points: [
      "Bow-legged or knock-kneed alignment with knee symptoms",
      "Early arthritis, cartilage defects, or meniscus deficiency",
      "Ligament instability associated with malalignment",
    ],
    answer:
      "HTO or DFO may be recommended for patients with bow-legged or knock-kneed alignment, early arthritis, cartilage defects, meniscus deficiency, or ligament instability associated with malalignment. It may suit young, active people seeking to maintain activity while delaying knee replacement. Examination and standing alignment X-rays help guide procedure selection.",
  },
  {
    short: "Benefits",
    question: "What are the benefits of knee osteotomy?",
    points: [
      "Preserves the natural knee in selected patients",
      "Reduces stress on damaged cartilage",
      "Can improve pain, walking, and activity function",
    ],
    answer:
      "Osteotomy aims to preserve the natural knee by correcting alignment and reducing stress on damaged cartilage. It may relieve pain, improve walking and joint mechanics, support sports participation, and delay arthritis progression. Rehabilitation is an important part of restoring mobility and function.",
  },
  {
    short: "How it's done",
    question: "How are HTO and DFO performed?",
    points: [
      "HTO realigns the upper tibia; DFO realigns the lower femur",
      "The corrected bone position redistributes knee loading",
      "A plate and screws stabilize the bone while it heals",
    ],
    answer:
      "The surgeon makes a carefully planned cut in the upper tibia for HTO or the lower femur for DFO, then realigns the bone to redistribute body weight across the knee. A specialised plate and screws hold the corrected position while the bone heals. Depending on the patient's condition, cartilage, meniscus, or ligament procedures may also be performed.",
  },
];

const recoveryPhases = [
  {
    stage: "Bone healing",
    title: "Protecting the corrected alignment",
    text: "Early recovery focuses on protecting the osteotomy and allowing the bone to heal, following the care team's guidance on movement and weight-bearing.",
  },
  {
    stage: "Mobility",
    title: "Restoring knee movement",
    text: "Supervised physiotherapy gradually works on knee range of motion while respecting the healing bone and surgical plan.",
  },
  {
    stage: "Strength",
    title: "Gait, balance & muscle control",
    text: "Rehabilitation progresses through gait training, balance exercises, and functional strengthening as healing allows.",
  },
  {
    stage: "Return",
    title: "Activity-specific rehabilitation & follow-up",
    text: "Follow-up visits and imaging monitor bone healing and help guide an appropriate return to work, recreation, and sport.",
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
      id="osteotomy-tabpanel"
      aria-labelledby={`osteotomy-tab-${index}`}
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

export default function OsteotomyAroundKnee() {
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
          aria-labelledby="osteotomy-title"
          style={{ "--latarjet-hero-image": 'url("/images/services/core-surgery/05.png")' }}
        >
          <div className="latarjet-shell latarjet-hero__grid">
            <div className="latarjet-hero__content">
              <p className="latarjet-kicker latarjet-kicker--gold">Core Sports Medicine Surgery</p>
              <h1 id="osteotomy-title"><span>Knee Realignment Osteotomy (HTO / DFO)</span></h1>
              <p className="latarjet-hero__lead">
                Precision knee realignment to preserve the joint and improve long-term function.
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
                  onClick={() => scrollToSection("osteotomy-understanding")}
                >
                  Understand the Procedure
                </button>
              </div>
            </div>
            <aside className="latarjet-hero__card" aria-label="When osteotomy may be considered">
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

        <section className="latarjet-overview" aria-labelledby="osteotomy-overview-title">
          <div className="latarjet-shell">
            <div className="latarjet-section-heading">
              <p className="latarjet-kicker">The ESMI approach</p>
              <h2 id="osteotomy-overview-title">Joint preservation through personalised knee alignment.</h2>
            </div>
            <CoreSurgeryOverviewCards cards={overviewCards} />
          </div>
        </section>

        <section
          className="latarjet-understanding"
          id="osteotomy-understanding"
          aria-labelledby="osteotomy-understanding-title"
        >
          <div className="latarjet-shell">
            <div className="latarjet-section-heading latarjet-section-heading--glass">
              <p className="latarjet-kicker latarjet-kicker--gold">Understanding the procedure</p>
              <h2 id="osteotomy-understanding-title">What to know about HTO and DFO.</h2>
            </div>
            <div className="latarjet-split">
              <div className="latarjet-tabs" role="tablist" aria-label="Knee osteotomy questions">
                {understandingPanels.map((panel, index) => (
                  <button
                    key={panel.question}
                    type="button"
                    role="tab"
                    id={`osteotomy-tab-${index}`}
                    aria-selected={index === openPanel}
                    aria-controls="osteotomy-tabpanel"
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

        <section className="latarjet-recovery" aria-labelledby="osteotomy-recovery-title">
          <div className="latarjet-shell">
            <div className="latarjet-section-heading">
              <p className="latarjet-kicker">Recovery after surgery</p>
              <h2 id="osteotomy-recovery-title">A structured programme guided by bone healing.</h2>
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

        <section className="latarjet-cta" id="appointment" aria-labelledby="osteotomy-cta-title">
          <div className="latarjet-shell">
            <div className="latarjet-cta__card">
              <div className="latarjet-cta__text">
                <p className="latarjet-kicker latarjet-kicker--gold">Expert care starts here</p>
                <h2 id="osteotomy-cta-title">Ready to discuss knee joint preservation?</h2>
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