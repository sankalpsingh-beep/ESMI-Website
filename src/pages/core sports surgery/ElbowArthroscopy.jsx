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
    title: "Minimally invasive care for elbow conditions",
    text: "Elbow arthroscopy uses small keyhole incisions to diagnose and treat conditions such as sports injuries, loose bodies, cartilage damage, posterior impingement, and persistent pain. ESMI performs arthroscopy for loose body removal, posterior impingement, OCD lesions, and resistant tennis or golfer's elbow.",
  },
  {
    label: "Personalised care",
    title: "Treatment based on the source of your symptoms",
    text: "Clinical assessment and imaging help identify the underlying problem. Depending on the condition, arthroscopy may address cartilage injuries, remove loose fragments, manage impingement, or treat chronic tendon disorders while preserving healthy joint structures.",
  },
  {
    label: "Rehabilitation",
    title: "Restoring movement, grip, and arm function",
    text: "Structured physiotherapy and progressive rehabilitation focus on elbow mobility, muscle strength, grip function, and upper-limb stability. A guided recovery programme also helps prevent stiffness and supports a confident return to work, sport, and daily activities.",
  },
];

const indicationChips = [
  "Loose bodies or cartilage injury",
  "Posterior elbow impingement",
  "OCD or osteochondral lesions",
  "Tennis or golfer's elbow not improving with conservative care",
];

const understandingPanels = [
  {
    short: "Why it's done",
    question: "Why is elbow arthroscopy performed?",
    points: [
      "Treats painful conditions that have not improved with non-surgical care",
      "Removes loose bodies and addresses cartilage injury",
      "Relieves impingement and treats selected tendon disorders",
    ],
    answer:
      "Elbow arthroscopy may be used for painful elbow conditions that do not improve with medication, physiotherapy, or activity modification. It allows the surgeon to remove loose bodies, treat cartilage damage, relieve impingement, or address chronic tendon disorders, with the aim of restoring movement and function.",
  },
  {
    short: "When it's advised",
    question: "When may elbow arthroscopy be recommended?",
    points: [
      "Persistent pain or restricted movement",
      "Loose bodies, cartilage injury, or posterior impingement",
      "Chronic tennis or golfer's elbow despite conservative care",
    ],
    answer:
      "Elbow arthroscopy may be recommended for persistent pain, loose bodies, cartilage injuries, posterior impingement, osteochondral defects, or chronic tennis or golfer's elbow that has not responded to conservative treatment. Clinical evaluation and imaging help determine whether arthroscopic surgery is appropriate.",
  },
  {
    short: "Benefits",
    question: "What are the benefits of elbow arthroscopy?",
    points: [
      "Small incisions with limited soft tissue disruption",
      "Can improve movement, pain, and elbow function",
      "Supports a progressive return to work and sports",
    ],
    answer:
      "Elbow arthroscopy uses small incisions and can limit soft tissue disruption. Depending on the condition treated, it may relieve pain, restore joint movement, improve stability and upper-limb function, and support a return to work and sports when combined with structured rehabilitation.",
  },
  {
    short: "How it's done",
    question: "How is elbow arthroscopy performed?",
    points: [
      "A camera and instruments enter through keyhole incisions",
      "Loose bodies or damaged tissue may be removed or treated",
      "Impingement and selected tendon problems may be addressed",
    ],
    answer:
      "The surgeon examines the elbow joint using an arthroscope and specialised instruments inserted through small keyhole incisions. Treatment may include removing loose bodies, repairing cartilage damage, relieving impingement, or addressing chronic tendon pathology. The minimally invasive approach provides visualization while limiting surgical trauma.",
  },
];

const recoveryPhases = [
  {
    stage: "Early recovery",
    title: "Comfort, swelling & gentle movement",
    text: "Early physiotherapy focuses on reducing pain and swelling while beginning elbow range-of-motion work according to the surgical plan.",
  },
  {
    stage: "Mobility",
    title: "Restore flexibility and elbow movement",
    text: "Guided exercises progressively restore elbow flexibility and movement while helping prevent stiffness.",
  },
  {
    stage: "Strength",
    title: "Grip strength & upper-limb stability",
    text: "Progressive strengthening builds grip function, muscle strength, and stability through the arm.",
  },
  {
    stage: "Return",
    title: "Functional and activity-specific training",
    text: "Follow-up assessments guide a safe return to physically demanding work, recreation, and sport.",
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
      id="elbow-tabpanel"
      aria-labelledby={`elbow-tab-${index}`}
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

export default function ElbowArthroscopy() {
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
          aria-labelledby="elbow-title"
          style={{ "--latarjet-hero-image": 'url("/images/services/core-surgery/08.png")' }}
        >
          <div className="latarjet-shell latarjet-hero__grid">
            <div className="latarjet-hero__content">
              <p className="latarjet-kicker latarjet-kicker--gold">Core Sports Medicine Surgery</p>
              <h1 id="elbow-title"><span>Elbow Arthroscopy</span></h1>
              <p className="latarjet-hero__lead">
                Advanced arthroscopic elbow care to relieve pain and improve joint mobility.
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
                  onClick={() => scrollToSection("elbow-understanding")}
                >
                  Understand the Procedure
                </button>
              </div>
            </div>
            <aside className="latarjet-hero__card" aria-label="Conditions elbow arthroscopy may address">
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

        <section className="latarjet-overview" aria-labelledby="elbow-overview-title">
          <div className="latarjet-shell">
            <div className="latarjet-section-heading">
              <p className="latarjet-kicker">The ESMI approach</p>
              <h2 id="elbow-overview-title">Personalised care for elbow pain and restricted movement.</h2>
            </div>
            <CoreSurgeryOverviewCards cards={overviewCards} />
          </div>
        </section>

        <section
          className="latarjet-understanding"
          id="elbow-understanding"
          aria-labelledby="elbow-understanding-title"
        >
          <div className="latarjet-shell">
            <div className="latarjet-section-heading latarjet-section-heading--glass">
              <p className="latarjet-kicker latarjet-kicker--gold">Understanding the procedure</p>
              <h2 id="elbow-understanding-title">What to know about elbow arthroscopy.</h2>
            </div>
            <div className="latarjet-split">
              <div className="latarjet-tabs" role="tablist" aria-label="Elbow arthroscopy questions">
                {understandingPanels.map((panel, index) => (
                  <button
                    key={panel.question}
                    type="button"
                    role="tab"
                    id={`elbow-tab-${index}`}
                    aria-selected={index === openPanel}
                    aria-controls="elbow-tabpanel"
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

        <section className="latarjet-recovery" aria-labelledby="elbow-recovery-title">
          <div className="latarjet-shell">
            <div className="latarjet-section-heading">
              <p className="latarjet-kicker">Recovery after surgery</p>
              <h2 id="elbow-recovery-title">A structured return to movement and arm function.</h2>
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

        <section className="latarjet-cta" id="appointment" aria-labelledby="elbow-cta-title">
          <div className="latarjet-shell">
            <div className="latarjet-cta__card">
              <div className="latarjet-cta__text">
                <p className="latarjet-kicker latarjet-kicker--gold">Expert care starts here</p>
                <h2 id="elbow-cta-title">Ready to discuss elbow treatment?</h2>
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