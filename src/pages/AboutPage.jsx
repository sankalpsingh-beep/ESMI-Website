import {
  Activity,
  ArrowRight,
  Bone,
  CircleCheck,
  Dumbbell,
  HeartPulse,
  Microscope,
  MoveRight,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Target,
  UsersRound,
} from "lucide-react";

const aboutImage = "/images/about.png";
import "../styles/about-esmi.css";
import AIGeneratedNote from "../components/ui/AIGeneratedNote";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const expertise = [
  {
    icon: Bone,
    title: "Advanced Arthroscopy",
    text: "Minimally invasive surgery for the knee, shoulder, hip, elbow and ankle.",
  },
  {
    icon: Sparkles,
    title: "Orthobiologics",
    text: "PRP, BMAC, stem cell therapy, prolotherapy and biologic-augmented procedures.",
  },
  {
    icon: Activity,
    title: "Sports Injury Care",
    text: "Specialist care for ligament, cartilage, meniscus and complex sports injuries.",
  },
  {
    icon: Dumbbell,
    title: "Athletic Rehabilitation",
    text: "In-house rehabilitation, strength training and safe return-to-sport programmes.",
  },
  {
    icon: Target,
    title: "Joint Preservation",
    text: "Evidence-based treatment focused on protecting joints and restoring movement.",
  },
];

const carePathway = [
  {
    number: "01",
    title: "Accurate diagnosis",
    text: "Clinical evaluation, advanced imaging and point-of-care musculoskeletal ultrasound.",
  },
  {
    number: "02",
    title: "Personalised treatment",
    text: "A coordinated plan combining non-surgical care, regenerative medicine or surgery when required.",
  },
  {
    number: "03",
    title: "Guided rehabilitation",
    text: "Progressive physiotherapy, movement analysis, strength and conditioning under one team.",
  },
  {
    number: "04",
    title: "Confident return",
    text: "Objective return-to-sport testing and performance support for a safe, lasting recovery.",
  },
];

const specialties = [
  "Ligament reconstruction",
  "Cartilage restoration",
  "Meniscus preservation",
  "Joint preservation surgery",
  "Paediatric sports orthopaedics",
  "Revision sports surgery",
];

function scrollToSection(sectionId) {
  document.getElementById(sectionId)?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}

function AboutESMI() {
  return (
    <>
      <Navbar />

      <main className="about-esmi-page">
        <section className="about-hero" aria-labelledby="about-esmi-title">
          <div className="about-hero__glow about-hero__glow--one" />
          <div className="about-hero__glow about-hero__glow--two" />

          <div className="about-shell about-hero__grid">
            <div className="about-hero__content">
              <p className="about-kicker">About ESMI</p>
              <h1 id="about-esmi-title">
                A Centre of Excellence for
                <span> Sports Medicine.</span>
              </h1>
              <p className="about-hero__lead">
                World-class musculoskeletal care for athletes, active
                individuals and patients of all ages—delivered under one roof at
                Excelcare Hospital, Banashankari, Bengaluru.
              </p>

              <div className="about-hero__actions">
                <button
                  type="button"
                  className="about-button about-button--gold"
                  onClick={() => window.location.assign("/contact")}
                >
                  Book a consultation
                  <ArrowRight size={19} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="about-button about-button--outline"
                  onClick={() => scrollToSection("our-expertise")}
                >
                  Explore Our Expertise
                </button>
              </div>

              <div className="about-hero__trust" aria-label="ESMI key strengths">
                <span><ShieldCheck size={20} /> Joint preservation</span>
                <span><UsersRound size={20} /> Multidisciplinary care</span>
                <span><HeartPulse size={20} /> Complete rehabilitation</span>
              </div>
            </div>

            <figure className="about-hero__visual">
              <img
                src={aboutImage}
                alt="Illustrative reception interior"
              />
              <figcaption>
                <span>ESMI</span>
                Excelcare Sports Medicine Institute
              </figcaption>
              <AIGeneratedNote
                overlay
                className="ai-image-disclosure--top-left"
              />
            </figure>
          </div>
        </section>

        <section className="about-intro" aria-labelledby="about-intro-title">
          <div className="about-shell about-intro__grid">
            <div className="about-section-heading">
              <p className="about-kicker about-kicker--teal">Who we are</p>
              <h2 id="about-intro-title">
                Specialist expertise. One connected team.
              </h2>
            </div>

            <div className="about-intro__copy">
              <p className="about-intro__lead">
                ESMI—Excelcare Sports Medicine Institute—is a dedicated Centre
                of Excellence for Sports Medicine, Arthroscopy, Orthobiologics
                and Athletic Rehabilitation.
              </p>
              <p>
                We combine advanced surgical expertise, regenerative medicine,
                comprehensive rehabilitation and performance-focused care to
                support every stage of recovery. Our goal is simple: preserve
                joints, restore movement and help every patient return safely to
                the activities they value.
              </p>
            </div>
          </div>

          <div className="about-shell about-facts" aria-label="ESMI care highlights">
            <div>
              <strong>5</strong>
              <span>Joints covered by advanced arthroscopy</span>
            </div>
            <div>
              <strong>360°</strong>
              <span>Care from diagnosis to return to sport</span>
            </div>
            <div>
              <strong>1</strong>
              <span>Integrated multidisciplinary institute</span>
            </div>
          </div>
        </section>

        <section className="about-expertise" id="our-expertise" aria-labelledby="expertise-title">
          <div className="about-shell">
            <div className="about-expertise__header">
              <div className="about-section-heading about-section-heading--light">
                <p className="about-kicker">What we do</p>
                <h2 id="expertise-title">Complete sports medicine care.</h2>
              </div>
              <p>
                Advanced treatment, precise rehabilitation and performance care
                designed around your condition, lifestyle and goals.
              </p>
            </div>

            <div className="about-expertise__grid">
              {expertise.map(({ icon: Icon, title, text }) => (
                <article className="about-expertise-card" key={title}>
                  <Icon size={27} strokeWidth={1.7} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <MoveRight size={22} className="about-expertise-card__arrow" aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-specialties" aria-labelledby="specialties-title">
          <div className="about-shell about-specialties__grid">
            <div className="about-specialties__panel">
              <p className="about-kicker about-kicker--teal">Surgical expertise</p>
              <h2 id="specialties-title">Precision care for routine and complex conditions.</h2>
              <p>
                Our specialists perform minimally invasive arthroscopic surgery
                of the knee, shoulder, hip, elbow and ankle, supported by
                modern diagnostics and rehabilitation.
              </p>

              <ul>
                {specialties.map((specialty) => (
                  <li key={specialty}>
                    <CircleCheck size={20} aria-hidden="true" />
                    {specialty}
                  </li>
                ))}
              </ul>
            </div>

            <aside className="about-regenerative">
              <div className="about-regenerative__icon">
                <Microscope size={34} aria-hidden="true" />
              </div>
              <p className="about-regenerative__eyebrow">Advanced healing solutions</p>
              <h3>Orthobiologics &amp; Regenerative Therapies</h3>
              <p>
                Selected patients may benefit from PRP, Bone Marrow Aspirate
                Concentrate (BMAC), stem cell therapy, prolotherapy and
                biologic-augmented surgical procedures that support healing and
                recovery.
              </p>
              <div className="about-regenerative__note">
                Every recommendation follows a complete specialist assessment
                and is personalised to the patient.
              </div>
            </aside>
          </div>
        </section>

        <section className="about-pathway" aria-labelledby="pathway-title">
          <div className="about-shell">
            <div className="about-pathway__heading">
              <div className="about-section-heading">
                <p className="about-kicker about-kicker--teal">The ESMI approach</p>
                <h2 id="pathway-title">One seamless recovery pathway.</h2>
              </div>
              <p>
                Surgeons, physiotherapists, sports scientists and specialist
                consultants work together around one personalised care plan.
              </p>
            </div>

            <div className="about-pathway__grid">
              {carePathway.map((step) => (
                <article className="about-pathway-card" key={step.number}>
                  <span>{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>

            <div className="about-support-strip">
              <Stethoscope size={27} aria-hidden="true" />
              <p>
                Supported by dedicated cardiology, pulmonology and on-call super
                specialists for coordinated care in routine and complex cases.
              </p>
            </div>
          </div>
        </section>

        <section className="about-leadership" aria-labelledby="leadership-title">
          <div className="about-shell about-leadership__grid">
            <div className="about-section-heading about-section-heading--light">
              <p className="about-kicker">Clinical leadership</p>
              <h2 id="leadership-title">Led by experienced sports medicine specialists.</h2>
              <p>
                ESMI is led by renowned Sports Medicine and Arthroscopy Surgeons,
                supported by an experienced multidisciplinary team.
              </p>
            </div>

            <div className="about-leadership__names">
              <article>
                <span>Sports Medicine &amp; Arthroscopy Surgeon</span>
                <h3>Dr. Akshay Dhanda</h3>
              </article>
              <article>
                <span>Sports Medicine &amp; Arthroscopy Surgeon</span>
                <h3>Dr. Barath Suresh</h3>
              </article>
              <p>
                Together with physiotherapists, sports scientists and specialist
                consultants, the team delivers coordinated, evidence-based care.
              </p>
            </div>
          </div>
        </section>

        <section className="about-promise" aria-labelledby="promise-title">
          <div className="about-shell about-promise__inner">
            <p className="about-kicker about-kicker--teal">Our purpose</p>
            <h2 id="promise-title">
              Recover stronger. Move with confidence.
              <span> Return to what you love.</span>
            </h2>
            <p>
              Whether you are a professional athlete, weekend sports enthusiast
              or someone seeking expert orthopaedic care, our team is committed
              to helping you achieve a safe and lasting recovery.
            </p>
          </div>
        </section>

        <section className="about-cta" id="appointment" aria-labelledby="about-cta-title">
          <div className="about-shell about-cta__inner">
            <div>
              <p className="about-kicker">Expert care starts here</p>
              <h2 id="about-cta-title">Ready to move forward?</h2>
              <p>
                Consult the ESMI team at Excelcare Hospital, Banashankari,
                Bengaluru.
              </p>
            </div>
            <a className="about-button about-button--gold" href="/contact">
              Book a consultation
              <ArrowRight size={19} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default AboutESMI;
