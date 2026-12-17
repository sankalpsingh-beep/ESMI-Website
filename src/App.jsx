import { useEffect, useLayoutEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";

import HomePage from "./pages/HomePage";
import ContactPage from "./pages/ContactPage";
import AboutPage from "./pages/AboutPage";
import TeamPage from "./pages/TeamPage";
import DoctorProfilePage from "./pages/DoctorProfilePage";
import CoreSportsMedicineSurgery from "./pages/Center of excellance dropdowns/CoreSportsMedicineSurgery";
import NonSurgical from "./pages/Center of excellance dropdowns/Non surgical";
import Orthobiologics from "./pages/Center of excellance dropdowns/Orthobiologics";
import Rehabilitation from "./pages/Center of excellance dropdowns/Rehabilitation";
import ShoulderArthroscopyLatarjet from "./pages/core sports surgery/Shoulderarthroscopylatarjet";
import ShoulderArthroscopyBankartRepair from "./pages/core sports surgery/ShoulderArthroscopyBankartRepair";
import PatellarQuadricepsTendonRepair from "./pages/core sports surgery/PatellarQuadricepsTendonRepair";
import PatellofemoralStabilisationMPFL from "./pages/core sports surgery/PatellofemoralStabilisationMPFL";
import CartilageRestoration from "./pages/core sports surgery/CartilageRestoration";
import MeniscusTransplantAllograft from "./pages/core sports surgery/MeniscusTransplantAllograft";
import MultiLigamentKneeReconstruction from "./pages/core sports surgery/MultiLigamentKneeReconstruction";
import ACJointReconstruction from "./pages/core sports surgery/ACJointReconstruction";
import SLAPRepairBicepsTenodesis from "./pages/core sports surgery/SLAPRepairBicepsTenodesis";
import RotatorCuffRepair from "./pages/core sports surgery/RotatorCuffRepair";
import OsteotomyAroundKnee from "./pages/core sports surgery/OsteotomyAroundKnee";
import MeniscusSurgery from "./pages/core sports surgery/MeniscusSurgery";
import AnkleArthroscopy from "./pages/core sports surgery/AnkleArthroscopy";
import ElbowArthroscopy from "./pages/core sports surgery/ElbowArthroscopy";
import HipArthroscopy from "./pages/core sports surgery/HipArthroscopy";
import ACLReconstruction from "./pages/core sports surgery/ACLReconstruction";
import NotFoundPage from "./pages/NotFoundPage";
import LegalPage from "./pages/LegalPage";
import AnnouncementsPage from "./pages/AnnouncementsPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import AdminLeadsPage from "./pages/AdminLeadsPage";
import ProtectedAdminRoute from "./components/admin/ProtectedAdminRoute";
import { doctors } from "./data/doctors";

import "./styles/global.css";
import "./App.css";

// Page components already render their Navbar and Footer.
// Keeping them there prevents duplicate headers and footers.
function RouteScrollManager() {
  const { pathname, hash, key } = useLocation();

  useLayoutEffect(() => {
    let observer;
    let timeout;
    const frame = window.requestAnimationFrame(() => {
      if (!hash) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        return;
      }
      let id;
      try { id = decodeURIComponent(hash.slice(1)); }
      catch { id = hash.slice(1); }
      const scrollToTarget = () => {
        const target = document.getElementById(id);
        if (!target) return false;
        const headerHeight = document.querySelector(".esmi-header")?.getBoundingClientRect().height || 0;
        window.scrollTo({
          top: Math.max(0, window.scrollY + target.getBoundingClientRect().top - headerHeight - 16),
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        });
        return true;
      };
      if (scrollToTarget()) return;
      // Allow homepage sections mounted after the route change to appear.
      observer = new MutationObserver(() => {
        if (scrollToTarget()) { observer.disconnect(); window.clearTimeout(timeout); }
      });
      observer.observe(document.body, { childList: true, subtree: true });
      timeout = window.setTimeout(() => observer.disconnect(), 3000);
    });
    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
      window.clearTimeout(timeout);
    };
  }, [pathname, hash, key]);
  return null;
}

function SectionTextMotion() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const sections = document.querySelectorAll("main section");
    if (!sections.length || !("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const textNodes = entry.target.querySelectorAll(
          "h1, h2, h3, p, li, label, legend, blockquote"
        );
        textNodes.forEach((node, index) => {
          node.style.setProperty("--section-text-delay", `${Math.min(index, 7) * 45}ms`);
          node.classList.add("section-text-visible");
        });
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}

const pageMetadata = {
  "/": {
    title: "Sports Medicine & Arthroscopy in Bangalore | ESMI, Excelcare Hospital",
    description: "ESMI is the sports medicine unit of Excelcare Hospital, Banashankari. Arthroscopic surgery, regenerative therapies and sports physiotherapy. Call +91 63624 96493.",
  },
  "/core-sports-medicine-surgery": {
    title: "Arthroscopic & Sports Injury Surgery in Bangalore | ESMI",
    description: "Keyhole surgery for ACL, meniscus, shoulder dislocation, rotator cuff, hip and ankle injuries at Excelcare Hospital, Banashankari, Bengaluru.",
  },
  "/non-surgical-sports-medicine": {
    title: "Non-Surgical Sports Injury Care in Bangalore | ESMI",
    description: "Sports injury assessment and non-surgical treatment at Excelcare Hospital, Banashankari, Bengaluru.",
  },
  "/orthobiologics": {
    title: "PRP & Regenerative Therapies in Bangalore | ESMI",
    description: "PRP, BMAC, hyaluronic acid and prolotherapy for tendon, ligament and cartilage problems at ESMI, Excelcare Hospital, Banashankari.",
  },
  "/rehabilitation": {
    title: "Sports Physiotherapy & Rehabilitation in Banashankari | ESMI",
    description: "Supervised sports physiotherapy, post-surgery rehabilitation and return-to-sport testing at ESMI, Excelcare Hospital, Bengaluru.",
  },
  "/contact": {
    title: "Book a Consultation | ESMI, Excelcare Hospital, Banashankari",
    description: "Book a sports injury consultation at ESMI. Call or WhatsApp +91 63624 96493. Monday to Saturday.",
  },
  "/team": {
    title: "Sports Medicine Team | ESMI Bengaluru",
    description: "Meet the surgeons and sports physiotherapists providing integrated care at Excelcare Sports Medicine Institute.",
  },
  "/announcements": {
    title: "Announcements & Collaborations | Excelcare Hospital",
    description: "Read the latest announcements, community initiatives and healthcare collaborations from Excelcare Hospital.",
  },
};

function PageMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    let metadata = pageMetadata[pathname];
    if (!metadata && pathname.startsWith("/team/")) {
      const doctor = doctors.find((item) => item.href === pathname);
      const slugName = doctor?.name || pathname.split("/").pop()
        .replace(/-/g, " ")
        .replace(/\b\w/g, (character) => character.toUpperCase());
      const title = doctor?.profile?.title || doctor?.role || "Sports Medicine Specialist";
      const specialties = doctor?.profile?.areasOfFocus?.slice(0, 2) || doctor?.profile?.specialties || [doctor?.role].filter(Boolean);
      const training = doctor?.profile?.qualifications || doctor?.profile?.credentials || [];
      const specialtyLine = specialties.length
        ? `specializes in ${specialties.join(" and ")}`
        : `is a ${title}`;
      const trainingLine = training.length
        ? `, with training including ${training.slice(0, 3).join(", ")}`
        : "";
      metadata = {
        title: `${slugName}, ${title} in Bangalore | ESMI`,
        description: `${slugName} ${specialtyLine}${trainingLine}. Consults at Excelcare Hospital, Banashankari.`,
      };
    }
    metadata = metadata || {
      title: "ESMI | Excelcare Sports Medicine Institute",
      description: "Sports medicine, arthroscopy, regenerative therapies and rehabilitation in Banashankari, Bengaluru.",
    };

    document.title = metadata.title;

    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.setAttribute("name", "description");
      document.head.appendChild(description);
    }
    description.setAttribute("content", metadata.description);

    const openGraph = [
      ["og:title", metadata.title],
      ["og:description", metadata.description],
      ["og:url", `https://excelcare.in${pathname}`],
    ];
    openGraph.forEach(([property, content]) => {
      let tag = document.querySelector(`meta[property="${property}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("property", property);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    });

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", `https://excelcare.in${pathname}`);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <RouteScrollManager />
      <SectionTextMotion />
      <PageMetadata />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/announcements" element={<AnnouncementsPage />} />
        <Route path="/team/:doctorSlug" element={<DoctorProfilePage />} />
        <Route path="/core-sports-medicine-surgery" element={<CoreSportsMedicineSurgery />} />
        <Route path="/non-surgical-sports-medicine" element={<NonSurgical />} />
        <Route path="/orthobiologics" element={<Orthobiologics />} />
        <Route path="/rehabilitation" element={<Rehabilitation />} />
        <Route path="/appointment" element={<Navigate to="/#appointment" replace />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="/bangalore" element={<Navigate to="/" replace />} />
        <Route path="/banglore" element={<Navigate to="/" replace />} />
        <Route path="/bangaluru" element={<Navigate to="/" replace />} />
        <Route
          path="/shoulder-arthroscopy-latarjet-bone-block"
          element={<ShoulderArthroscopyLatarjet />}
        />
        <Route
          path="/shoulder-arthroscopy-bankart-repair"
          element={<ShoulderArthroscopyBankartRepair />}
        />
        <Route
          path="/patellar-quadriceps-tendon-repair"
          element={<PatellarQuadricepsTendonRepair />}
        />
        <Route
          path="/patellofemoral-stabilisation-mpfl-reconstruction"
          element={<PatellofemoralStabilisationMPFL />}
        />
        <Route
          path="/cartilage-restoration"
          element={<CartilageRestoration />}
        />
        <Route
          path="/meniscus-transplant-allograft"
          element={<MeniscusTransplantAllograft />}
        />
        <Route
          path="/multi-ligament-knee-reconstruction"
          element={<MultiLigamentKneeReconstruction />}
        />
        <Route
          path="/ac-joint-reconstruction"
          element={<ACJointReconstruction />}
        />
        <Route
          path="/slap-repair-biceps-tenodesis"
          element={<SLAPRepairBicepsTenodesis />}
        />
        <Route
          path="/rotator-cuff-repair-arthroscopic"
          element={<RotatorCuffRepair />}
        />
        <Route
          path="/osteotomy-around-the-knee-hto-dfo"
          element={<OsteotomyAroundKnee />}
        />
        <Route
          path="/meniscus-surgery-repair-partial-meniscectomy"
          element={<MeniscusSurgery />}
        />
        <Route
          path="/ankle-arthroscopy"
          element={<AnkleArthroscopy />}
        />
        <Route
          path="/elbow-arthroscopy"
          element={<ElbowArthroscopy />}
        />
        <Route
          path="/hip-arthroscopy"
          element={<HipArthroscopy />}
        />
        <Route
          path="/acl-reconstruction-arthroscopic"
          element={<ACLReconstruction />}
        />
        <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
        <Route path="/terms" element={<LegalPage type="terms" />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route
          path="/admin/leads"
          element={
            <ProtectedAdminRoute>
              <AdminLeadsPage />
            </ProtectedAdminRoute>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
