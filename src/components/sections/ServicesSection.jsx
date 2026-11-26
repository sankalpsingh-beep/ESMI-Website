import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "../../styles/services.css";

const services = [
  [1, "Shoulder", "Latarjet Procedure", "teal"],
  [2, "Shoulder", "AC Joint Reconstruction", "blue"],
  [3, "Shoulder", "SLAP Repair & Biceps Tenodesis", "gold"],
  [4, "Shoulder", "Arthroscopic Rotator Cuff Repair", "rose"],
  [5, "Knee", "Knee Realignment Osteotomy (HTO / DFO)", "blue"],
  [6, "Knee", "Meniscus Repair", "teal"],
  [7, "Foot & Ankle", "Ankle Arthroscopy", "rose"],
  [8, "Elbow", "Elbow Arthroscopy", "gold"],
  [9, "Hip", "Hip Arthroscopy", "gold"],
  [10, "Knee", "Arthroscopic ACL Reconstruction", "teal"],
  [11, "Shoulder", "Bankart Repair (Shoulder Dislocation)", "blue"],
  [12, "Knee", "Patellar & Quadriceps Tendon Repair", "rose"],
  [13, "Knee", "MPFL Reconstruction (Kneecap Dislocation)", "rose"],
  [14, "Knee", "Cartilage Restoration", "blue"],
  [15, "Knee", "Meniscus Transplant (Allograft)", "gold"],
  [16, "Knee", "Multi-ligament Knee Reconstruction", "teal"],
  [17, "Knee", "ACL Reconstruction with Synthetic Augmentation", "blue"],
  [18, "Knee", "PCL Reconstruction", "gold"],
  [19, "Paediatric", "Paediatric Sports Orthopaedics", "rose"],
].map(([id, category, title, color]) => ({
  id,
  category,
  title,
  color,
}));

// Fires the observer callback often enough to reliably catch the
// card that is most centered in the track, not just "any overlap".
const INTERSECTION_THRESHOLDS = Array.from({ length: 21 }, (_, i) => i / 20);

const procedurePaths = {
  "Latarjet Procedure": "/shoulder-arthroscopy-latarjet-bone-block",
  "AC Joint Reconstruction": "/ac-joint-reconstruction",
  "SLAP Repair & Biceps Tenodesis": "/slap-repair-biceps-tenodesis",
  "Arthroscopic Rotator Cuff Repair": "/rotator-cuff-repair-arthroscopic",
  "Knee Realignment Osteotomy (HTO / DFO)": "/osteotomy-around-the-knee-hto-dfo",
  "Meniscus Repair": "/meniscus-surgery-repair-partial-meniscectomy",
  "Ankle Arthroscopy": "/ankle-arthroscopy",
  "Elbow Arthroscopy": "/elbow-arthroscopy",
  "Hip Arthroscopy": "/hip-arthroscopy",
  "Arthroscopic ACL Reconstruction": "/acl-reconstruction-arthroscopic",
  "Bankart Repair (Shoulder Dislocation)": "/shoulder-arthroscopy-bankart-repair",
  "Patellar & Quadriceps Tendon Repair": "/patellar-quadriceps-tendon-repair",
  "MPFL Reconstruction (Kneecap Dislocation)": "/patellofemoral-stabilisation-mpfl-reconstruction",
  "Cartilage Restoration": "/cartilage-restoration",
  "Meniscus Transplant (Allograft)": "/meniscus-transplant-allograft",
  "Multi-ligament Knee Reconstruction": "/multi-ligament-knee-reconstruction",
};

function ServicesSection() {
  const navigate = useNavigate();
  const trackRef = useRef(null);
  const cardRefs = useRef(new Map());

  const [activeId, setActiveId] = useState(services[0].id);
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
            <h2>Procedures we perform</h2>
          </div>
          <p>
            Keyhole and joint-preserving surgery for the knee, shoulder, hip,
            elbow and ankle.
          </p>
        </header>

        <div
          className="services-carousel"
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
                  </div>

                  <div className="service-card-content">
                    <span className="service-category">{service.category}</span>
                    <h3>{service.title}</h3>
                    <button
                      type="button"
                      className="service-link"
                      aria-label={`View details about ${service.title}`}
                      onClick={() => navigate(procedurePaths[service.title] || "/core-sports-medicine-surgery")}
                    >
                      View details <ArrowUpRight size={18} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
