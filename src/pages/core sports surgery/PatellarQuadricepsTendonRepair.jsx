import { useEffect, useState } from "react";
import { ArrowRight, ArrowLeft, Check, CheckCircle2, ChevronDown, MapPin, CalendarCheck } from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import CoreSurgeryOverviewCards from "../../components/sections/CoreSurgeryOverviewCards";
import Footer from "../../components/layout/Footer";
import "../../styles/core sports surgery/Shoulderarthroscopylatarjet.css";

const heroImage = "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SERVICEPHOTO_ID_14183_CID_1573.png";

const overviewCards = [
  {
    label: "Overview",
    title: "Advanced Patellar & Quadriceps Tendon Repair for Knee Function Restoration",
    text: "The patellar and quadriceps tendons are essential components of the knee's extensor mechanism, allowing you to straighten the knee, walk, climb stairs, run, and participate in sports. Acute injuries, sports trauma, falls, or chronic tendon degeneration can lead to partial or complete tendon ruptures, causing severe pain and loss of knee function. At ESMI – Excelcare Sports Medicine Institute, we perform advanced patellar and quadriceps tendon repair using modern surgical techniques to restore tendon strength, knee stability, and normal movement. ESMI manages acute and chronic patellar and quadriceps tendon ruptures using primary repair, augmented repair, and reconstruction techniques, supported by structured return-to-sport rehabilitation.",
  },
  {
    label: "Surgical planning",
    title: "Expert Tendon Repair with Personalised Rehabilitation",
    text: "Successful tendon repair requires precise surgical reconstruction and a carefully planned rehabilitation programme. Our sports medicine specialists evaluate the extent of tendon injury, tissue quality, and functional demands before selecting the most appropriate repair technique. Depending on the injury, treatment may involve primary tendon repair, augmented repair, or tendon reconstruction. Combined with progressive physiotherapy and muscle strengthening, our goal is to restore full knee extension, improve mobility, and help patients safely return to daily activities and sports.",
  },
  {
    label: "Rehabilitation",
    title: "Comprehensive Care for Tendon Injuries and Sports Trauma",
    text: "At ESMI, tendon repair is delivered through a multidisciplinary approach that combines accurate diagnosis, advanced surgical techniques, evidence-based rehabilitation, and long-term functional assessment. Structured physiotherapy focuses on restoring knee movement, rebuilding quadriceps strength, improving balance, and preventing re-injury. Our personalised recovery programmes help patients regain confidence, restore normal walking mechanics, and safely return to work, recreational activities, and competitive sports.",
  },
];

const indicationChips = [
  "Complete patellar or quadriceps tendon rupture",
  "Loss of active knee extension",
  "Chronic tendon tear or failed conservative treatment",
  "Knee injury affecting walking, work, or sport",
];

const understandingPanels = [
  {
    short: "Why it's done",
    question: "Why is patellar or quadriceps tendon repair done?",
    points: [
      "Restores the knee's extensor mechanism after tendon rupture",
      "Helps restore the ability to straighten the knee",
      "Supports a return to walking and everyday function",
    ],
    answer:
      "Patellar or quadriceps tendon repair is performed to restore the knee's extensor mechanism after a tendon rupture. Without surgical repair, patients may experience difficulty straightening the knee, walking, climbing stairs, or participating in physical activities. Early repair restores tendon continuity, improves knee strength, prevents long-term disability, and supports a return to normal function.",
  },
  {
    short: "When it's advised",
    question: "When is tendon repair recommended?",
    points: [
      "Complete patellar or quadriceps tendon rupture",
      "Significant loss of knee extension or a chronic tendon tear",
      "Failed conservative treatment or a traumatic tendon injury",
    ],
    answer:
      "Surgical repair is recommended for complete patellar or quadriceps tendon ruptures, significant loss of knee extension, chronic tendon tears, or failed conservative treatment. It is commonly advised for athletes, active individuals, and patients with traumatic tendon injuries. Early diagnosis and timely surgery improve healing, functional recovery, and long-term outcomes.",
  },
  {
    short: "Benefits",
    question: "What are the benefits of tendon repair?",
    points: [
      "Restore knee strength and improve stability",
      "Regain normal movement and knee function",
      "Support a guided return to work, recreation, and sport",
    ],
    answer:
      "Tendon repair restores knee strength, improves stability, and enables patients to regain normal movement and function. Modern surgical techniques reduce the risk of persistent weakness, improve tendon healing, and enhance long-term knee performance. Combined with structured rehabilitation, the procedure helps patients safely return to work, recreational activities, and sports while minimising the risk of future complications.",
  },
  {
    short: "How it's done",
    question: "How is patellar and quadriceps tendon repair performed?",
    points: [
      "The torn tendon is reattached to the kneecap or nearby bone",
      "High-strength sutures and specialised fixation secure the repair",
      "Primary repair, augmentation, or reconstruction may be used",
    ],
    answer:
      "The procedure involves reattaching the torn tendon securely to the kneecap or surrounding bone using high-strength sutures and specialised fixation techniques. Depending on the injury, primary repair, augmented repair, or tendon reconstruction may be performed to restore tendon integrity and knee function. Following surgery, a structured rehabilitation programme is initiated to protect the repair while gradually restoring movement and strength.",
  },
];

const recoveryPhases = [
  {
    stage: "Protection",
    title: "Protect the repair & manage swelling",
    text: "The knee is protected while swelling is controlled and gentle movement is introduced under clinical guidance.",
  },
  {
    stage: "Rebuilding",
    title: "Restore movement & walking mechanics",
    text: "Supervised rehabilitation progresses knee movement and gait while respecting tendon healing.",
  },
  {
    stage: "Retraining",
    title: "Strength, balance & function",
    text: "Strengthening and balance training rebuild quadriceps strength and improve knee control.",
  },
  {
    stage: "Clearance",
    title: "Assessment-led return to activity",
    text: "Follow-up assessments guide a safe return to work, daily activities, and sport as healing and function recover.",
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

export default function PatellarQuadricepsTendonRepair() {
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
                Patellar &amp; Quadriceps Tendon Repair
              </h1>
              <p className="latarjet-hero__lead">
                Expert tendon repair restoring knee strength, stability, and active movement.
              </p>
              <div className="latarjet-hero__actions">
                <button type="button" className="latarjet-button latarjet-button--gold" onClick={() => window.location.assign("/contact")}>
                  Book a consultation <ArrowRight size={18} aria-hidden="true" />
                </button>
                <button type="button" className="latarjet-button latarjet-button--outline" onClick={() => scrollToSection("latarjet-understanding")}>
                  Understand the Procedure
                </button>
              </div>
            </div>

            <aside className="latarjet-hero__card" aria-label="When tendon repair may be considered">
              <p className="latarjet-hero__card-title">When it may help</p>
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
              <p className="latarjet-kicker">Knee tendon repair</p>
              <h2 id="latarjet-overview-title">Personalised care from diagnosis through return to activity.</h2>
            </div>
            <CoreSurgeryOverviewCards cards={overviewCards} />
          </div>
        </section>

        {/* UNDERSTANDING (colored) */}
        <section className="latarjet-understanding" id="latarjet-understanding" aria-labelledby="latarjet-understanding-title">
          <div className="latarjet-shell">
            <div className="latarjet-section-heading latarjet-section-heading--glass">
              <p className="latarjet-kicker latarjet-kicker--gold">Understanding the procedure</p>
              <h2 id="latarjet-understanding-title">What to know about patellar and quadriceps tendon repair.</h2>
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
              <h2 id="latarjet-recovery-title">Recovery After Patellar &amp; Quadriceps Tendon Repair</h2>
              <p>Recovery following tendon repair involves a carefully supervised rehabilitation programme that progresses through different phases of healing. Initially, the knee is protected while swelling is controlled and gentle movement is introduced. Strengthening exercises, balance training, gait correction, and functional rehabilitation are gradually advanced under expert supervision. Regular follow-up assessments ensure proper tendon healing and guide a safe return to work, daily activities, and sports.</p>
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
                <h2 id="latarjet-cta-title">Ready to discuss tendon repair and recovery?</h2>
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
