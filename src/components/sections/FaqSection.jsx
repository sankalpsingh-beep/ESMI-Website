import { useState } from "react";
import { ArrowRight, HelpCircle, Minus, Plus } from "lucide-react";
import "../../styles/faq.css";

const faqs = [
  {
    id: 1,
    question: "What is ESMI – Excelcare Sports Medicine Institute?",
    answer:
      "ESMI is a dedicated Centre of Excellence specializing in sports medicine, arthroscopic surgery, orthobiologics, rehabilitation, and athletic performance. Our multidisciplinary team brings diagnostics, minimally invasive treatment, sports physiotherapy, and evidence-based rehabilitation together under one roof.",
  },
  {
    id: 2,
    question: "Who should visit ESMI?",
    answer:
      "ESMI supports anyone experiencing sports injuries, joint pain, reduced mobility, or musculoskeletal problems. Our care is suitable for professional athletes, recreational players, fitness enthusiasts, working professionals, senior citizens, and children with sports-related injuries.",
  },
  {
    id: 3,
    question: "What conditions are treated at ESMI?",
    answer:
      "We treat conditions affecting the knee, shoulder, hip, elbow, ankle, hand, foot, and spine. These include ligament and meniscus injuries, cartilage damage, tendon problems, shoulder instability, arthritis, fractures, overuse injuries, sports trauma, and paediatric sports injuries.",
  },
  {
    id: 4,
    question: "Why choose ESMI for sports medicine and orthopaedic care?",
    answer:
      "ESMI combines internationally trained specialists, advanced arthroscopic surgery, regenerative medicine, sports physiotherapy, diagnostics, and athlete performance services. Every treatment plan focuses on accurate diagnosis, joint preservation, safe recovery, and long-term movement.",
  },
  {
    id: 5,
    question: "Do I need a referral to consult an ESMI specialist?",
    answer:
      "No. You can directly schedule an appointment with an ESMI specialist. If available, bring previous medical records, MRI scans, X-rays, and investigation reports so the team can perform a complete evaluation.",
  },
  {
    id: 6,
    question: "How does ESMI ensure personalized patient care?",
    answer:
      "Every patient receives an individual treatment pathway based on diagnosis, age, lifestyle, occupation, sporting goals, and overall health. Our multidisciplinary team collaborates throughout diagnosis, treatment, surgery, rehabilitation, and follow-up.",
  },
  {
    id: 7,
    question: "What is the role of rehabilitation in sports injury recovery?",
    answer:
      "Rehabilitation restores joint function, rebuilds strength, improves balance, corrects movement patterns, and helps prevent future injuries. Programmes progress through structured phases with regular assessments and sport-specific training.",
  },
  {
    id: 8,
    question: "Does ESMI offer treatment for arthritis without surgery?",
    answer:
      "Yes. Suitable patients may benefit from physiotherapy, regenerative therapies such as PRP, medications, activity modification, weight-management guidance, and strengthening exercises before joint replacement is considered.",
  },
  {
    id: 9,
    question: "How does ESMI help athletes improve performance?",
    answer:
      "ESMI offers movement screening, strength and conditioning, injury-prevention programmes, pre-season assessments, return-to-sport testing, sports nutrition guidance, and athlete monitoring to improve performance while reducing injury risk.",
  },
  {
    id: 10,
    question: "Does ESMI provide sports physiotherapy?",
    answer:
      "Yes. Sports physiotherapy is integrated into ESMI treatment pathways and may include injury rehabilitation, post-operative recovery, movement correction, manual therapy, sports taping, strength training, and injury prevention.",
  },
  {
    id: 11,
    question: "What diagnostic services are available at ESMI?",
    answer:
      "Diagnostic support includes digital X-rays, point-of-care musculoskeletal ultrasound, coordinated MRI and CT scanning, laboratory investigations, and sports-specific imaging protocols for accurate treatment planning.",
  },
  {
    id: 12,
    question: "Can I visit ESMI for a second opinion?",
    answer:
      "Absolutely. Our specialists review your medical history, clinical findings, imaging, and previous treatments before providing an independent, evidence-based opinion on surgical and non-surgical options.",
  },
  {
    id: 13,
    question: "Does ESMI treat children with sports injuries?",
    answer:
      "Yes. ESMI provides paediatric sports orthopaedic care for children and adolescents. Treatment considers growing bones and joints and prioritizes safe recovery, healthy development, and an appropriate return to activity.",
  },
  {
    id: 14,
    question: "What is Return-to-Sport testing?",
    answer:
      "Return-to-Sport testing objectively evaluates strength, balance, agility, movement quality, functional performance, and sport-specific ability before an athlete safely resumes training or competition.",
  },
  {
    id: 15,
    question: "Does ESMI offer rehabilitation after surgery?",
    answer:
      "Yes. Post-operative rehabilitation may include pain management, mobility exercises, strength and balance training, sport-specific rehabilitation, movement analysis, and objective functional testing.",
  },
  {
    id: 16,
    question: "What are Orthobiologics and Regenerative Therapies?",
    answer:
      "Orthobiologics are biological treatments that support the body's natural healing process. Selected options may include PRP, BMAC, prolotherapy, and biologic-augmented procedures for certain tendon, ligament, cartilage, arthritis, and sports conditions.",
  },
  {
    id: 17,
    question: "Do all sports injuries require surgery?",
    answer:
      "No. Many injuries can be managed with physiotherapy, bracing, medication, activity modification, regenerative treatment, and structured rehabilitation. Surgery is recommended only when it offers a clear clinical benefit.",
  },
  {
    id: 18,
    question: "What sports injuries are commonly treated at ESMI?",
    answer:
      "Common conditions include ACL and PCL tears, meniscus injuries, shoulder dislocation, rotator cuff tears, cartilage damage, ankle ligament injuries, tendon ruptures, muscle injuries, hip impingement, and overuse problems.",
  },
  {
    id: 19,
    question: "What is arthroscopic surgery?",
    answer:
      "Arthroscopy is a minimally invasive technique that uses a small camera and specialized instruments through tiny incisions to diagnose and treat joint conditions. It can reduce tissue damage and support earlier rehabilitation.",
  },
  {
    id: 20,
    question: "What makes ESMI different from a regular orthopaedic clinic?",
    answer:
      "ESMI brings surgeons, physiotherapists, sports scientists, regenerative medicine, advanced diagnostics, rehabilitation, strength and conditioning, and objective return-to-sport testing into one integrated sports medicine ecosystem.",
  },
];

const INITIAL_FAQ_COUNT = 5;

function FAQSection() {
  const [openId, setOpenId] = useState(1);
  const [showAll, setShowAll] = useState(false);

  const visibleFaqs = showAll
    ? faqs
    : faqs.slice(0, INITIAL_FAQ_COUNT);

  function toggleFaq(id) {
    setOpenId((current) => (current === id ? null : id));
  }

  function toggleAllFaqs() {
    if (showAll && openId > INITIAL_FAQ_COUNT) {
      setOpenId(1);
    }

    setShowAll(!showAll);
  }

  return (
    <section className="faq-section" id="faqs">
      <div className="faq-container">
        <header className="faq-header">
          <div>
            <span className="faq-eyebrow">Helpful information</span>
            <h2>
              Frequently asked <em>questions.</em>
            </h2>
          </div>

          <div className="faq-header-copy">
            <p>
              Clear answers about ESMI treatments, consultations, surgery,
              rehabilitation, and returning safely to activity.
            </p>
            <a href="#appointment">
              Ask our team <ArrowRight size={17} />
            </a>
          </div>
        </header>

        <div className="faq-glass-panel">
          <div className="faq-list">
            {visibleFaqs.map((faq, index) => {
              const isOpen = openId === faq.id;
              const answerId = `faq-answer-${faq.id}`;

              return (
                <article
                  className={`faq-item ${isOpen ? "is-open" : ""}`}
                  key={faq.id}
                >
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => toggleFaq(faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                  >
                    <span className="faq-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="faq-question-text">
                      {faq.question}
                    </span>

                    <span className="faq-icon" aria-hidden="true">
                      {isOpen ? <Minus size={19} /> : <Plus size={19} />}
                    </span>
                  </button>

                  <div
                    className="faq-answer-wrap"
                    id={answerId}
                    role="region"
                    aria-hidden={!isOpen}
                  >
                    <div className="faq-answer">
                      <HelpCircle size={18} aria-hidden="true" />
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <button
            type="button"
            className="faq-view-more"
            onClick={toggleAllFaqs}
            aria-expanded={showAll}
          >
            <span>
              {showAll
                ? "Show fewer questions"
                : `Read more FAQs (${faqs.length - INITIAL_FAQ_COUNT})`}
            </span>
            {showAll ? <Minus size={18} /> : <Plus size={18} />}
          </button>
        </div>
      </div>
    </section>
  );
}

export default FAQSection;
