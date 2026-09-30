import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import "../../styles/services.css";

const services = [
  [1, "Shoulder", "Shoulder Arthroscopy — Latarjet / Bone Block", "teal"],
  [2, "Shoulder", "AC Joint Reconstruction", "blue"],
  [3, "Shoulder", "SLAP Repair & Biceps Tenodesis", "gold"],
  [4, "Shoulder", "Rotator Cuff Repair — Arthroscopic", "rose"],
  [5, "Knee", "Osteotomy Around the Knee (HTO / DFO)", "blue"],
  [6, "Knee", "Meniscus Surgery — Repair & Partial Meniscectomy", "teal"],
  [7, "Foot & Ankle", "Ankle Arthroscopy", "rose"],
  [8, "Elbow", "Elbow Arthroscopy", "gold"],
  [9, "Hip", "Hip Arthroscopy", "gold"],
  [10, "Knee", "ACL Reconstruction — Arthroscopic", "teal"],
  [11, "Shoulder", "Shoulder Arthroscopy — Bankart Repair", "blue"],
  [12, "Knee", "Patellar & Quadriceps Tendon Repair", "rose"],
  [13, "Knee", "Patellofemoral Stabilisation — MPFL Reconstruction", "rose"],
  [14, "Knee", "Cartilage Restoration", "blue"],
  [15, "Knee", "Meniscus Transplant (Allograft)", "gold"],
  [16, "Knee", "Multi-ligament Knee Reconstruction", "teal"],
  [17, "Knee", "Synthetic Graft ACL Reconstruction", "blue"],
  [18, "Knee", "PCL Reconstruction", "gold"],
  [19, "Paediatric", "Paediatric Sports Orthopaedics", "rose"],
].map(([id, category, title, color]) => ({
  id,
  category,
  title,
  color,
  image: `/images/services/core-surgery/${String(id).padStart(2, "0")}.png`,
}));

const AUTOPLAY_MS = 3600;

// Fires the observer callback often enough to reliably catch the
// card that is most centered in the track, not just "any overlap".
const INTERSECTION_THRESHOLDS = Array.from({ length: 21 }, (_, i) => i / 20);

function ServicesSection() {
  const trackRef = useRef(null);
  const cardRefs = useRef(new Map());

  const [activeId, setActiveId] = useState(services[0].id);
  const [autoplayEnabled, setAutoplayEnabled] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const playing = autoplayEnabled && !isHovering && !reducedMotion;

  // Respect the user's OS-level motion preference.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handleChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  // Auto-highlight whichever card is nearest the center of the track.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        let best = null;
        entries.forEach((entry) => {
          if (!best || entry.intersectionRatio > best.intersectionRatio) {
            best = entry;
          }
        });
        if (best && best.intersectionRatio > 0.15) {
          setActiveId(Number(best.target.dataset.id));
        }
      },
      { root: track, rootMargin: "0px -35% 0px -35%", threshold: INTERSECTION_THRESHOLDS }
    );

    cardRefs.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Auto-scroll loop.
  useEffect(() => {
    if (!playing) return undefined;
    const track = trackRef.current;
    if (!track) return undefined;

    const id = setInterval(() => {
      const firstCard = cardRefs.current.get(services[0].id);
      const gap = parseFloat(getComputedStyle(track).columnGap || "18") || 18;
      const step = firstCard ? firstCard.offsetWidth + gap : 300;
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;

      if (atEnd) {
        track.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        track.scrollBy({ left: step, behavior: "smooth" });
      }
    }, AUTOPLAY_MS);

    return () => clearInterval(id);
  }, [playing]);

  const registerCard = useCallback((id, el) => {
    if (el) cardRefs.current.set(id, el);
    else cardRefs.current.delete(id);
  }, []);

  const scrollToCard = (id) => {
    const el = cardRefs.current.get(id);
    if (el) el.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  return (
    <section className="services-section" id="core-surgery">
      <div className="services-container">
        <header className="services-header">
          <div>
            <span className="services-label">Core sports medicine surgery</span>
            <h2>Specialist care for every move.</h2>
          </div>
          <p>
            Advanced arthroscopic and joint-preservation treatments designed
            to help you recover stronger and return confidently.
          </p>
        </header>

        <div
          className="services-carousel"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          onFocus={() => setIsHovering(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setIsHovering(false);
          }}
        >
          <div className="services-track" ref={trackRef} role="list" tabIndex={-1}>
            {services.map((service) => {
              const isActive = service.id === activeId;
              return (
                <article
                  role="listitem"
                  key={service.id}
                  data-id={service.id}
                  ref={(el) => registerCard(service.id, el)}
                  className={`service-card service-card--${service.color}${
                    isActive ? " is-active" : ""
                  }`}
                  onClick={() => scrollToCard(service.id)}
                >
                  <div className="service-card-sheen" aria-hidden="true" />
                  <div className="service-card-top">
                    <span className="service-number">{String(service.id).padStart(2, "0")}</span>
                    <div className="service-image-wrap">
                      <img src={service.image} alt="" />
                    </div>
                  </div>

                  <div className="service-card-content">
                    <span className="service-category">{service.category}</span>
                    <h3>{service.title}</h3>
                    <button
                      type="button"
                      className="service-link"
                      aria-label={`View details about ${service.title}`}
                    >
                      View details <ArrowUpRight size={18} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="services-controls">
            <button
              type="button"
              className="services-playpause"
              onClick={() => setAutoplayEnabled((v) => !v)}
              aria-pressed={autoplayEnabled}
              aria-label={autoplayEnabled ? "Pause auto-scrolling" : "Resume auto-scrolling"}
            >
              {autoplayEnabled ? <Pause size={18} /> : <Play size={18} />}
            </button>
            <div className="services-progress" aria-hidden="true">
              <span
                key={`${activeId}-${playing}`}
                className="services-progress-fill"
                style={{ animationPlayState: playing ? "running" : "paused" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;