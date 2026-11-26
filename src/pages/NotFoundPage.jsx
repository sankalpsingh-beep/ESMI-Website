import { Link } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import ESMIFooter from "../components/sections/ESMIFooter";
import "../styles/legal.css";

export default function NotFoundPage() {
  return (
    <div>
      <Navbar />
      <main className="legal-page">
        <article className="legal-page__article">
          <p className="legal-page__eyebrow">404 - Page not found</p>
          <h1>This page could not be found.</h1>
          <p>It may have moved or the address may be incorrect.</p>
          <div className="legal-page__actions">
            <Link to="/">Return home</Link>
            <Link to="/contact">Contact ESMI</Link>
          </div>
        </article>
      </main>
      <ESMIFooter />
    </div>
  );
}
