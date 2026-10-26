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
    title: "Restoring stability after an ACL tear",
    text: "An anterior cruciate ligament (ACL) tear is a common sports injury affecting athletes and active people. ESMI performs arthroscopic ACL reconstruction using minimally invasive techniques to restore knee stability and function, with treatment plans tailored to age, activity, occupation, and sporting goals.",
  },
  {
    label: "Surgical planning",
    title: "A graft-based reconstruction for your goals",
    text: "ACL reconstruction replaces the torn ligament with a carefully selected tendon graft. High-definition arthroscopy allows precise graft placement through small incisions, followed by fixation to restore knee mechanics. The care team considers activity level, associated injuries, and return-to-sport goals when planning treatment.",
  },
  {
    label: "Rehabilitation",
    title: "Strength and confidence through guided recovery",
    text: "Successful treatment continues beyond surgery. Sports physiotherapy and evidence-based rehabilitation progressively rebuild strength, balance, stability, and confidence. Return-to-play assessment helps guide a safe progression to running, recreation, and competitive sports.",
  },
];

const indicationChips = [
  "Complete ACL tear",
  "Persistent knee instability or giving way",
  "Pivoting sports or demanding physical activity",
  "Associated meniscus or cartilage injury",
];

const understandingPanels = [
  {
    short: "Why it's done",
    question: "Why is ACL reconstruction performed?",
    points: [
      "Addresses a completely torn ACL and ongoing instability",
      "Restores knee stability and function",
      "Helps protect the meniscus and cartilage from further injury",
    ],
    answer:
      "ACL reconstruction may be recommended when the ligament is completely torn or knee instability affects daily activity, work, or sport. Repeated episodes of the knee giving way can increase the risk of meniscus tears, cartilage damage, and early arthritis. Reconstruction aims to restore stability and protect surrounding structures.",
  },
  {
    short: "When it's advised",
    question: "When may ACL reconstruction be recommended?",
    points: [
      "Persistent instability after an ACL injury",
      "A planned return to pivoting sports",
      "Associated meniscus or cartilage damage",
    ],
    answer:
      "An orthopaedic surgeon may recommend reconstruction for persistent knee instability, participation in pivoting sports such as football, basketball, badminton, or cricket, or associated meniscus or cartilage injuries. It may also be considered when work or other activities require a stable knee.",
  },
  {
    short: "Benefits",
    question: "What are the benefits of arthroscopic ACL reconstruction?",
    points: [
      "Improves knee stability and joint function",
      "Uses small incisions with minimal tissue damage",
      "Supports a structured return to activity and sport",
    ],
    answer:
      "Arthroscopic ACL reconstruction aims to improve knee stability, restore function, reduce recurrent instability, and help protect the meniscus and cartilage from further injury. Small incisions and structured rehabilitation support recovery and a gradual return to everyday activities and sports.",
  },
  {
    short: "How it's done",
    question: "How is arthroscopic ACL reconstruction performed?",
    points: [
      "An arthroscope provides a view inside the knee",
      "A selected tendon graft replaces the torn ACL",
      "Bone tunnels and fixation devices secure the graft",
    ],
    answer:
      "The procedure is performed through small keyhole incisions using an arthroscope. The damaged ACL is removed, and a tendon graft is positioned through bone tunnels and secured with fixation devices. The surgeon checks graft placement and knee stability before completing the procedure. Rehabilitation usually begins soon after surgery.",
  },
];

const recoveryPhases = [
  {
    stage: "Early recovery",
    title: "Swelling control & knee movement",
    text: "Early physiotherapy focuses on reducing swelling, restoring knee motion, and improving muscle activation.",
  },
  {
    stage: "Strength",
    title: "Progressive strength & balance",
    text: "As healing progresses, strengthening and balance training rebuild support and control around the knee.",
  },
  {
    stage: "Agility",
    title: "Movement skills & sport preparation",
    text: "Agility drills and sport-specific rehabilitation are introduced progressively under clinical and physiotherapy guidance.",
  },
  {
    stage: "Return",
    title: "Assessment-led return to play",
    text: "Follow-up and return-to-sport assessments guide readiness to resume recreation or competitive sports safely.",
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
      id="acl-tabpanel"
      aria-labelledby={`acl-tab-${index}`}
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

export default function ACLReconstruction() {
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
          aria-labelledby="acl-title"
          style={{ "--latarjet-hero-image": 'url("/images/services/core-surgery/10.png")' }}
        >
          <div className="latarjet-shell latarjet-hero__grid">
            <div className="latarjet-hero__content">
              <p className="latarjet-kicker latarjet-kicker--gold">Core Sports Medicine Surgery</p>
              <h1 id="acl-title"><span>ACL Reconstruction — Arthroscopic</span></h1>
              <p className="latarjet-hero__lead">
                Arthroscopic ligament reconstruction to restore knee stability and support a confident return to activity.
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
                  onClick={() => scrollToSection("acl-understanding")}
                >
                  Understand the Procedure
                </button>
              </div>
            </div>
            <aside className="latarjet-hero__card" aria-label="When ACL reconstruction may be considered">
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

        <section className="latarjet-overview" aria-labelledby="acl-overview-title">
          <div className="latarjet-shell">
            <div className="latarjet-section-heading">
              <p className="latarjet-kicker">The ESMI approach</p>
              <h2 id="acl-overview-title">Personalized ACL care from diagnosis to return to sport.</h2>
            </div>
            <CoreSurgeryOverviewCards cards={overviewCards} />
          </div>
        </section>

        <section
          className="latarjet-understanding"
          id="acl-understanding"
          aria-labelledby="acl-understanding-title"
        >
          <div className="latarjet-shell">
            <div className="latarjet-section-heading latarjet-section-heading--glass">
              <p className="latarjet-kicker latarjet-kicker--gold">Understanding the procedure</p>
              <h2 id="acl-understanding-title">What to know about arthroscopic ACL reconstruction.</h2>
            </div>
            <div className="latarjet-split">
              <div className="latarjet-tabs" role="tablist" aria-label="ACL reconstruction questions">
                {understandingPanels.map((panel, index) => (
                  <button
                    key={panel.question}
                    type="button"
                    role="tab"
                    id={`acl-tab-${index}`}
                    aria-selected={index === openPanel}
                    aria-controls="acl-tabpanel"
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

        <section className="latarjet-recovery" aria-labelledby="acl-recovery-title">
          <div className="latarjet-shell">
            <div className="latarjet-section-heading">
              <p className="latarjet-kicker">Recovery after surgery</p>
              <h2 id="acl-recovery-title">A progressive, assessment-led return to activity.</h2>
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

        <section className="latarjet-cta" id="appointment" aria-labelledby="acl-cta-title">
          <div className="latarjet-shell">
            <div className="latarjet-cta__card">
              <div className="latarjet-cta__text">
                <p className="latarjet-kicker latarjet-kicker--gold">Expert care starts here</p>
                <h2 id="acl-cta-title">Ready to discuss ACL treatment?</h2>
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