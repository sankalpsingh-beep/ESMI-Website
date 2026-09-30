import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import hero1 from "../../assets/Home/Hero/1.png";
import hero2 from "../../assets/Home/Hero/2.jpg";
import hero3 from "../../assets/Home/Hero/3.png";
import hero4 from "../../assets/Home/Hero/4.png";

/*
  Use the exact filenames available in your Doctors folder.
  Your screenshot shows "Danda", not "Dhanda".
*/
const drAkshay = "/images/doctors/dr-akshay-dhanda.png";
const drBarath = "/images/doctors/dr-barath-suresh.jpeg";


import "../../styles/hero.css";

const slides = [
  {
    id: 1,
    type: "service",
    image: hero1,
    title: "Excellence in Sports Medicine & Joint Preservation",
    description:
      "Delivering advanced arthroscopy, biologic therapies, precision reconstruction and evidence-based rehabilitation for optimal patient outcomes.",
    alt: "Excellence in Sports Medicine and Joint Preservation",
  },
  {
    id: 2,
    type: "service",
    image: hero2,
    title: "Advanced Knee Preservation & Reconstruction",
    description:
      "Specialized arthroscopic solutions for ligament injuries, meniscal tears, cartilage restoration and complex knee conditions.",
    alt: "Advanced Knee Preservation and Reconstruction",
  },
  {
    id: 3,
    type: "service",
    image: hero3,
    title: "Advanced Shoulder Arthroscopy & Reconstruction",
    description:
      "Comprehensive treatment for rotator cuff tears, instability, dislocations, labral injuries and sports-related conditions.",
    alt: "Advanced Shoulder Arthroscopy and Reconstruction",
  },
  {
    id: 4,
    type: "service",
    image: hero4,
    title: "Advanced Wrist Arthroscopy & Reconstruction",
    description:
      "Expert surgical care for ligament injuries, fractures, tendon disorders and complex wrist pathology.",
    alt: "Advanced Wrist Arthroscopy and Reconstruction",
  },
  {
    id: 5,
    type: "doctors",
    image: hero1,
    title: "Meet Our Sports Medicine Specialists",
    description:
      "Experienced orthopaedic surgeons delivering advanced arthroscopy, joint preservation and sports injury care.",
    alt: "ESMI sports medicine specialists",
  },
];

const doctors = [
  {
    id: 1,
    image: drBarath,
    name: "Dr. Barath Suresh",
    role: "Clinical Co-Lead, ESMI",
    qualifications: [
      "MBBS",
      "MS Orthopaedics",
      "FIAS – ISAKOS Fellow in Arthroscopy & Sports Medicine",
      "Assistant Medical Director – Excelcare",
    ],
  },
  {
    id: 2,
    image: drAkshay,
    name: "Dr. Akshay Dhanda",
    role: "Consultant, Arthroscopy & Orthopaedics",
    qualifications: [
      "MS Ortho, DNB, MNAMS",
      "Fellowship in Arthroscopy & Sports Medicine",
      "Fellowship in Upper Limb Arthroscopy",
      "FIFA Diploma in Football Medicine",
      "1000+ ACL Reconstructions",
    ],
  },
];

function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeSlide = slides[currentSlide];
  const isDoctorSlide = activeSlide.type === "doctors";

  useEffect(() => {
    if (isPaused) {
      return undefined;
    }

    const sliderInterval = window.setInterval(() => {
      setCurrentSlide((previousSlide) =>
        previousSlide === slides.length - 1
          ? 0
          : previousSlide + 1
      );
    }, 6000);

    return () => {
      window.clearInterval(sliderInterval);
    };
  }, [isPaused]);

  function showPreviousSlide() {
    setCurrentSlide((previousSlide) =>
      previousSlide === 0
        ? slides.length - 1
        : previousSlide - 1
    );
  }

  function showNextSlide() {
    setCurrentSlide((previousSlide) =>
      previousSlide === slides.length - 1
        ? 0
        : previousSlide + 1
    );
  }

  function selectSlide(slideIndex) {
    setCurrentSlide(slideIndex);
  }

  function scrollToSection(sectionId) {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <section
      className={`hero-slider ${
        isDoctorSlide ? "hero-slider-doctors" : ""
      }`}
      aria-label="ESMI services"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div key={activeSlide.id} className="hero-slide">
        <div className="hero-background">
          <img
            src={activeSlide.image}
            alt={activeSlide.alt}
            className="hero-image"
          />

          <div className="hero-image-overlay" />
        </div>

        <div className="hero-content">
          <div
            className={`hero-content-inner ${
              isDoctorSlide
                ? "hero-content-inner-doctors"
                : ""
            }`}
          >
            <p className="hero-eyebrow">
              Excelcare Sports Medicine Institute
            </p>

            <h1>{activeSlide.title}</h1>

            <p className="hero-description">
              {activeSlide.description}
            </p>

            {isDoctorSlide ? (
              <div className="hero-doctors">
                {doctors.map((doctor) => (
                  <article
                    className="hero-doctor-card"
                    key={doctor.id}
                  >
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="hero-doctor-image"
                    />

                    <div className="hero-doctor-information">
                      <h2>{doctor.name}</h2>

                      <p className="hero-doctor-role">
                        {doctor.role}
                      </p>

                      <ul>
                        {doctor.qualifications.map(
                          (qualification) => (
                            <li key={qualification}>
                              {qualification}
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="hero-actions">
                <button
                  type="button"
                  className="hero-primary-button"
                  onClick={() =>
                    scrollToSection("appointment")
                  }
                >
                  Book an Appointment
                </button>

                <button
                  type="button"
                  className="hero-secondary-button"
                  onClick={() =>
                    scrollToSection("centres")
                  }
                >
                  Explore Our Expertise
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <button
        type="button"
        className="hero-arrow hero-arrow-left"
        onClick={showPreviousSlide}
        aria-label="Show previous slide"
      >
        <ChevronLeft size={24} />
      </button>

      <button
        type="button"
        className="hero-arrow hero-arrow-right"
        onClick={showNextSlide}
        aria-label="Show next slide"
      >
        <ChevronRight size={24} />
      </button>

      <div
        className="hero-dots"
        aria-label="Choose hero slide"
      >
        {slides.map((slide, slideIndex) => (
          <button
            type="button"
            key={slide.id}
            className={`hero-dot ${
              slideIndex === currentSlide
                ? "hero-dot-active"
                : ""
            }`}
            onClick={() => selectSlide(slideIndex)}
            aria-label={`Show slide ${slideIndex + 1}`}
            aria-current={
              slideIndex === currentSlide
                ? "true"
                : undefined
            }
          />
        ))}
      </div>

      <div className="hero-slide-counter">
        <span>
          {String(currentSlide + 1).padStart(2, "0")}
        </span>

        <div className="hero-counter-line" />

        <span>
          {String(slides.length).padStart(2, "0")}
        </span>
      </div>
    </section>
  );
}

export default HeroSection;