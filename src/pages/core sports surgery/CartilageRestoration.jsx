import { useEffect, useState } from "react";
import { ArrowRight, ArrowLeft, Check, CheckCircle2, ChevronDown, MapPin, CalendarCheck } from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import CoreSurgeryOverviewCards from "../../components/sections/CoreSurgeryOverviewCards";
import Footer from "../../components/layout/Footer";
import "../../styles/core sports surgery/Shoulderarthroscopylatarjet.css";

const heroImage = "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SERVICEPHOTO_ID_14181_CID_1573.png";

const overviewCards = [
  {
    label: "Overview",
    title: "Advanced Cartilage Restoration for Long-Term Joint Preservation",
    text: "Articular cartilage is the smooth protective tissue covering the ends of bones within a joint, allowing pain-free movement. Damage to this cartilage from sports injuries, trauma, or early arthritis can lead to persistent pain, swelling, stiffness, and reduced mobility. At ESMI – Excelcare Sports Medicine Institute, we offer advanced cartilage restoration procedures to repair damaged cartilage, preserve the natural joint, and delay joint replacement. Our personalised treatment approach helps patients regain mobility, reduce pain, and return safely to an active lifestyle. ESMI offers Microfracture, OATS (Osteochondral Autograft Transfer System), MACI, and biologic-augmented cartilage repair based on the defect and patient profile.",
  },
  {
    label: "Surgical planning",
    title: "Personalised Cartilage Repair Using Advanced Regenerative Techniques",
    text: "Cartilage injuries require specialised treatment because cartilage has a limited natural ability to heal. Our sports medicine specialists carefully evaluate the size, location, and severity of the cartilage defect before recommending the most suitable procedure. Depending on individual needs, treatment may include microfracture surgery, osteochondral grafting (OATS), Matrix-Induced Autologous Chondrocyte Implantation (MACI), or biologic-enhanced cartilage repair. Every procedure is designed to restore joint function, improve mobility, and preserve healthy cartilage for long-term knee health.",
  },
  {
    label: "Rehabilitation",
    title: "Comprehensive Cartilage Preservation for Better Joint Function",
    text: "Successful cartilage restoration involves more than surgery alone. At ESMI, our multidisciplinary team combines advanced imaging, arthroscopic surgery, regenerative therapies, personalised physiotherapy, and structured rehabilitation to maximize healing and recovery. We focus on restoring joint biomechanics, reducing pain, improving mobility, and preventing further cartilage deterioration. Through evidence-based rehabilitation and return-to-sport programmes, we help patients achieve long-lasting joint function while maintaining an active and healthy lifestyle.",
  },
];

const indicationChips = [
  "Localized cartilage defect from injury or trauma",
  "Persistent pain despite conservative treatment",
  "Early degenerative cartilage changes",
  "Joint symptoms limiting activity or sport",
];

const understandingPanels = [
  {
    short: "Why it's done",
    question: "Why is cartilage restoration done?",
    points: [
      "Repairs damaged cartilage before irreversible arthritis develops",
      "Aims to relieve pain and improve joint movement",
      "Helps preserve the natural joint and delay replacement",
    ],
    answer:
      "Cartilage restoration is performed to repair damaged joint cartilage before irreversible arthritis develops. Untreated cartilage defects can progressively worsen, causing chronic pain, swelling, reduced movement, instability, and early osteoarthritis. These procedures aim to restore healthy joint surfaces, improve shock absorption, relieve symptoms, and preserve the natural joint, helping patients maintain mobility and delay or avoid joint replacement surgery.",
  },
  {
    short: "When it's advised",
    question: "When is cartilage restoration recommended?",
    points: [
      "A localized cartilage defect from sports injury or trauma",
      "Persistent symptoms despite non-surgical treatment",
      "Good joint alignment and stable ligaments with minimal arthritis",
    ],
    answer:
      "Cartilage restoration is recommended for patients with localized cartilage defects caused by sports injuries, trauma, or early degenerative changes. It is particularly beneficial for young and active individuals who continue to experience pain despite conservative treatment. Patients with stable ligaments, good limb alignment, and minimal arthritis are often ideal candidates. A detailed clinical examination and advanced imaging help determine the most appropriate cartilage restoration technique.",
  },
  {
    short: "Benefits",
    question: "What are the benefits of cartilage restoration?",
    points: [
      "Preserve the natural joint by repairing damaged cartilage",
      "Reduce pain and improve mobility and joint function",
      "Support return to activity with guided rehabilitation",
    ],
    answer:
      "Cartilage restoration helps preserve the natural joint by repairing damaged cartilage before significant arthritis develops. It reduces pain, improves mobility, restores joint function, and enhances overall quality of life. Advanced regenerative techniques promote healthier cartilage repair while minimising further joint deterioration. Combined with structured rehabilitation, these procedures enable many patients to safely return to work, recreational activities, and sports with improved confidence and long-term joint preservation.",
  },
  {
    short: "How it's done",
    question: "How is cartilage restoration performed?",
    points: [
      "The approach is selected based on defect size and location",
      "Options include microfracture, OATS, MACI, or biologic repair",
      "Arthroscopic or minimally invasive techniques may be used",
    ],
    answer:
      "The procedure is performed using advanced arthroscopic or minimally invasive techniques based on the size and location of the cartilage injury. Depending on the patient's condition, the surgeon may perform microfracture, OATS, MACI, or biologic-augmented cartilage repair to stimulate new cartilage formation or replace damaged tissue. Each technique is selected after careful evaluation to restore normal joint function and achieve the best possible long-term outcome.",
  },
];

const recoveryPhases = [
  {
    stage: "Protection",
    title: "Protect the repair & control swelling",
    text: "Early recovery protects the repaired cartilage while controlling swelling and gradually improving joint mobility.",
  },
  {
    stage: "Rebuilding",
    title: "Mobility & gait",
    text: "Guided movement, gait correction, and progressive exercises support mobility as healing advances.",
  },
  {
    stage: "Retraining",
    title: "Strength & balance",
    text: "Progressive strengthening and balance training rebuild support and control around the joint.",
  },
  {
    stage: "Clearance",
    title: "Assessment-led return to activity",
    text: "Functional exercises and follow-up assessments guide readiness to return to daily activities and sports.",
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

export default function CartilageRestoration() {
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
                Cartilage Restoration
              </h1>
              <p className="latarjet-hero__lead">
                Advanced cartilage care to preserve joint function and support an active lifestyle.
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

            <aside className="latarjet-hero__card" aria-label="When cartilage restoration may be considered">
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
              <p className="latarjet-kicker">Joint preservation</p>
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
              <h2 id="latarjet-understanding-title">What to know about cartilage restoration.</h2>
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
              <h2 id="latarjet-recovery-title">Recovery After Cartilage Restoration</h2>
              <p>Recovery following cartilage restoration is gradual and carefully supervised through a structured rehabilitation programme. Early recovery focuses on protecting the repaired cartilage while improving joint mobility and controlling swelling. Progressive strengthening, balance training, gait correction, and functional exercises are introduced as healing advances. Patients receive personalised rehabilitation and regular follow-up assessments to ensure optimal cartilage healing and a safe return to everyday activities and sports.</p>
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
                <h2 id="latarjet-cta-title">Ready to discuss cartilage restoration?</h2>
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
