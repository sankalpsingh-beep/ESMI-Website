import { useEffect, useState } from "react";
import { ArrowRight, ArrowLeft, Check, CheckCircle2, ChevronDown, MapPin, CalendarCheck } from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import CoreSurgeryOverviewCards from "../../components/sections/CoreSurgeryOverviewCards";
import Footer from "../../components/layout/Footer";
import "../../styles/core sports surgery/Shoulderarthroscopylatarjet.css";

const heroImage = "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SERVICEPHOTO_ID_14182_CID_1573.png";

const overviewCards = [
  {
    label: "Overview",
    title: "Advanced MPFL Reconstruction for Recurrent Kneecap Dislocation",
    text: "The Medial Patellofemoral Ligament (MPFL) is the primary ligament that prevents the kneecap (patella) from slipping out of its normal position. Repeated patellar dislocations can cause pain, instability, cartilage damage, and reduced confidence during walking, running, or sports. At ESMI – Excelcare Sports Medicine Institute, we perform advanced MPFL reconstruction using minimally invasive techniques to restore patellar stability, protect the knee joint, and help patients safely return to everyday activities and sports. For selected patients, MPFL reconstruction may be combined with tibial tubercle osteotomy or trochleoplasty when clinically indicated.",
  },
  {
    label: "Surgical planning",
    title: "Personalized Patellar Stabilisation for Long-Term Knee Function",
    text: "Every patient with recurrent patellar instability has unique anatomical factors that require individualized treatment. Our sports medicine specialists perform a comprehensive evaluation using clinical examination and advanced imaging to identify the underlying cause of instability. MPFL reconstruction restores the damaged ligament while correcting abnormal kneecap movement. When necessary, additional corrective procedures are performed to optimize alignment, improve joint mechanics, reduce future dislocations, and preserve long-term knee health.",
  },
  {
    label: "Rehabilitation",
    title: "Comprehensive Care for Patellar Instability and Sports Injuries",
    text: "Successful treatment of patellar instability involves more than ligament reconstruction alone. At ESMI, our multidisciplinary team provides complete care through accurate diagnosis, advanced arthroscopic surgery, personalized rehabilitation, strength training, and return-to-sport assessment. Every rehabilitation programme is tailored to restore quadriceps strength, knee stability, balance, and confidence while minimizing the risk of recurrent instability. Our goal is to help patients achieve long-term knee function and safely return to an active lifestyle.",
  },
];

const indicationChips = [
  "Recurrent kneecap dislocations",
  "Chronic patellar instability or apprehension",
  "Persistent symptoms after conservative treatment",
  "Instability affecting daily activity or sport",
];

const understandingPanels = [
  {
    short: "Why it's done",
    question: "Why is MPFL reconstruction done?",
    points: [
      "Restores stability after recurrent kneecap dislocations",
      "Rebuilds the primary ligament that stabilizes the patella",
      "Helps protect cartilage and improve knee function",
    ],
    answer:
      "MPFL reconstruction is performed to restore stability in patients experiencing recurrent kneecap dislocations or persistent patellar instability. Repeated dislocations can damage the cartilage, increase the risk of arthritis, and limit daily activities or sports participation. Reconstruction restores the primary stabilizing ligament of the kneecap, improves joint function, reduces pain, and prevents further episodes of instability while preserving long-term knee health.",
  },
  {
    short: "When it's advised",
    question: "When is MPFL reconstruction recommended?",
    points: [
      "Recurrent patellar dislocations or chronic kneecap instability",
      "Persistent apprehension or instability with knee movement",
      "Symptoms that have not improved with conservative treatment",
    ],
    answer:
      "MPFL reconstruction is recommended for patients with recurrent patellar dislocations, chronic kneecap instability, failed conservative treatment, or persistent apprehension during knee movement. It is commonly advised for active individuals, athletes, and patients with ligament injuries affecting patellar stability. Comprehensive imaging and clinical evaluation help determine whether isolated MPFL reconstruction or combined corrective procedures are required.",
  },
  {
    short: "Benefits",
    question: "What are the benefits of MPFL reconstruction?",
    points: [
      "Restore normal kneecap tracking and knee stability",
      "Reduce pain and risk of future dislocations",
      "Support return to activity through structured rehabilitation",
    ],
    answer:
      "MPFL reconstruction restores normal kneecap tracking, improves knee stability, reduces pain, and significantly lowers the risk of future dislocations. The procedure protects the cartilage from repeated injury, enhances confidence during movement, and improves overall knee function. Combined with structured physiotherapy, it enables many patients to safely return to work, recreational activities, and competitive sports while preserving long-term joint health.",
  },
  {
    short: "How it's done",
    question: "How is MPFL reconstruction performed?",
    points: [
      "A tendon graft reconstructs the damaged MPFL",
      "The graft is positioned to restore patellar stability",
      "Additional corrective procedures may be combined when indicated",
    ],
    answer:
      "The procedure is performed using minimally invasive arthroscopic and open techniques through small incisions. A tendon graft is used to reconstruct the damaged MPFL and restore normal patellar stability. The graft is accurately positioned and secured to recreate the natural function of the ligament. When required, additional procedures such as tibial tubercle osteotomy or trochleoplasty may be performed to correct underlying anatomical abnormalities and optimize surgical outcomes.",
  },
];

const recoveryPhases = [
  {
    stage: "Protection",
    title: "Control swelling & protect the reconstruction",
    text: "Early rehabilitation focuses on managing swelling, protecting the reconstructed ligament, and gradually improving knee movement.",
  },
  {
    stage: "Rebuilding",
    title: "Movement & quadriceps strength",
    text: "Guided range-of-motion work and progressive strengthening restore mobility and quadriceps function.",
  },
  {
    stage: "Retraining",
    title: "Balance & neuromuscular control",
    text: "Progressive neuromuscular and balance training builds functional knee stability and control.",
  },
  {
    stage: "Clearance",
    title: "Assessment-led return to activity",
    text: "Follow-up assessments and sport-specific exercises help guide readiness to return to everyday activities and sports.",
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

export default function PatellofemoralStabilisationMPFL() {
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
                Patellofemoral Stabilisation <span>— MPFL Reconstruction</span>
              </h1>
              <p className="latarjet-hero__lead">
                Advanced patellar stabilization restoring kneecap alignment and preventing recurrent dislocations.
              </p>
              <div className="latarjet-hero__actions">
                <button type="button" className="latarjet-button latarjet-button--gold" onClick={() => window.location.assign("/contact")}>
                  Request Appointment <ArrowRight size={18} aria-hidden="true" />
                </button>
                <button type="button" className="latarjet-button latarjet-button--outline" onClick={() => scrollToSection("latarjet-understanding")}>
                  Understand the Procedure
                </button>
              </div>
            </div>

              <aside className="latarjet-hero__card" aria-label="When MPFL reconstruction may be considered">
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
              <p className="latarjet-kicker">Patellar stabilization</p>
              <h2 id="latarjet-overview-title">Personalized care from diagnosis through return to activity.</h2>
            </div>
            <CoreSurgeryOverviewCards cards={overviewCards} />
          </div>
        </section>

        {/* UNDERSTANDING (colored) */}
        <section className="latarjet-understanding" id="latarjet-understanding" aria-labelledby="latarjet-understanding-title">
          <div className="latarjet-shell">
            <div className="latarjet-section-heading latarjet-section-heading--glass">
              <p className="latarjet-kicker latarjet-kicker--gold">Understanding the procedure</p>
              <h2 id="latarjet-understanding-title">What to know about MPFL reconstruction.</h2>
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
              <h2 id="latarjet-recovery-title">Recovery After MPFL Reconstruction</h2>
              <p>Recovery after MPFL reconstruction follows a structured rehabilitation programme designed to restore knee movement, quadriceps strength, balance, and functional stability. Early rehabilitation focuses on controlling swelling, protecting the reconstructed ligament, and gradually improving range of motion. Progressive strengthening, neuromuscular training, and sport-specific exercises are introduced as healing progresses. Regular follow-up assessments help ensure safe recovery and determine readiness for returning to everyday activities and sports.</p>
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
                <h2 id="latarjet-cta-title">Ready to discuss patellar stabilization?</h2>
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
