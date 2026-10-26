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
    title: "Arthroscopic care for meniscus tears",
    text: "The meniscus cushions the knee, distributes body weight, and supports joint stability. Sports injuries, twisting movements, and age-related changes can cause tears, pain, swelling, locking, and restricted movement. ESMI offers arthroscopic meniscus repair and partial meniscectomy based on the tear's characteristics.",
  },
  {
    label: "Joint preservation",
    title: "Preserve healthy meniscus whenever possible",
    text: "Each tear is assessed individually. When feasible, the team prioritizes meniscus repair to preserve this natural shock absorber. If a tear cannot be repaired, partial meniscectomy removes only the damaged portion while retaining as much healthy tissue as possible.",
  },
  {
    label: "Rehabilitation",
    title: "A recovery plan matched to the procedure",
    text: "Treatment combines accurate diagnosis, minimally invasive surgery, and structured rehabilitation. Physiotherapy restores knee movement, strength, flexibility, balance, and function, with follow-up to guide a safe return to daily activities and sport.",
  },
];

const indicationChips = [
  "Persistent pain, swelling, or restricted movement",
  "Locking or catching symptoms",
  "A repairable meniscus tear",
  "Symptoms not improving with conservative care",
];

const understandingPanels = [
  {
    short: "Why it's done",
    question: "Why is meniscus surgery performed?",
    points: [
      "Relieves symptoms from a torn meniscus",
      "Helps restore knee stability and mechanics",
      "Preserves healthy meniscal tissue where possible",
    ],
    answer:
      "Meniscus surgery may be considered when a tear causes persistent symptoms. Untreated tears can contribute to repeated locking, swelling, instability, cartilage damage, and early osteoarthritis. Treatment aims to preserve healthy meniscal tissue, restore knee mechanics, and help patients return to daily activity and sport.",
  },
  {
    short: "When it's advised",
    question: "When may meniscus surgery be recommended?",
    points: [
      "Persistent pain, swelling, locking, or catching",
      "Restricted movement after conservative treatment",
      "Repairable tears or associated ligament injuries",
    ],
    answer:
      "Surgery may be recommended when conservative treatment has not relieved symptoms, or when a tear causes ongoing pain, swelling, locking, catching, or restricted movement. It may also be considered for athletes and active individuals, and for meniscus injuries associated with ACL or other ligament injuries. The decision depends on tear pattern and location, age, and activity level.",
  },
  {
    short: "Repair or removal",
    question: "How is the choice between repair and meniscectomy made?",
    points: [
      "Tear pattern and location help guide treatment",
      "Repair preserves the meniscus when feasible",
      "Partial meniscectomy removes only damaged tissue",
    ],
    answer:
      "Whenever possible, the surgeon repairs the torn meniscus to preserve its role as the knee's natural shock absorber. If the tear is not suitable for repair, arthroscopic partial meniscectomy removes only the unstable damaged portion while preserving as much healthy meniscal tissue as possible.",
  },
  {
    short: "How it's done",
    question: "How is arthroscopic meniscus surgery performed?",
    points: [
      "A high-definition camera enters through small incisions",
      "Repair uses specialized fixation devices",
      "Meniscectomy trims only the damaged portion",
    ],
    answer:
      "The surgeon uses an arthroscope and specialized instruments through small keyhole incisions. Based on the type and location of the tear, the meniscus is repaired with fixation devices or the damaged portion is removed with a partial meniscectomy. This minimally invasive approach allows targeted treatment while limiting surgical trauma.",
  },
];

const recoveryPhases = [
  {
    stage: "Early recovery",
    title: "Movement & swelling management",
    text: "Rehabilitation begins after surgery with guided exercises to restore knee movement and manage swelling, following the procedure-specific care plan.",
  },
  {
    stage: "Strength",
    title: "Progressive muscle strengthening",
    text: "Exercises gradually rebuild strength around the knee while respecting healing and any precautions after meniscus repair.",
  },
  {
    stage: "Function",
    title: "Balance & functional training",
    text: "Balance and functional exercises help restore control and prepare the knee for everyday and occupational demands.",
  },
  {
    stage: "Return",
    title: "Sport-specific rehabilitation & follow-up",
    text: "Regular assessments guide progression to sport-specific activity and a safe return to work, recreation, and sport based on individual recovery.",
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
      id="meniscus-tabpanel"
      aria-labelledby={`meniscus-tab-${index}`}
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

export default function MeniscusSurgery() {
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
          aria-labelledby="meniscus-title"
          style={{ "--latarjet-hero-image": 'url("/images/services/core-surgery/06.png")' }}
        >
          <div className="latarjet-shell latarjet-hero__grid">
            <div className="latarjet-hero__content">
              <p className="latarjet-kicker latarjet-kicker--gold">Core Sports Medicine Surgery</p>
              <h1 id="meniscus-title"><span>Meniscus Surgery — Repair and Partial Meniscectomy</span></h1>
              <p className="latarjet-hero__lead">
                Joint-preserving arthroscopic surgery to relieve knee symptoms and restore function.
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
                  onClick={() => scrollToSection("meniscus-understanding")}
                >
                  Understand the Procedure
                </button>
              </div>
            </div>
            <aside className="latarjet-hero__card" aria-label="When meniscus surgery may be considered">
              <p className="latarjet-hero__card-title">When it may help</p>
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

        <section className="latarjet-overview" aria-labelledby="meniscus-overview-title">
          <div className="latarjet-shell">
            <div className="latarjet-section-heading">
              <p className="latarjet-kicker">The ESMI approach</p>
              <h2 id="meniscus-overview-title">Personalized treatment with joint preservation in mind.</h2>
            </div>
            <CoreSurgeryOverviewCards cards={overviewCards} />
          </div>
        </section>

        <section
          className="latarjet-understanding"
          id="meniscus-understanding"
          aria-labelledby="meniscus-understanding-title"
        >
          <div className="latarjet-shell">
            <div className="latarjet-section-heading latarjet-section-heading--glass">
              <p className="latarjet-kicker latarjet-kicker--gold">Understanding the procedure</p>
              <h2 id="meniscus-understanding-title">Choosing the right treatment for the tear.</h2>
            </div>
            <div className="latarjet-split">
              <div className="latarjet-tabs" role="tablist" aria-label="Meniscus surgery questions">
                {understandingPanels.map((panel, index) => (
                  <button
                    key={panel.question}
                    type="button"
                    role="tab"
                    id={`meniscus-tab-${index}`}
                    aria-selected={index === openPanel}
                    aria-controls="meniscus-tabpanel"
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

        <section className="latarjet-recovery" aria-labelledby="meniscus-recovery-title">
          <div className="latarjet-shell">
            <div className="latarjet-section-heading">
              <p className="latarjet-kicker">Recovery after surgery</p>
              <h2 id="meniscus-recovery-title">Rehabilitation tailored to repair or partial meniscectomy.</h2>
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

        <section className="latarjet-cta" id="appointment" aria-labelledby="meniscus-cta-title">
          <div className="latarjet-shell">
            <div className="latarjet-cta__card">
              <div className="latarjet-cta__text">
                <p className="latarjet-kicker latarjet-kicker--gold">Expert care starts here</p>
                <h2 id="meniscus-cta-title">Ready to discuss your knee treatment?</h2>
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