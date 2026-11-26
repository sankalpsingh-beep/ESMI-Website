import { Link } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import ESMIFooter from "../components/sections/ESMIFooter";
import "../styles/legal.css";

export default function LegalPage({ type }) {
  const isPrivacy = type === "privacy";

  return (
    <div>
      <Navbar />
      <main className="legal-page">
        <article className="legal-page__article">
          <p className="legal-page__eyebrow">ESMI legal information</p>
          <h1>{isPrivacy ? "Privacy Policy" : "Terms of Use"}</h1>
          {isPrivacy ? (
            <>
              <p>ESMI uses information submitted through this website only to respond to enquiries, arrange consultations and coordinate patient care.</p>
              <h2>Information we collect</h2>
              <p>We may collect your name, phone number, email address, preferred doctor or department, appointment preferences and the details you choose to share about your concern.</p>
              <h2>How we use information</h2>
              <p>Information is used to contact you, confirm appointments, respond to questions and improve our patient communication. We do not sell personal information.</p>
              <h2>Sharing and security</h2>
              <p>Information may be accessed by authorised ESMI or Excelcare staff for care and administration. Reasonable safeguards are used, but no internet transmission is completely secure.</p>
              <h2>Contact</h2>
              <p>For privacy questions, contact ESMI at <a href="mailto:esmi.excelcare@gmail.com">esmi.excelcare@gmail.com</a>.</p>
            </>
          ) : (
            <>
              <p>This website provides general information about ESMI services and does not replace a medical consultation or diagnosis.</p>
              <h2>Appointments and medical care</h2>
              <p>Submitting an enquiry does not confirm an appointment. A clinical decision and suitability for treatment can only be determined by a qualified clinician after assessment.</p>
              <h2>Website use</h2>
              <p>Information may change without notice. Users must not misuse, disrupt or attempt to gain unauthorised access to the website or its services.</p>
              <h2>External links</h2>
              <p>External websites are governed by their own terms and privacy practices. ESMI is not responsible for their content or availability.</p>
            </>
          )}
          <Link className="legal-page__back" to="/">Return to homepage</Link>
        </article>
      </main>
      <ESMIFooter />
    </div>
  );
}
