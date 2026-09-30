import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import "../../styles/doctors.css";

const doctors = [
  {
    id: 1,
    name: "Dr. Barath Suresh",
    role: "Arthroscopy & Sports Medicine Surgeon",
    image: "/images/doctors/dr-barath-suresh.jpeg",
    href: "/team/dr-barath-suresh",
  },
  {
    id: 2,
    name: "Dr. Akshay Dhanda",
    role: "Arthroscopy & Orthopaedic Surgeon",
    image: "/images/doctors/dr-akshay-dhanda.png",
    href: "/team/dr-akshay-dhanda",
  },
  {
    id: 3,
    name: "Dr. Shekar Mudramaiah",
    role: "Orthopaedic & Arthroscopic Surgeon",
    image: "/images/doctors/dr-shekar-mudramaiah.jpeg",
    href: "/team/dr-shekar-mudramaiah",
  },
  {
    id: 4,
    name: "Dr. Prajna Poonacha M",
    role: "Sports Physiotherapist",
    image: "/images/doctors/dr-prajna-poonacha.jpeg",
    href: "/team/dr-prajna-poonacha",
  },
  {
    id: 5,
    name: "Dr. Sathya Vamsi Krishna",
    role: "Orthopaedic Surgeon",
    image: "/images/doctors/dr-sathya-vamsi-krishna.jpeg",
    href: "/team/dr-sathya-vamsi-krishna",
  },
  {
    id: 6,
    name: "Dr. Kavana Acharya",
    role: "Sports Physiotherapist",
    image: "/images/doctors/dr-kavana-acharya.jpeg",
    href: "/team/dr-kavana-acharya",
  },
  {
    id: 7,
    name: "Dr. Gopakumar",
    role: "Sports & Neurological Physiotherapist",
    image: "/images/doctors/dr-gopakumar.jpeg",
    href: "/team/dr-gopakumar",
  },
];

const AUTOPLAY_DELAY = 3600;

function DoctorsSection() {
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const scrollTimerRef = useRef(null);
  const resumeTimerRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const scrollToDoctor = useCallback((index, behavior = "smooth") => {
    const track = trackRef.current;
    const card = cardRefs.current[index];

    if (!track || !card) return;

    const left =
      card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2;

    track.scrollTo({
      left: Math.max(0, left),
      behavior,
    });

    setActiveIndex(index);
  }, []);

  const pauseTemporarily = useCallback(() => {
    window.clearTimeout(resumeTimerRef.current);
    setIsPaused(true);

    resumeTimerRef.current = window.setTimeout(() => {
      setIsPaused(false);
    }, 4500);
  }, []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      scrollToDoctor(0, "auto");
    });

    return () => window.cancelAnimationFrame(frame);
  }, [scrollToDoctor]);

  useEffect(() => {
    if (isPaused) return undefined;

    const timer = window.setTimeout(() => {
      const next = (activeIndex + 1) % doctors.length;
      scrollToDoctor(next);
    }, AUTOPLAY_DELAY);

    return () => window.clearTimeout(timer);
  }, [activeIndex, isPaused, scrollToDoctor]);

  useEffect(() => {
    function keepActiveCardCentred() {
      scrollToDoctor(activeIndex, "auto");
    }

    window.addEventListener("resize", keepActiveCardCentred);

    return () => {
      window.removeEventListener("resize", keepActiveCardCentred);
      window.clearTimeout(scrollTimerRef.current);
      window.clearTimeout(resumeTimerRef.current);
    };
  }, [activeIndex, scrollToDoctor]);

  function updateActiveCardAfterScroll() {
    window.clearTimeout(scrollTimerRef.current);

    scrollTimerRef.current = window.setTimeout(() => {
      const track = trackRef.current;
      if (!track) return;

      const trackCentre = track.scrollLeft + track.clientWidth / 2;
      let closestIndex = 0;
      let closestDistance = Number.POSITIVE_INFINITY;

      cardRefs.current.forEach((card, index) => {
        if (!card) return;

        const cardCentre = card.offsetLeft + card.offsetWidth / 2;
        const distance = Math.abs(trackCentre - cardCentre);

        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      setActiveIndex(closestIndex);
    }, 90);
  }

  function showPreviousDoctor() {
    pauseTemporarily();
    const previous =
      activeIndex === 0 ? doctors.length - 1 : activeIndex - 1;
    scrollToDoctor(previous);
  }

  function showNextDoctor() {
    pauseTemporarily();
    const next = (activeIndex + 1) % doctors.length;
    scrollToDoctor(next);
  }

  return (
    <section className="doctors-section" id="team">
      <div className="doctors-heading">
        <div>
          <span className="doctors-eyebrow">Meet the specialists</span>
          <h2>
            Expertise that keeps you <em>moving.</em>
          </h2>
        </div>

        <p>
          A multidisciplinary team of surgeons and sports physiotherapists,
          working together from diagnosis through recovery.
        </p>
      </div>

      <div className="doctors-carousel">
        <div
          ref={trackRef}
          className="doctors-track"
          onScroll={updateActiveCardAfterScroll}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onPointerDown={pauseTemporarily}
          onTouchStart={pauseTemporarily}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
          aria-label="ESMI doctor profiles"
        >
          {doctors.map((doctor, index) => {
            const isActive = index === activeIndex;

            return (
              <article
                ref={(element) => {
                  cardRefs.current[index] = element;
                }}
                className={`doctor-card ${isActive ? "is-active" : ""}`}
                key={doctor.id}
                aria-current={isActive ? "true" : undefined}
                onClick={() => {
                  pauseTemporarily();
                  scrollToDoctor(index);
                }}
              >
                <div className="doctor-photo">
                  <img src={doctor.image} alt={doctor.name} loading="lazy" />
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>

                <div className="doctor-details">
                  <span>ESMI specialist</span>
                  <h3>{doctor.name}</h3>
                  <p>{doctor.role}</p>

                  <a
                    href={doctor.href}
                    className="doctor-profile-link"
                    tabIndex={isActive ? 0 : -1}
                  >
                    View profile <ArrowUpRight size={16} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div className="doctors-controls">
          <div className="doctors-progress" aria-live="polite">
            <strong>{String(activeIndex + 1).padStart(2, "0")}</strong>
            <span />
            <small>{String(doctors.length).padStart(2, "0")}</small>
          </div>

          <div className="doctors-arrows">
            <button
              type="button"
              onClick={showPreviousDoctor}
              aria-label="Show previous doctor"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              type="button"
              onClick={showNextDoctor}
              aria-label="Show next doctor"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DoctorsSection;
