import { useLayoutEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import CoreSportsMedicineSurgery from "./pages/Center of excellance dropdowns/CoreSportsMedicineSurgery";
import NonSurgical from "./pages/Center of excellance dropdowns/Non surgical";
import Orthobiologics from "./pages/Center of excellance dropdowns/Orthobiologics";
import Rehabilitation from "./pages/Center of excellance dropdowns/Rehabilitation";
import ShoulderArthroscopyLatarjet from "./pages/core sports surgery/Shoulderarthroscopylatarjet";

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

function App() {
  return (
    <BrowserRouter>
      <RouteScrollManager />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/core-sports-medicine-surgery" element={<CoreSportsMedicineSurgery />} />
        <Route path="/non-surgical-sports-medicine" element={<NonSurgical />} />
        <Route path="/orthobiologics" element={<Orthobiologics />} />
        <Route path="/rehabilitation" element={<Rehabilitation />} />
        <Route path="/appointment" element={<Navigate to="/#appointment" replace />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route
          path="/shoulder-arthroscopy-latarjet-bone-block"
          element={<ShoulderArthroscopyLatarjet />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;