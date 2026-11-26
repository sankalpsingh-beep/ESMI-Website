import "../../styles/esmi-footer.css";
import { LOCATION_DIRECTIONS_URL } from "../../data/navigation";

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "About ESMI", href: "/#about" },
  { label: "Centre of Excellence", href: "/#centres" },
  { label: "Our Doctors", href: "/team" },
  { label: "Announcements & Collaborations", href: "/announcements" },
  { label: "Patient Stories", href: "/#testimonials" },
  { label: "FAQs", href: "/#faqs" },
];

const centreLinks = [
  { label: "Core Sports Medicine Surgery", href: "/core-sports-medicine-surgery" },
  { label: "Orthobiologics", href: "/orthobiologics" },
  { label: "Non-Surgical Sports Medicine", href: "/non-surgical-sports-medicine" },
  { label: "Rehabilitation & Performance", href: "/rehabilitation" },
  { label: "Diagnostics & Imaging", href: "/#location" },
];

function ESMIFooter({
  logoSrc = "/images/services/core-surgery/esmi-logo-white.png",
}) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="esmi-footer">
      <div className="esmi-footer__inner">
        <div className="esmi-footer__brand">
          <a className="esmi-footer__identity" href="#home" aria-label="ESMI home">
            {logoSrc ? (
              <img src={logoSrc} alt="ESMI - Excelcare Sports Medicine Institute" />
            ) : (
              <span className="esmi-footer__wordmark">ESMI</span>
            )}
          </a>

          <div className="esmi-footer__parent-brand">
            <img src="/images/services/core-surgery/esmi-excelcare-sports-medicine-logo.png" alt="Excelcare Hospital and ESMI logo" />
            <strong>Excelcare Hospital</strong>
            <span className="esmi-footer__nabh-mark">NABH Accredited</span>
          </div>

          <p className="esmi-footer__brand-name">
            Excelcare Sports Medicine Institute
          </p>

          <p className="esmi-footer__summary">
            The sports medicine unit of Excelcare Hospital, Banashankari,
            Bengaluru.
          </p>

          <a className="esmi-footer__appointment" href="/contact">
            Book a consultation
          </a>
        </div>

        <nav className="esmi-footer__column" aria-label="Footer navigation">
          <h2>Explore</h2>
          <ul>
            {exploreLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="esmi-footer__column" aria-label="Centres of excellence">
          <h2>Our Centres</h2>
          <ul>
            {centreLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="esmi-footer__column esmi-footer__visit">
          <h2>Visit ESMI</h2>
          <address>
            Excelcare Hospital, #3/2, 27th Cross, Monotype Road,
            <br />
            Banashankari II Stage,
            <br />
            Bengaluru 560070, Karnataka
          </address>

          <div className="esmi-footer__timing">
            <p>
              <span>Monday–Saturday</span>
              <strong>9:00 AM–5:00 PM</strong>
            </p>
            <p>
              <span>Sunday</span>
              <strong>Closed</strong>
            </p>
          </div>

          <a className="esmi-footer__directions" href={LOCATION_DIRECTIONS_URL} target="_blank" rel="noreferrer">
            Get Directions
          </a>
        </div>
      </div>

      <div className="esmi-footer__bottom">
        <p>
          © {currentYear} Excelcare Hospital. ESMI is the sports medicine unit
          of Excelcare Hospital.
        </p>

        <div className="esmi-footer__legal">
          <a href="/privacy-policy">Privacy Policy</a>
          <a href="/terms">Terms of Use</a>
        </div>
      </div>
    </footer>
  );
}

export default ESMIFooter;
