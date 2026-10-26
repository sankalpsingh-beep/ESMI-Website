import {
  CalendarDays,
  Clock3,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from "lucide-react";
import { LOCATION_MAP_URL } from "../../data/navigation";
import "../../styles/location.css";

const MAP_EMBED =
  "https://www.google.com/maps?q=Excelcare%20Hospital%2C%203%2F2%2C%2027th%20Cross%2C%20Banashankari%202nd%20Stage%2C%20Bengaluru%20560070%2C%20Karnataka&output=embed";

function LocationSection() {
  return (
    <section className="location-section" id="location">
      <div className="location-container">
        <header className="location-heading">
          <div>
            <span className="location-eyebrow">Visit ESMI</span>
            <h2>
              Specialist care, <em>close to home.</em>
            </h2>
          </div>

          <p>
            ESMI is located inside Excelcare Hospital in Banashankari,
            Bengaluru, with convenient access for patients across South
            Bengaluru.
          </p>
        </header>

        <div className="location-panel">
          <div className="location-map">
            <iframe
              title="ESMI at Excelcare Hospital location map"
              src={MAP_EMBED}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />

            <a
              className="location-map-button"
              href={LOCATION_MAP_URL}
              target="_blank"
              rel="noreferrer"
            >
              <Navigation size={19} />
              Open in Google Maps
            </a>
          </div>

          <div className="location-details">
           

            <article className="location-info-card">
              <div className="location-info-icon">
                <MapPin size={23} />
              </div>

              <div>
                <span>Address</span>
                <p>
                  Excelcare Hospital, 3/2, 27th Cross, near Excelcare
                  Hospital, Banashankari 2nd Stage, Bengaluru – 560070,
                  Karnataka.
                </p>
              </div>
            </article>

            <article className="location-info-card">
              <div className="location-info-icon">
                <Clock3 size={23} />
              </div>

              <div className="location-hours">
                <span>Opening hours</span>

                <div>
                  <strong>Monday – Saturday</strong>
                  <p>9:00 AM – 5:00 PM</p>
                </div>

                <div>
                  <strong>Sunday</strong>
                  <p className="location-closed">Closed</p>
                </div>
              </div>
            </article>

            <div className="location-contact-grid">
              <a href="tel:+916362496493">
                <Phone size={21} />
                <span>
                  <small>Call us</small>
                  <strong>63624 96493</strong>
                </span>
              </a>

              <a href="mailto:esmi.excelcare@gmail.com">
                <Mail size={21} />
                <span>
                  <small>Email us</small>
                  <strong>esmi.excelcare@gmail.com</strong>
                </span>
              </a>
            </div>

            <div className="location-actions">
              <a
                className="location-primary-action"
                href={LOCATION_MAP_URL}
                target="_blank"
                rel="noreferrer"
              >
                <Navigation size={18} />
                Get directions
              </a>

              <a
                className="location-secondary-action"
                href="/contact"
              >
                <CalendarDays size={18} />
                Request Appointment
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LocationSection;
