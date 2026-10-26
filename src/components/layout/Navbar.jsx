import { useEffect, useRef, useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  ChevronDown,
  MapPin,
  Mail,
  Menu,
  Phone,
  X,
} from "lucide-react";

import { navigationItems } from "../../data/navigation";
import "../../styles/navbar.css";

const centreOfExcellencePages = {
  "Core Sports Medicine Surgery": {
    description: "Advanced Arthroscopic Care",
    path: "/core-sports-medicine-surgery",
  },
  "Non-Surgical Sports Medicine": {
    description: "Advanced Sports Injury Care",
    path: "/non-surgical-sports-medicine",
  },
  "Orthobiologics & Regenerative Therapies": {
    description: "Biologic Healing Solutions",
    path: "/orthobiologics",
  },
  "Rehabilitation & Performance": {
    description: "Return-to-Sport Rehabilitation",
    path: "/rehabilitation",
  },
};

const hospitalMapUrl = "https://www.google.com/maps/search/?api=1&query=Excelcare%20Hospital%2C%203%2F2%2C%2027th%20Cross%2C%20Banashankari%202nd%20Stage%2C%20Bengaluru%20560070%2C%20Karnataka";

const centreOfExcellenceItems = Object.entries(
  centreOfExcellencePages
).map(([title, details]) => ({
  title,
  ...details,
}));

// Individual core-surgery procedure pages that have been built out.
// Any procedure not listed here still falls back to the general
// /core-sports-medicine-surgery overview page.
const coreSportsSurgeryPages = {
  "Shoulder Arthroscopy — Latarjet / Bone Block":
    "/shoulder-arthroscopy-latarjet-bone-block",
  "AC Joint Reconstruction": "/ac-joint-reconstruction",
  "SLAP Repair & Biceps Tenodesis": "/slap-repair-biceps-tenodesis",
  "Rotator Cuff Repair — Arthroscopic": "/rotator-cuff-repair-arthroscopic",
  "Osteotomy Around the Knee (HTO / DFO)": "/osteotomy-around-the-knee-hto-dfo",
  "Meniscus Surgery — Repair and Partial Meniscectomy": "/meniscus-surgery-repair-partial-meniscectomy",
  "Ankle Arthroscopy": "/ankle-arthroscopy",
  "Elbow Arthroscopy": "/elbow-arthroscopy",
  "Hip Arthroscopy": "/hip-arthroscopy",
  "ACL Reconstruction — Arthroscopic": "/acl-reconstruction-arthroscopic",
  "Shoulder Arthroscopy — Bankart Repair": "/shoulder-arthroscopy-bankart-repair",
  "Patellar & Quadriceps Tendon Repair": "/patellar-quadriceps-tendon-repair",
  "Patellofemoral Stabilisation — MPFL Reconstruction": "/patellofemoral-stabilisation-mpfl-reconstruction",
  "Cartilage Restoration": "/cartilage-restoration",
  "Meniscus Transplant (Allograft)": "/meniscus-transplant-allograft",
  "Multi-ligament Knee Reconstruction": "/multi-ligament-knee-reconstruction",
};

function isCentreOfExcellence(item) {
  const normalizedLabel = String(item.label || "")
    .toLowerCase()
    .replace(/centers|centres|center/g, "centre")
    .replace("excellance", "excellence");

  return normalizedLabel.includes("centre of excellence");
}

// Register /about with <Route path="/about" element={<AboutPage />} />
// in the application's existing router (AboutPage: src/pages/AboutPage.jsx).
function isAboutPageItem(item) {
  const label = String(item.label || "").trim().toLowerCase();
  const target = String(item.target || "").trim().toLowerCase();
  return /^about(?:\s|$)/.test(label) || target === "about";
}

function isCoreSportsSurgery(item) {
  return /core.*sports.*surger/i.test(String(item.label || "")) ||
    item.dropdown === "surgeries";
}

const coreSportsSurgeryItems = [
  "Shoulder Arthroscopy — Latarjet / Bone Block",
  "AC Joint Reconstruction",
  "SLAP Repair & Biceps Tenodesis",
  "Rotator Cuff Repair — Arthroscopic",
  "Osteotomy Around the Knee (HTO / DFO)",
  "Meniscus Surgery — Repair and Partial Meniscectomy",
  "Ankle Arthroscopy",
  "Elbow Arthroscopy",
  "Hip Arthroscopy",
  "ACL Reconstruction — Arthroscopic",
  "Shoulder Arthroscopy — Bankart Repair",
  "Patellar & Quadriceps Tendon Repair",
  "Patellofemoral Stabilisation — MPFL Reconstruction",
  "Cartilage Restoration",
];

const visibleNavigationItems = navigationItems.filter(({ label }) =>
  !["testimonial", "location"].includes(String(label || "").trim().toLowerCase())
);

function getDropdownItems(item) {
  if (isCentreOfExcellence(item)) return centreOfExcellenceItems;
  const suppliedItems = Array.isArray(item.items)
    ? item.items
    : Array.isArray(item.children)
      ? item.children
      : [];
  if (isCoreSportsSurgery(item)) {
    return suppliedItems.length ? suppliedItems : coreSportsSurgeryItems;
  }
  return suppliedItems;
}

function getItemDestination(item) {
  if (isAboutPageItem(item)) return "/about";
  if (item.path || item.to || item.href) return item.path || item.to || item.href;
  if (isCoreSportsSurgery(item)) return "/core-sports-medicine-surgery";
  const page = centreOfExcellencePages[item.label || item.title];
  if (page) return page.path;

  const target = String(item.sectionId || item.target || "home").replace(/^#/, "");
  if (target === "team") return "/#team";
  if (target === "about") return "/#about";
  return target === "home" ? "/" : `/#${target}`;
}

function getDropdownDestination(parent, child) {
  if (typeof child === "object" && child) {
    if (child.path || child.to || child.href) return child.path || child.to || child.href;
    if (child.target && !isCoreSportsSurgery(parent)) {
      const target = String(child.target).replace(/^#/, "");
      if (target === "team" || target === "about") return `/#${target}`;
      return getItemDestination(child);
    }
  }
  const title = typeof child === "string" ? child : child.title || child.label;
  if (centreOfExcellencePages[title]) return centreOfExcellencePages[title].path;
  if (isCoreSportsSurgery(parent)) {
    // Individual procedure pages are added to coreSportsSurgeryPages as
    // they're built; everything else still opens the general surgery page.
    return coreSportsSurgeryPages[title] || "/core-sports-medicine-surgery";
  }
  return getItemDestination(parent);
}

function Navbar() {
  const [desktopDropdown, setDesktopDropdown] = useState(null);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const headerRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  function closeNavigation() {
    setDesktopDropdown(null);
    setMobileDropdown(null);
    setMobileMenuOpen(false);
  }

  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target)
      ) {
        setDesktopDropdown(null);
        setMobileDropdown(null);
        setMobileMenuOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setDesktopDropdown(null);
        setMobileDropdown(null);
        setMobileMenuOpen(false);
      }
    }

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    setDesktopDropdown(null);
    setMobileDropdown(null);
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  function scrollToSection(sectionId) {
    const target = String(sectionId || "home").replace(/^#/, "");
    navigate(target === "home" ? "/" : `/#${target}`);
    closeNavigation();
  }

  function toggleDesktopDropdown(dropdownName) {
    setDesktopDropdown((currentDropdown) =>
      currentDropdown === dropdownName ? null : dropdownName
    );
  }

  function toggleMobileDropdown(dropdownName) {
    setMobileDropdown((currentDropdown) =>
      currentDropdown === dropdownName ? null : dropdownName
    );
  }

  return (
    <>
      <header className="esmi-header" ref={headerRef}>
        <div className="esmi-container">
          <div className="esmi-navbar">
            {/* Logo */}
            <button
              type="button"
              className="esmi-logo-button"
              onClick={() => scrollToSection("home")}
              aria-label="Go to ESMI homepage"
            >
              <img
                src="/images/services/core-surgery/ESMI%20ExcelCare%20Sports%20Medicine%20Logo.png"
                alt="ESMI – Excelcare Sports Medicine Institute"
                className="esmi-logo"
              />
            </button>

            {/* Desktop navigation */}
            <nav
              className="esmi-desktop-navigation"
              aria-label="Main navigation"
            >
              <ul className="esmi-desktop-menu">
                {visibleNavigationItems.map((item) => {
                  const isCentreDropdown =
                    isCentreOfExcellence(item);
                  const dropdownItems = getDropdownItems(item);
                  const hasDropdown = Boolean(
                    isCentreDropdown ||
                    item.dropdown ||
                    item.children?.length ||
                    dropdownItems.length > 0
                  );
                  const dropdownName = isCentreDropdown
                    ? "centre-of-excellence"
                    : isCoreSportsSurgery(item) ? "surgeries" : item.dropdown ||
                      item.label
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/(^-|-$)/g, "");

                  const isOpen = desktopDropdown === dropdownName;

                  return (
                    <li
                      key={item.label}
                      className={`esmi-navigation-item${
                        dropdownName === "about-us"
                          ? " esmi-navigation-item-about"
                          : ""
                      }`}
                    >
                      {hasDropdown ? (
                        <>
                          <button
                            type="button"
                            className={`esmi-navigation-link ${
                              isOpen
                                ? "esmi-navigation-link-open"
                                : ""
                            }`}
                            onClick={() =>
                              toggleDesktopDropdown(dropdownName)
                            }
                            aria-expanded={isOpen}
                            aria-haspopup="true"
                            aria-controls={`esmi-dropdown-${dropdownName}`}
                          >
                            <span>{item.label}</span>
                            <ChevronDown
                              size={13}
                              strokeWidth={2}
                              className={`esmi-chevron ${
                                isOpen ? "esmi-chevron-open" : ""
                              }`}
                            />
                          </button>

                          {isOpen && (
                            <div
                              className={`esmi-dropdown-panel esmi-dropdown-${dropdownName}${
                                isCentreDropdown
                                  ? " esmi-dropdown-centre-of-excellence"
                                  : ""
                              }`}
                              id={`esmi-dropdown-${dropdownName}`}
                            >
                              <div className="esmi-dropdown-header">
                                <p>Explore</p>
                                <h3>{item.label}</h3>
                              </div>

                              <div className="esmi-dropdown-grid">
                                {dropdownItems.map((dropdownItem) => {
                                  const itemTitle =
                                    dropdownItem.title || dropdownItem.label || dropdownItem;
                                  const centrePage = isCentreDropdown
                                    ? dropdownItem
                                    : centreOfExcellencePages[itemTitle];

                                  if (centrePage) {
                                    return (
                                      <Link
                                        to={centrePage.path}
                                        key={itemTitle}
                                        className="esmi-dropdown-item-centre"
                                        onClick={closeNavigation}
                                      >
                                        <span className="esmi-dropdown-dot" />
                                        <span className="esmi-dropdown-item-copy">
                                          <strong>{itemTitle}</strong>
                                          <small>
                                            {centrePage.description}
                                          </small>
                                        </span>
                                      </Link>
                                    );
                                  }

                                  return (
                                    <Link
                                      key={itemTitle}
                                      to={getDropdownDestination(item, dropdownItem)}
                                      className="esmi-dropdown-item"
                                      onClick={closeNavigation}
                                    >
                                      <span className="esmi-dropdown-dot" />
                                      <span>{itemTitle}</span>
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </>
                      ) : isAboutPageItem(item) ? (
                        <Link
                          to="/about"
                          aria-current={location.pathname === "/about" ? "page" : undefined}
                          className={`esmi-navigation-link${location.pathname === "/about" ? " esmi-navigation-link-active" : ""}`}
                          onClick={closeNavigation}
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <button
                          type="button"
                          className={`esmi-navigation-link ${
                            item.target === "home" && location.pathname === "/" && !location.hash
                              ? "esmi-navigation-link-active"
                              : ""
                          }`}
                          onClick={() => { navigate(getItemDestination(item)); closeNavigation(); }}
                        >
                          {item.label}
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Desktop actions */}
            <div className="esmi-navbar-actions">
              <a
                href={hospitalMapUrl}
                className="esmi-call-button"
                aria-label="View ESMI at Excelcare Hospital on Google Maps"
                title="View location on Google Maps"
                target="_blank"
                rel="noreferrer"
              >
                <MapPin size={17} strokeWidth={1.9} />
              </a>

              <a
                href="tel:6362496493"
                className="esmi-call-button"
                aria-label="Call ESMI"
                title="Call 6362496493"
              >
                <Phone size={17} strokeWidth={1.9} />
              </a>

              <button
                type="button"
                className="esmi-appointment-button"
                onClick={() => navigate("/contact")}
              >
                Request Appointment
              </button>
            </div>

            {/* Mobile controls */}
            <div className="esmi-mobile-controls">
              <a
                href={hospitalMapUrl}
                className="esmi-mobile-call-button"
                aria-label="View ESMI at Excelcare Hospital on Google Maps"
                title="View location on Google Maps"
                target="_blank"
                rel="noreferrer"
              >
                <MapPin size={18} />
              </a>

              <a
                href="tel:6362496493"
                className="esmi-mobile-call-button"
                aria-label="Call ESMI"
              >
                <Phone size={18} />
              </a>

              <button
                type="button"
                className="esmi-menu-button"
                onClick={() =>
                  setMobileMenuOpen((currentState) => !currentState)
                }
                aria-label={
                  mobileMenuOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
                }
                aria-expanded={mobileMenuOpen}
                aria-controls="esmi-mobile-navigation"
              >
                {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile navigation */}
        {mobileMenuOpen && (
          <nav
            className="esmi-mobile-navigation"
            id="esmi-mobile-navigation"
            aria-label="Mobile navigation"
          >
            <div className="esmi-mobile-navigation-inner">
              {visibleNavigationItems.map((item) => {
                const isCentreDropdown =
                  isCentreOfExcellence(item);
                const dropdownItems = getDropdownItems(item);
                const hasDropdown = Boolean(
                  isCentreDropdown ||
                  item.dropdown ||
                  item.children?.length ||
                  dropdownItems.length > 0
                );
                const dropdownName = isCentreDropdown
                  ? "centre-of-excellence"
                  : isCoreSportsSurgery(item) ? "surgeries" : item.dropdown ||
                    item.label
                      .toLowerCase()
                      .replace(/[^a-z0-9]+/g, "-")
                      .replace(/(^-|-$)/g, "");

                const isOpen = mobileDropdown === dropdownName;

                return (
                  <div
                    key={item.label}
                    className="esmi-mobile-navigation-item"
                  >
                    {hasDropdown ? (
                      <>
                        <button
                          type="button"
                          className={`esmi-mobile-navigation-link ${
                            isOpen
                              ? "esmi-mobile-navigation-link-open"
                              : ""
                          }`}
                          onClick={() =>
                            toggleMobileDropdown(dropdownName)
                          }
                          aria-expanded={isOpen}
                          aria-haspopup="true"
                          aria-controls={`esmi-mobile-dropdown-${dropdownName}`}
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            size={17}
                            className={`esmi-chevron ${
                              isOpen ? "esmi-chevron-open" : ""
                            }`}
                          />
                        </button>

                        {isOpen && (
                          <div
                            className="esmi-mobile-dropdown"
                            id={`esmi-mobile-dropdown-${dropdownName}`}
                          >
                            {dropdownItems.map((dropdownItem) => {
                              const itemTitle =
                                dropdownItem.title || dropdownItem.label || dropdownItem;
                              const centrePage = isCentreDropdown
                                ? dropdownItem
                                : centreOfExcellencePages[itemTitle];

                              if (centrePage) {
                                return (
                                  <Link
                                    to={centrePage.path}
                                    key={itemTitle}
                                    className="esmi-mobile-dropdown-item-centre"
                                    onClick={closeNavigation}
                                  >
                                    <span className="esmi-mobile-dropdown-dot" />
                                    <span className="esmi-dropdown-item-copy">
                                      <strong>{itemTitle}</strong>
                                      <small>
                                        {centrePage.description}
                                      </small>
                                    </span>
                                  </Link>
                                );
                              }

                              return (
                                <Link
                                      key={itemTitle}
                                      to={getDropdownDestination(item, dropdownItem)}
                                      className="esmi-mobile-dropdown-item"
                                      onClick={closeNavigation}
                                    >
                                  <span className="esmi-mobile-dropdown-dot" />
                                  <span>{itemTitle}</span>
                                </Link>
                              );
                            })}
                          </div>
                        )}
                      </>
                    ) : isAboutPageItem(item) ? (
                      <Link
                        to="/about"
                        aria-current={location.pathname === "/about" ? "page" : undefined}
                        className="esmi-mobile-navigation-link"
                        onClick={closeNavigation}
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        className="esmi-mobile-navigation-link"
                        onClick={() => { navigate(getItemDestination(item)); closeNavigation(); }}
                      >
                        {item.label}
                      </button>
                    )}
                  </div>
                );
              })}

              <div className="esmi-mobile-contact">
                <a href="tel:6362496493">
                  <Phone size={18} />
                  <span>6362496493</span>
                </a>

                <a href="mailto:esmi.excelcare@gmail.com">
                  <Mail size={18} />
                  <span>esmi.excelcare@gmail.com</span>
                </a>

                <button
                  type="button"
                  onClick={() => navigate("/contact")}
                >
                  Request Appointment
                </button>
              </div>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}

export default Navbar;
