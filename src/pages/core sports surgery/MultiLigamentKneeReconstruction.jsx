import { useEffect, useState } from "react";
import { ArrowRight, ArrowLeft, Check, CheckCircle2, ChevronDown, MapPin, CalendarCheck } from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import CoreSurgeryOverviewCards from "../../components/sections/CoreSurgeryOverviewCards";
import Footer from "../../components/layout/Footer";
import "../../styles/core sports surgery/Shoulderarthroscopylatarjet.css";

const heroImage = "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SERVICEPHOTO_ID_14179_CID_1573.png";

const overviewCards = [
  {
    label: "Overview",
    title: "Advanced Multi-Ligament Knee Reconstruction for Complex Knee Injuries",
    text: "Multi-ligament knee injuries are among the most severe orthopaedic injuries, involving damage to two or more major knee ligaments, including the ACL, PCL, MCL, or Posterolateral Corner (PLC). These injuries commonly occur following high-impact sports trauma, road traffic accidents, or knee dislocations. At ESMI – Excelcare Sports Medicine Institute, we perform advanced arthroscopic and reconstructive procedures to restore knee stability, protect joint function, and help patients return safely to active living through personalized treatment and rehabilitation. ESMI manages combined ACL, PCL, PLC, and MCL injuries, including knee dislocations and high-energy sports trauma.",
  },
  {
    label: "Surgical planning",
    title: "Comprehensive Knee Ligament Reconstruction with Personalized Surgical Care",
    text: "Every multi-ligament knee injury is unique and requires a carefully planned treatment strategy. Our experienced sports medicine surgeons perform comprehensive ligament reconstruction using advanced arthroscopic and open surgical techniques, depending on the injury pattern. Treatment focuses on restoring knee stability, alignment, strength, and normal biomechanics while preserving long-term joint health. Combined with structured physiotherapy and evidence-based rehabilitation, we help patients regain confidence and safely return to work, sports, and everyday activities.",
  },
  {
    label: "Rehabilitation",
    title: "Expert Management of Complex Knee Trauma for Better Long-Term Outcomes",
    text: "Successful treatment of complex knee injuries extends beyond surgery. At ESMI, our multidisciplinary team provides complete care from diagnosis and surgical planning to rehabilitation and return-to-sport assessment. Advanced imaging, individualized rehabilitation protocols, movement analysis, strength training, and functional performance testing are integrated throughout recovery. This comprehensive approach helps restore knee function, minimize complications, reduce the risk of recurrent instability, and support long-term mobility and quality of life.",
  },
];

const indicationChips = [
  "Combined injuries involving two or more knee ligaments",
  "Knee dislocation or high-energy trauma",
  "Persistent instability or significant functional impairment",
  "Injury affecting return to work, activity, or sport",
];

const understandingPanels = [
  {
    short: "Why it's done",
    question: "Why is multi-ligament knee reconstruction done?",
    points: [
      "Restores stability when multiple ligaments are injured",
      "Improves knee alignment and normal joint mechanics",
      "Helps protect cartilage and meniscus from further injury",
    ],
    answer:
      "Multi-ligament knee reconstruction is performed to restore stability in knees with injuries affecting multiple ligaments. Without appropriate treatment, these injuries can lead to severe instability, persistent pain, cartilage damage, meniscus injuries, abnormal joint mechanics, and early arthritis. Surgical reconstruction restores normal knee alignment, improves function, protects surrounding structures, and enables patients to safely resume daily activities and sports with improved confidence.",
  },
  {
    short: "When it's advised",
    question: "When is multi-ligament knee reconstruction recommended?",
    points: [
      "Combined injuries to two or more knee ligaments",
      "Knee dislocations, high-energy trauma, or persistent instability",
      "Functional impairment affecting work, daily life, or sport",
    ],
    answer:
      "Surgery is recommended for patients with combined ligament injuries involving two or more knee ligaments, knee dislocations, high-energy trauma, persistent instability, or significant functional impairment. Early surgical intervention is often advised for athletes, active individuals, and patients whose occupations require excellent knee stability. A thorough clinical examination and advanced imaging help determine the most appropriate reconstruction strategy for each patient.",
  },
  {
    short: "Benefits",
    question: "What are the benefits of multi-ligament knee reconstruction?",
    points: [
      "Restore knee stability and improve joint alignment",
      "Reduce pain and protect cartilage and meniscus",
      "Support a safer return to activity with rehabilitation",
    ],
    answer:
      "Multi-ligament knee reconstruction restores knee stability, improves joint alignment, reduces pain, and protects the cartilage and meniscus from further damage. Advanced reconstruction techniques help patients regain strength, mobility, and functional independence while lowering the risk of recurrent instability and long-term joint degeneration. Combined with personalized rehabilitation, surgery supports a safer return to work, recreational activities, and competitive sports whenever appropriate.",
  },
  {
    short: "How it's done",
    question: "How is multi-ligament knee reconstruction performed?",
    points: [
      "The injured ligaments and injury pattern are assessed",
      "Arthroscopic and open techniques may be combined",
      "Tendon grafts reconstruct damaged ligaments as needed",
    ],
    answer:
      "The procedure is carefully planned based on the specific ligaments involved and the severity of the injury. Using advanced arthroscopic and reconstructive techniques, the damaged ligaments are repaired or reconstructed with tendon grafts to restore normal knee biomechanics. Additional procedures, such as meniscus repair or cartilage treatment, may be performed if required. Every surgery is followed by a structured rehabilitation programme designed to optimize healing and functional recovery.",
  },
];

const recoveryPhases = [
  {
    stage: "Protection",
    title: "Protect the reconstruction & control swelling",
    text: "Early recovery protects the reconstructed ligaments, reduces swelling, and gradually restores knee motion.",
  },
  {
    stage: "Rebuilding",
    title: "Movement, strength & gait",
    text: "Progressive exercises restore knee motion, strength, and walking mechanics under clinical guidance.",
  },
  {
    stage: "Retraining",
    title: "Balance & functional control",
    text: "Balance and functional training rebuild control and prepare the knee for increasing demands.",
  },
  {
    stage: "Clearance",
    title: "Assessment-led return to activity",
    text: "Sport-specific exercises and regular functional assessments help guide readiness to return to work and sport.",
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

export default function MultiLigamentKneeReconstruction() {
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
                Multi-ligament Knee Reconstruction
              </h1>
              <p className="latarjet-hero__lead">
                Comprehensive reconstruction for complex knee ligament injuries and lasting stability.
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

            <aside className="latarjet-hero__card" aria-label="When multi-ligament knee reconstruction may be considered">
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
              <p className="latarjet-kicker">Complex knee ligament care</p>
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
              <h2 id="latarjet-understanding-title">What to know about multi-ligament knee reconstruction.</h2>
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
              <h2 id="latarjet-recovery-title">Recovery After Multi-ligament Knee Reconstruction</h2>
              <p>Recovery following multi-ligament reconstruction is gradual and requires dedicated rehabilitation under the supervision of experienced sports physiotherapists. Early recovery focuses on protecting the reconstructed ligaments, reducing swelling, and restoring knee motion. Progressive strengthening, balance training, gait correction, and sport-specific exercises are introduced in phases. Regular clinical reviews and functional assessments ensure safe progression through rehabilitation and determine readiness for returning to work, daily activities, and sports.</p>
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
                <h2 id="latarjet-cta-title">Ready to discuss complex knee ligament treatment?</h2>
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
