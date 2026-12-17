import { useState } from "react";
import { Clock, Mail, MapPin, MessageSquareText, Send } from "lucide-react";
import { doctors } from "../../data/doctors";
import { LOCATION_MAP_URL } from "../../data/navigation";
import { supabase } from "../../lib/supabaseClient";
import AIGeneratedNote from "../ui/AIGeneratedNote";
import "../../styles/contact.css";

const appointmentTimes = [
  "09:00 AM - 11:00 AM",
  "11:00 AM - 01:00 PM",
  "01:00 PM - 03:00 PM",
  "03:00 PM - 05:00 PM",
  "Earliest available",
];

const departments = [
  "Sports injury",
  "Hip",
  "Knee",
  "Shoulder",
  "Hand & Wrist",
  "Foot & Ankle",
  "Physiotherapy",
  "Rehabilitation",
];

const sources = [
  "Referral",
  "Instagram",
  "Facebook",
  "YouTube",
  "LinkedIn",
  "Google Search",
  "Website Direct",
  "Walk-in",
  "Other",
];

const initialFormState = {
  name: "",
  email: "",
  phone: "",
  department: "",
  doctor: "",
  preferredDate: "",
  preferredTime: "",
  source: "",
  message: "",
  consent: false,
  website: "",
};

function ContactSection() {
  const [formData, setFormData] = useState(initialFormState);
  const [submissionStatus, setSubmissionStatus] = useState("idle");
  const [notificationFailed, setNotificationFailed] = useState(false);

  function handleChange(event) {
    const { name, value, checked, type } = event.target;
    const nextValue = type === "checkbox" ? checked : value;

    setFormData((currentForm) => ({
      ...currentForm,
      [name]: nextValue,
    }));

    if (submissionStatus !== "idle") {
      setSubmissionStatus("idle");
    }
    setNotificationFailed(false);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setSubmissionStatus("sending");

    try {
      if (formData.website.trim()) {
        setSubmissionStatus("success");
        setNotificationFailed(false);
        setFormData(initialFormState);
        return;
      }

      const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();
      const [leadResult, notificationResult] = await Promise.allSettled([
        supabase.functions
          .invoke("submit-appointment", { body: formData })
          .then(({ data, error }) => {
            if (error) throw error;
            return data;
          }),
        (async () => {
          if (!accessKey) throw new Error("Web3Forms access key is not configured.");

          const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              access_key: accessKey,
              subject: `New ESMI enquiry from ${formData.name}`,
              from_name: formData.name,
              ...formData,
            }),
          });
          const result = await response.json();
          if (!response.ok || !result.success) {
            throw new Error(result.message || "Web3Forms submission failed.");
          }
        })(),
      ]);

      if (leadResult.status === "fulfilled" && leadResult.value?.ignored) {
        setSubmissionStatus("success");
        setNotificationFailed(false);
        setFormData(initialFormState);
        return;
      }

      const leadSaved =
        leadResult.status === "fulfilled" && leadResult.value?.success;
      const notificationSent = notificationResult.status === "fulfilled";

      if (!leadSaved && !notificationSent) {
        throw new Error("Both appointment submission services failed.");
      }

      setSubmissionStatus("success");
      setNotificationFailed(!notificationSent);
      setFormData(initialFormState);
    } catch {
      setSubmissionStatus("error");
    }
  }

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <div className="contact-grid">
          <div className="contact-copy">
            <span className="contact-eyebrow">Get in touch</span>
            <h2>
              Book a <em>consultation</em>
            </h2>
            <p>
              Share a few details and our patient coordinator will call you
              within one working day to confirm a time.
            </p>

            <div className="contact-details">
              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <MapPin size={18} />
                </div>
                <div className="contact-detail-content">
                  <strong>Visit us</strong>
                  <span>
                    Excelcare Hospital, #3/2, 27th Cross, Monotype Road,
                    Banashankari II Stage, Bengaluru 560070, Karnataka
                  </span>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <Mail size={18} />
                </div>
                <div className="contact-detail-content">
                  <strong>Email</strong>
                  <a href="mailto:esmi.excelcare@gmail.com">esmi.excelcare@gmail.com</a>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <MessageSquareText size={18} />
                </div>
                <div className="contact-detail-content">
                  <strong>Call or WhatsApp</strong>
                  <span>
                    <a href="tel:+916362496493">+91 63624 96493</a>
                    {" / "}
                    <a href="https://wa.me/916362496493" target="_blank" rel="noreferrer">
                      WhatsApp
                    </a>
                  </span>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <Clock size={18} />
                </div>
                <div className="contact-detail-content">
                  <strong>Opening hours</strong>
                  <span>Monday–Saturday 9:00 AM–5:00 PM; Sunday closed.</span>
                  <a href={LOCATION_MAP_URL} target="_blank" rel="noreferrer">
                    View on Google Maps
                  </a>
                </div>
              </div>
            </div>

            <img
              className="contact-illustration"
              src="/images/services/core-surgery/physiotherapy-treatment-sports-recovery.png"
              alt="Illustrative physiotherapy session"
            />
            <AIGeneratedNote className="ai-image-disclosure--caption" />
          </div>

          <div className="contact-form-panel">
            <form className="contact-form" onSubmit={handleSubmit}>
              <label className="contact-honeypot" aria-hidden="true">
                Website
                <input
                  name="website"
                  type="text"
                  value={formData.website}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </label>

              <div className="contact-field">
                <label htmlFor="name" className="contact-label">
                  Your name <span className="contact-required">Required</span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className="contact-input"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="email" className="contact-label">
                  Email (Optional)
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="contact-input"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                />
              </div>

              <div className="contact-field">
                <label htmlFor="phone" className="contact-label">
                  Mobile number <span className="contact-required">Required</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  className="contact-input"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter mobile number"
                  autoComplete="tel"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="department" className="contact-label">
                  What do you need help with? <span className="contact-optional">Optional</span>
                </label>
                <select
                  id="department"
                  name="department"
                  className="contact-input"
                  value={formData.department}
                  onChange={handleChange}
                >
                  <option value="">Choose an area (optional)</option>
                  {departments.map((department) => (
                    <option value={department} key={department}>{department}</option>
                  ))}
                </select>
              </div>

              <div className="contact-field">
                <label htmlFor="doctor" className="contact-label">
                  Preferred doctor <span className="contact-optional">Optional</span>
                </label>
                <select
                  id="doctor"
                  name="doctor"
                  className="contact-input"
                  value={formData.doctor}
                  onChange={handleChange}
                >
                  <option value="">No preference</option>
                  {doctors.map((doctor) => (
                    <option value={doctor.name} key={doctor.id}>{doctor.name}</option>
                  ))}
                </select>
              </div>

              <div className="contact-field">
                <label htmlFor="preferredDate" className="contact-label">
                  Preferred date <span className="contact-optional">Optional</span>
                </label>
                <input
                  id="preferredDate"
                  name="preferredDate"
                  type="date"
                  className="contact-input"
                  value={formData.preferredDate}
                  onChange={handleChange}
                />
              </div>

              <div className="contact-field">
                <label htmlFor="preferredTime" className="contact-label">
                  Preferred time <span className="contact-optional">Optional</span>
                </label>
                <select
                  id="preferredTime"
                  name="preferredTime"
                  className="contact-input"
                  value={formData.preferredTime}
                  onChange={handleChange}
                >
                  <option value="">Select preferred time</option>
                  {appointmentTimes.map((time) => <option value={time} key={time}>{time}</option>)}
                </select>
              </div>

              <div className="contact-field">
                <label htmlFor="source" className="contact-label">
                  How did you hear about us? <span className="contact-optional">Optional</span>
                </label>
                <select
                  id="source"
                  name="source"
                  className="contact-input"
                  value={formData.source}
                  onChange={handleChange}
                >
                  <option value="">Select source</option>
                  {sources.map((source) => <option value={source} key={source}>{source}</option>)}
                </select>
              </div>

              <div className="contact-field">
                <label htmlFor="message" className="contact-label">
                  What can we help with?
                </label>
                <textarea
                  id="message"
                  name="message"
                  className="contact-textarea"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="A short description of your concern"
                />
              </div>

              <label className="contact-consent" htmlFor="consent">
                <input
                  id="consent"
                  name="consent"
                  type="checkbox"
                  checked={formData.consent}
                  onChange={handleChange}
                  required
                />
                <span>
                  I agree to be contacted by ESMI and to the{" "}
                  <a href="/privacy-policy" target="_blank" rel="noreferrer">
                    Privacy Policy
                  </a>
                  .
                </span>
              </label>

              <button
                type="submit"
                className="contact-submit"
                disabled={submissionStatus === "sending"}
              >
                <Send size={18} />
                {submissionStatus === "sending" ? "Sending..." : "Request a call back"}
              </button>

              {submissionStatus !== "idle" && submissionStatus !== "sending" && (
                <p
                  className={`contact-feedback contact-feedback--${submissionStatus}`}
                  role={submissionStatus === "error" ? "alert" : "status"}
                >
                  {submissionStatus === "success"
                    ? notificationFailed
                      ? "Your request has been saved, but we couldn't notify the team automatically. Please call or WhatsApp us to follow up."
                      : "Thank you. Your request has been sent. Our team will contact you by phone or WhatsApp."
                    : "We couldn't send your message. Please try again or contact us by email."}
                </p>
              )}
            </form>
            <p className="contact-emergency-note">
              For emergencies, call Excelcare Hospital directly.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
