import { useEffect, useState } from "react";
import { ArrowRight, ArrowLeft, Check, CheckCircle2, ChevronDown, MapPin, CalendarCheck } from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import CoreSurgeryOverviewCards from "../../components/sections/CoreSurgeryOverviewCards";
import Footer from "../../components/layout/Footer";
import "../../styles/core sports surgery/Shoulderarthroscopylatarjet.css";

const heroImage = "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SERVICEPHOTO_ID_14184_CID_1573.png";

const overviewCards = [
  {
    label: "Overview",
    title: "Advanced Bankart Repair for Recurrent Shoulder Dislocation",
    text: "A Bankart lesion is one of the most common causes of recurrent shoulder dislocation, especially among athletes and physically active individuals. It occurs when the soft tissue (labrum) at the front of the shoulder socket is torn following a dislocation. At ESMI – Excelcare Sports Medicine Institute, we perform advanced arthroscopic Bankart repair to restore shoulder stability, relieve pain, and reduce the risk of future dislocations. Using minimally invasive techniques, we help patients safely return to work, sports, and everyday activities. ESMI performs arthroscopic Bankart repair for recurrent anterior shoulder instability.",
  },
  {
    label: "Surgical planning",
    title: "Personalised Arthroscopic Shoulder Stabilisation for Lasting Results",
    text: "Every shoulder instability injury is unique and requires a personalised treatment approach. Our sports medicine specialists conduct a comprehensive evaluation using clinical examination and advanced imaging to determine the extent of labral injury and associated bone or ligament damage. Arthroscopic Bankart repair restores the torn labrum to its normal position, re-establishes shoulder stability, and improves joint function. Combined with structured rehabilitation, this procedure helps patients regain confidence and return to an active lifestyle.",
  },
  {
    label: "Rehabilitation",
    title: "Comprehensive Care for Shoulder Instability and Sports Injuries",
    text: "Successful Bankart repair extends beyond surgery. At ESMI, our multidisciplinary team provides comprehensive care from diagnosis and surgical planning to rehabilitation and return-to-sport assessment. Personalised physiotherapy focuses on restoring shoulder mobility, strength, flexibility, and stability while protecting the repaired tissues during healing. Through evidence-based rehabilitation protocols, we help patients achieve long-term shoulder function, minimize recurrence, and safely resume recreational and competitive sports.",
  },
];

const indicationChips = [
  "Recurrent anterior shoulder dislocations",
  "A Bankart labral injury",
  "Shoulder instability affecting daily life or sport",
  "Instability after non-surgical treatment",
];

const understandingPanels = [
  {
    short: "Why it's done",
    question: "Why is arthroscopic Bankart repair performed?",
    points: [
      "Repairs a torn labrum at the front of the shoulder socket",
      "Addresses recurrent shoulder instability after dislocation",
      "Aims to restore stability for everyday activity and sport",
    ],
    answer:
      "Bankart repair is performed to restore stability in shoulders affected by recurrent dislocations caused by a torn labrum. Without treatment, repeated shoulder instability can lead to cartilage damage, bone loss, chronic pain, reduced range of motion, and difficulty performing daily activities or sports. Surgical repair restores normal shoulder mechanics, improves joint stability, and reduces the likelihood of future dislocations.",
  },
  {
    short: "When it's advised",
    question: "When may Bankart repair be recommended?",
    points: [
      "Repeated anterior dislocations or the shoulder giving way",
      "A labral injury confirmed by clinical assessment and imaging",
      "Instability that affects work, daily activities, or sport",
    ],
    answer:
      "Bankart repair is recommended for patients experiencing recurrent shoulder dislocations, persistent instability, labral tears confirmed on MRI, or failure of conservative treatment. It is particularly beneficial for athletes involved in overhead or contact sports and active individuals who require a stable shoulder for work or physical activities. Early surgical stabilisation often improves long-term outcomes and reduces recurrence.",
  },
  {
    short: "Benefits",
    question: "What are the aims of arthroscopic Bankart repair?",
    points: [
      "Reattach the labrum and capsule to the socket rim",
      "Improve shoulder stability and confidence",
      "Support a gradual return to activity after rehabilitation",
    ],
    answer:
      "Arthroscopic Bankart repair offers several advantages, including smaller incisions, less postoperative pain, minimal soft tissue disruption, improved shoulder stability, and faster rehabilitation. The procedure restores normal shoulder mechanics, reduces the risk of recurrent dislocation, preserves healthy joint structures, and supports a safe return to work, recreational activities, and competitive sports through structured rehabilitation.",
  },
  {
    short: "How it's done",
    question: "How is arthroscopic Bankart repair performed?",
    points: [
      "A camera and instruments enter through small incisions",
      "The detached labrum and capsule are mobilized",
      "Suture anchors secure the tissue back to the socket rim",
    ],
    answer:
      "The procedure is performed using an arthroscope inserted through small keyhole incisions around the shoulder. The torn labrum is carefully repositioned and secured to the edge of the shoulder socket using specialised suture anchors. This restores the stabilizing structures of the shoulder while preserving surrounding tissues. Following surgery, patients begin a personalised rehabilitation programme to gradually regain movement, strength, and shoulder stability.",
  },
];

const recoveryPhases = [
  {
    stage: "Protection",
    title: "Sling support & repair protection",
    text: "A sling and clinician-guided precautions protect the repaired labrum while early recovery begins.",
  },
  {
    stage: "Rebuilding",
    title: "Restore movement progressively",
    text: "Physiotherapy gradually restores shoulder range of motion while respecting the healing repair.",
  },
  {
    stage: "Retraining",
    title: "Strength & shoulder control",
    text: "Progressive strengthening rebuilds shoulder control, endurance, and confidence for functional activity.",
  },
  {
    stage: "Clearance",
    title: "Assessment-led return to activity",
    text: "Follow-up assessments guide a gradual return to work, recreation, and sport when movement and strength have recovered sufficiently.",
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

export default function ShoulderArthroscopyBankartRepair() {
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
                Bankart Repair <span>(Shoulder Dislocation)</span>
              </h1>
              <p className="latarjet-hero__lead">
                Minimally invasive shoulder stabilisation preventing recurrent dislocations and restoring confidence.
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

            <aside className="latarjet-hero__card" aria-label="When Bankart repair may be considered">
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
              <p className="latarjet-kicker">Arthroscopic shoulder stabilisation</p>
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
              <h2 id="latarjet-understanding-title">What to know about arthroscopic Bankart repair.</h2>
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
              <h2 id="latarjet-recovery-title">Recovery After Bankart Repair</h2>
              <p>Recovery after Bankart repair follows a structured rehabilitation programme designed to protect the repaired labrum while restoring shoulder mobility and strength. Initially, the arm is supported in a sling before progressing to supervised physiotherapy. Rehabilitation gradually advances through range-of-motion exercises, strengthening, stability training, and sport-specific conditioning. Regular follow-up assessments help ensure complete healing and determine readiness for returning to work, recreational activities, and sports.</p>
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
                <h2 id="latarjet-cta-title">Ready to discuss shoulder instability treatment?</h2>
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
