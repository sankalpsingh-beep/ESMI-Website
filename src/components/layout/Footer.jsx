import "../../styles/esmi-footer.css";
import { LOCATION_DIRECTIONS_URL } from "../../data/navigation";

const exploreLinks = [
  { label: "Home", href: "#home" },
  { label: "About ESMI", href: "#about" },
  { label: "Centre of Excellence", href: "#centres" },
  { label: "Our Doctors", href: "#doctors" },
  { label: "Patient Stories", href: "#reviews" },
  { label: "FAQs", href: "#faq" },
];

const centreLinks = [
  { label: "Core Sports Medicine Surgery", href: "#core-sports-surgery" },
  { label: "Orthobiologics", href: "#orthobiologics" },
  { label: "Non-Surgical Sports Medicine", href: "#non-surgical-sports-medicine" },
  { label: "Rehabilitation & Performance", href: "#rehabilitation" },
  { label: "Diagnostics & Imaging", href: "#diagnostics" },
];

function ESMIFooter({
  logoSrc = "/images/services/core-surgery/ESMI%20ExcelCare%20Sports%20Medicine%20Logo.png",
}) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="esmi-footer" id="contact">
      <div className="esmi-footer__inner">
        <div className="esmi-footer__brand">
          <a className="esmi-footer__identity" href="#home" aria-label="ESMI home">
            {logoSrc ? (
              <img src={logoSrc} alt="ESMI – Excelcare Sports Medicine Institute" />
            ) : (
              <span className="esmi-footer__wordmark">ESMI</span>
            )}
          </a>

          <p className="esmi-footer__brand-name">
            Excelcare Sports Medicine Institute
          </p>

          <p className="esmi-footer__summary">
            Specialist sports medicine, arthroscopy, orthobiologics,
            rehabilitation and performance care under one roof.
          </p>

          <a className="esmi-footer__appointment" href="/contact">
            Request Appointment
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
            Excelcare Hospital, 3/2, 27th Cross,
            <br />
            Banashankari 2nd Stage,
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
        <p>© {currentYear} ESMI – Excelcare Sports Medicine Institute.</p>

        <div className="esmi-footer__legal">
          <a href="/privacy-policy">Privacy Policy</a>
          <a href="/terms">Terms of Use</a>
        </div>
      </div>
    </footer>
  );
}

export default ESMIFooter;
