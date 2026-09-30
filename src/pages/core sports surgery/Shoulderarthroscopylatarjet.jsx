import { useEffect, useState } from "react";
import { ArrowRight, ArrowLeft, Check, CheckCircle2, ChevronDown, MapPin, CalendarCheck } from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import heroImage from "../../assets/Core sports surgery/Shoulder Arthroscopy.png";
import "../../styles/core sports surgery/Shoulderarthroscopylatarjet.css";

const overviewCards = [
  {
    label: "Overview",
    title: "Advanced Latarjet Surgery for Recurrent Shoulder Instability",
    text: "Recurrent shoulder dislocations can cause significant bone loss from the shoulder socket, making conventional soft tissue repair less effective. The Latarjet or Bone Block procedure is an advanced shoulder stabilization surgery designed to restore bone support and prevent repeated dislocations, helping restore joint stability, reduce pain, and enable a safe return to sports, work and everyday activities.",
  },
  {
    label: "Evaluation",
    title: "Personalized Bone Block Reconstruction for Complex Shoulder Injuries",
    text: "Every patient with shoulder instability requires a comprehensive evaluation to determine the extent of bone loss and soft tissue injury. Our specialists use advanced imaging and clinical assessment to develop individualized treatment plans. The procedure transfers a small section of bone to the front of the shoulder socket, restoring stability and improving joint mechanics.",
  },
  {
    label: "Rehabilitation",
    title: "Comprehensive Shoulder Stabilization with Expert Rehabilitation",
    text: "Successful shoulder stabilization extends beyond surgery. Our multidisciplinary team provides complete care from diagnosis and surgical planning to rehabilitation and return-to-sport assessment, focused on restoring mobility, strength, flexibility and dynamic stability while protecting the repaired structures.",
  },
];

const indicationChips = [
  "Recurrent anterior shoulder instability",
  "Significant glenoid bone loss",
  "Failed previous Bankart repair",
  "Contact and collision-sport athletes",
];

const understandingPanels = [
  {
    short: "Why it's done",
    question: "Why is the Latarjet procedure done?",
    points: [
      "Treats recurrent dislocations with bone loss",
      "Used when earlier stabilization surgery has failed",
      "Restores bone anatomy and joint stability",
    ],
    answer:
      "The Latarjet procedure treats recurrent shoulder dislocations associated with significant bone loss or failed previous stabilization surgery. When the shoulder socket loses bone, soft tissue repairs alone may not provide sufficient stability. The procedure restores the bony anatomy, improves joint stability, reduces the risk of recurrent dislocations, and protects the shoulder from further damage.",
  },
  {
    short: "When it's advised",
    question: "When is Latarjet surgery recommended?",
    points: [
      "Recurrent anterior shoulder instability",
      "Significant glenoid bone loss or failed Bankart repair",
      "Contact athletes and physically active patients",
    ],
    answer:
      "Latarjet surgery is recommended for patients with recurrent anterior shoulder instability, significant glenoid bone loss, failed Bankart repair, contact athletes, or individuals with repeated shoulder dislocations. It is particularly beneficial for active patients who require a stable shoulder for sports, physically demanding occupations, or everyday activities.",
  },
  {
    short: "Benefits",
    question: "What are the benefits of Latarjet / Bone Block surgery?",
    points: [
      "Lower risk of recurrent dislocations",
      "Improved shoulder strength and function",
      "Return to sports and demanding activities",
    ],
    answer:
      "The procedure restores shoulder stability by addressing both soft tissue injury and bone loss. It significantly reduces the risk of recurrent dislocations, improves shoulder strength, enhances joint function, and supports a return to sports and physically demanding activities, while protecting the shoulder from further cartilage damage and long-term instability.",
  },
  {
    short: "How it's done",
    question: "How is Latarjet surgery performed?",
    points: [
      "A small piece of coracoid bone is transferred",
      "Placed at the front of the socket where bone is lost",
      "Secured with specialized fixation, then structured rehab",
    ],
    answer:
      "The procedure involves transferring a small piece of the coracoid bone, along with its attached tendon, to the front of the shoulder socket where bone loss has occurred. The graft is secured with specialized fixation techniques to increase socket stability, followed by a structured rehabilitation programme to restore strength and function safely.",
  },
];

const recoveryPhases = [
  {
    stage: "Protection",
    title: "Sling immobilization & gentle movement",
    text: "The shoulder is protected in a sling while gentle, guided movement exercises begin to preserve early mobility without stressing the graft.",
  },
  {
    stage: "Rebuilding",
    title: "Progressive strengthening & flexibility",
    text: "As healing advances, structured strengthening and flexibility training gradually restore range of motion and load tolerance around the joint.",
  },
  {
    stage: "Retraining",
    title: "Functional & sport-specific rehabilitation",
    text: "Functional drills and sport-specific exercises rebuild coordination, control and confidence in the shoulder under real movement demands.",
  },
  {
    stage: "Clearance",
    title: "Follow-up assessment & return to activity",
    text: "Regular follow-up assessments track healing and function, guiding a safe, individualized return to work, recreation or competitive sport.",
  },
];

const pad = (n) => String(n + 1).padStart(2, "0");

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* Answer card: short points first, full explanation on demand */
function DetailPanel({ panel, index, total, onNext }) {
  const [full, setFull] = useState(false);

  return (
    <div className="latarjet-panel" role="tabpanel" id="latarjet-tabpanel" aria-labelledby={`latarjet-tab-${index}`}>
      <div className="latarjet-panel__top">
        <span>QUESTION {pad(index)}</span>
        <span>{pad(index)} / {String(total).padStart(2, "0")}</span>
      </div>

      <h3>{panel.question}</h3>

      <ul className="latarjet-points">
        {panel.points.map((pt) => (
          <li key={pt}>
            <CheckCircle2 size={20} strokeWidth={1.8} aria-hidden="true" />
            <span>{pt}</span>
          </li>
        ))}
      </ul>

      <div className={`latarjet-more${full ? " is-open" : ""}`}>
        <div className="latarjet-more__inner"><p>{panel.answer}</p></div>
      </div>

      <div className="latarjet-panel__nav">
        <button type="button" className="latarjet-link" aria-expanded={full} onClick={() => setFull(!full)}>
          {full ? "Show less" : "Read full explanation"}
          <ChevronDown size={16} className={full ? "is-flipped" : ""} aria-hidden="true" />
        </button>
        <button type="button" className="latarjet-link" onClick={onNext}>
          Next question <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>

      <div className="latarjet-panel__dots" aria-hidden="true">
        {Array.from({ length: total }).map((_, i) => (
          <span key={i} className={i === index ? "is-active" : ""} />
        ))}
      </div>
    </div>
  );
}

export default function ShoulderArthroscopyLatarjet() {
  const [openPanel, setOpenPanel] = useState(0);
  const [phase, setPhase] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const currentPhase = recoveryPhases[phase];

  return (
    <>
      <Navbar />
      <div className="latarjet-progress" style={{ width: `${progress}%` }} aria-hidden="true" />

      <main className="latarjet-page">
        {/* HERO */}
        <section
          className="latarjet-hero"
          aria-labelledby="latarjet-title"
          style={{ "--latarjet-hero-image": `url("${heroImage}")` }}
        >
          <div className="latarjet-shell latarjet-hero__grid">
            <div className="latarjet-hero__content">
              <p className="latarjet-kicker latarjet-kicker--gold">Core Sports Medicine Surgery</p>
              <h1 id="latarjet-title">
                Shoulder Arthroscopy <span>— Latarjet / Bone Block</span>
              </h1>
              <p className="latarjet-hero__lead">
                Advanced shoulder reconstruction for complex instability and significant bone loss.
              </p>
              <div className="latarjet-hero__actions">
                <button type="button" className="latarjet-button latarjet-button--gold" onClick={() => scrollToSection("appointment")}>
                  Book an Appointment <ArrowRight size={18} aria-hidden="true" />
                </button>
                <button type="button" className="latarjet-button latarjet-button--outline" onClick={() => scrollToSection("latarjet-understanding")}>
                  Understand the Procedure
                </button>
              </div>
            </div>

            <aside className="latarjet-hero__card" aria-label="Who this procedure is for">
              <p className="latarjet-hero__card-title">Who it is for</p>
              <ul>
                {indicationChips.map((chip) => (
                  <li key={chip}>
                    <span className="latarjet-tick"><Check size={14} strokeWidth={3} aria-hidden="true" /></span>
                    {chip}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        {/* OVERVIEW */}
        <section className="latarjet-overview" aria-labelledby="latarjet-overview-title">
          <div className="latarjet-shell">
            <div className="latarjet-section-heading">
              <p className="latarjet-kicker">The ESMI approach</p>
              <h2 id="latarjet-overview-title">Restoring the socket, not just the soft tissue.</h2>
            </div>
            <div className="latarjet-overview__grid">
              {overviewCards.map(({ label, title, text }) => (
                <article className="latarjet-overview__card" key={title}>
                  <span className="latarjet-overview__label">{label}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* UNDERSTANDING (colored) */}
        <section className="latarjet-understanding" id="latarjet-understanding" aria-labelledby="latarjet-understanding-title">
          <div className="latarjet-shell">
            <div className="latarjet-section-heading latarjet-section-heading--glass">
              <p className="latarjet-kicker latarjet-kicker--gold">Understanding the procedure</p>
              <h2 id="latarjet-understanding-title">What every patient should know beforehand.</h2>
            </div>

            <div className="latarjet-split">
              <div className="latarjet-tabs" role="tablist" aria-label="Procedure questions">
                {understandingPanels.map((panel, i) => (
                  <button
                    key={panel.question}
                    type="button"
                    role="tab"
                    id={`latarjet-tab-${i}`}
                    aria-selected={i === openPanel}
                    aria-controls="latarjet-tabpanel"
                    className={`latarjet-tab${i === openPanel ? " is-active" : ""}`}
                    onClick={() => setOpenPanel(i)}
                  >
                    <span className="latarjet-tab__number">{pad(i)}</span>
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

        {/* RECOVERY */}
        <section className="latarjet-recovery" aria-labelledby="latarjet-recovery-title">
          <div className="latarjet-shell">
            <div className="latarjet-section-heading">
              <p className="latarjet-kicker">Recovery after surgery</p>
              <h2 id="latarjet-recovery-title">A supervised path back to full shoulder use.</h2>
            </div>

            <ol className="latarjet-stepper" style={{ "--fill-n": phase / (recoveryPhases.length - 1) }}>
              {recoveryPhases.map((p, i) => {
                const state = i === phase ? "is-active" : i < phase ? "is-done" : "";
                return (
                  <li key={p.stage} className={`latarjet-step ${state}`}>
                    <button type="button" onClick={() => setPhase(i)} aria-current={i === phase ? "step" : undefined}>
                      <span className="latarjet-step__node">
                        {i < phase ? <Check size={20} strokeWidth={2.6} aria-hidden="true" /> : i + 1}
                      </span>
                      <span className="latarjet-step__name">{p.stage}</span>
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

        {/* CTA */}
        <section className="latarjet-cta" id="appointment" aria-labelledby="latarjet-cta-title">
          <div className="latarjet-shell">
            <div className="latarjet-cta__card">
              <div className="latarjet-cta__text">
                <p className="latarjet-kicker latarjet-kicker--gold">Expert care starts here</p>
                <h2 id="latarjet-cta-title">Ready to discuss shoulder stabilization surgery?</h2>
                <p className="latarjet-cta__loc">
                  <MapPin size={18} aria-hidden="true" />
                  Consult the ESMI team at Excelcare Hospital, Banashankari, Bengaluru.
                </p>
              </div>
              <a className="latarjet-button latarjet-button--gold" href="/appointment">
                <CalendarCheck size={18} aria-hidden="true" /> Book an Appointment
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}