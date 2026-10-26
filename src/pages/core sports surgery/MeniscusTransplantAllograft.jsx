import { useEffect, useState } from "react";
import { ArrowRight, ArrowLeft, Check, CheckCircle2, ChevronDown, MapPin, CalendarCheck } from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import CoreSurgeryOverviewCards from "../../components/sections/CoreSurgeryOverviewCards";
import Footer from "../../components/layout/Footer";
import "../../styles/core sports surgery/Shoulderarthroscopylatarjet.css";

const heroImage = "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SERVICEPHOTO_ID_14180_CID_1573.png";

const overviewCards = [
  {
    label: "Overview",
    title: "Advanced Meniscus Allograft Transplantation for Joint Preservation",
    text: "Meniscus Allograft Transplantation is an advanced joint preservation procedure designed for patients who have previously undergone significant meniscus removal and continue to experience persistent knee pain, instability, or reduced function. The meniscus plays a crucial role in absorbing shock, protecting cartilage, and maintaining knee stability. At ESMI – Excelcare Sports Medicine Institute, we perform advanced arthroscopic meniscus transplantation using carefully screened donor (allograft) tissue to restore knee biomechanics, relieve pain, and help preserve long-term joint health in appropriately selected patients. ESMI offers meniscus allograft transplantation as part of its advanced cartilage and joint preservation programme.",
  },
  {
    label: "Surgical planning",
    title: "Restoring Knee Function with Advanced Meniscus Transplant Surgery",
    text: "Loss of the meniscus increases stress on the knee joint, accelerating cartilage wear and increasing the risk of early osteoarthritis. Meniscus transplantation replaces the missing meniscus with a donor graft that closely matches the patient's anatomy. Using minimally invasive arthroscopic techniques, our sports medicine specialists restore cushioning within the knee, improve joint stability, and reduce pain. Every treatment plan is individualized based on patient age, activity level, cartilage health, limb alignment, and overall knee condition.",
  },
  {
    label: "Rehabilitation",
    title: "Comprehensive Meniscus Preservation for Long-Term Knee Health",
    text: "At ESMI, meniscus transplantation is performed as part of a comprehensive knee preservation programme. Our multidisciplinary team combines advanced imaging, precise surgical planning, cartilage evaluation, alignment correction when required, and personalized rehabilitation to maximize outcomes. Through evidence-based rehabilitation and functional recovery programmes, we help patients regain mobility, improve knee function, delay joint degeneration, and safely return to an active lifestyle while protecting their natural knee for the future.",
  },
];

const indicationChips = [
  "Persistent pain after significant meniscus removal",
  "Subtotal or total meniscectomy with ongoing symptoms",
  "Healthy or minimally damaged joint cartilage",
  "Knee pain affecting activity despite conservative care",
];

const understandingPanels = [
  {
    short: "Why it's done",
    question: "Why is meniscus transplantation done?",
    points: [
      "Replaces a removed or severely damaged meniscus",
      "Restores shock absorption and improves knee function",
      "Aims to reduce symptoms and slow cartilage wear",
    ],
    answer:
      "Meniscus transplantation is performed to replace a previously removed or severely damaged meniscus that can no longer protect the knee joint. Without adequate meniscal tissue, patients may develop persistent pain, swelling, instability, cartilage damage, and early osteoarthritis. The procedure aims to restore shock absorption, improve knee function, reduce symptoms, and preserve the joint by slowing progressive cartilage degeneration.",
  },
  {
    short: "When it's advised",
    question: "When is meniscus transplantation recommended?",
    points: [
      "Ongoing knee pain after subtotal or total meniscectomy",
      "Younger or active patients with healthy or minimally damaged cartilage",
      "Stable ligaments and acceptable limb alignment",
    ],
    answer:
      "Meniscus transplantation is recommended for carefully selected patients who have previously undergone subtotal or total meniscectomy and continue to experience knee pain despite conservative treatment. It is generally considered in younger or active individuals with healthy or minimally damaged cartilage, stable knee ligaments, and acceptable limb alignment. Comprehensive clinical evaluation and advanced imaging help determine whether meniscus transplantation is the most appropriate treatment option.",
  },
  {
    short: "Benefits",
    question: "What are the benefits of meniscus allograft transplantation?",
    points: [
      "Restore natural shock absorption and improve stability",
      "Reduce pain and protect articular cartilage from excess loading",
      "Help preserve long-term knee function and joint health",
    ],
    answer:
      "Meniscus transplantation restores the knee's natural shock-absorbing function, reduces joint pain, improves stability, and protects the articular cartilage from excessive loading. The procedure may delay the progression of osteoarthritis, enhance mobility, and improve quality of life. Combined with personalized rehabilitation, it allows appropriately selected patients to return to recreational activities while preserving long-term knee function and joint health.",
  },
  {
    short: "How it's done",
    question: "How is meniscus transplantation performed?",
    points: [
      "A size-matched donor meniscus is prepared",
      "The allograft is positioned and secured arthroscopically",
      "Other joint-preserving procedures may be combined if needed",
    ],
    answer:
      "The procedure is performed arthroscopically using specialized instruments through small keyhole incisions. A carefully size-matched donor meniscus (allograft) is prepared and precisely positioned within the knee joint before being secured using advanced fixation techniques. If necessary, associated procedures such as cartilage restoration, osteotomy, or ligament reconstruction may be performed simultaneously to optimize long-term outcomes and joint preservation.",
  },
];

const recoveryPhases = [
  {
    stage: "Protection",
    title: "Protect the graft & control swelling",
    text: "Early rehabilitation focuses on controlled motion, reducing swelling, and protected weight-bearing while the graft heals.",
  },
  {
    stage: "Rebuilding",
    title: "Restore movement progressively",
    text: "Supervised range-of-motion exercises and gait work gradually restore knee mobility and function.",
  },
  {
    stage: "Retraining",
    title: "Strength, balance & function",
    text: "Progressive strengthening and balance work rebuild knee support and functional control.",
  },
  {
    stage: "Clearance",
    title: "Assessment-led return to activity",
    text: "Functional and sport-specific conditioning, along with follow-up assessments, guide a safe return to activity.",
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

export default function MeniscusTransplantAllograft() {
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
                Meniscus Transplant (Allograft)
              </h1>
              <p className="latarjet-hero__lead">
                Advanced meniscus transplantation preserving joints and restoring natural knee cushioning.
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

            <aside className="latarjet-hero__card" aria-label="When meniscus transplantation may be considered">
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
              <p className="latarjet-kicker">Meniscus and joint preservation</p>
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
              <h2 id="latarjet-understanding-title">What to know about meniscus transplantation.</h2>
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
              <h2 id="latarjet-recovery-title">Recovery After Meniscus Transplantation</h2>
              <p>Recovery following meniscus transplantation requires a structured rehabilitation programme to protect the transplanted meniscus while gradually restoring knee strength and function. Early rehabilitation focuses on controlled motion, swelling reduction, and protected weight-bearing. As healing progresses, strengthening exercises, balance training, functional rehabilitation, and sport-specific conditioning are introduced. Regular follow-up assessments ensure proper graft healing and guide a safe return to everyday activities and recreational sports.</p>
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
                <h2 id="latarjet-cta-title">Ready to discuss meniscus transplantation?</h2>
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
