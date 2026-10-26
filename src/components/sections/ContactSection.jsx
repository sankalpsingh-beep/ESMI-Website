import { useState } from "react";
import { Mail, MapPin, MessageSquareText, Send } from "lucide-react";
import { doctors, doctorSpecialties } from "../../data/doctors";
import "../../styles/contact.css";

const appointmentTimes = [
  "10:00 AM - 12:00 PM",
  "12:00 PM - 02:00 PM",
  "02:00 PM - 04:00 PM",
  "04:00 PM - 06:00 PM",
  "Emergency / Earliest Available",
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
};

function ContactSection() {
  const [formData, setFormData] = useState(initialFormState);
  const [submissionStatus, setSubmissionStatus] = useState("idle");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));

    if (submissionStatus !== "idle") {
      setSubmissionStatus("idle");
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setSubmissionStatus("error");
      return;
    }

    setSubmissionStatus("sending");

    try {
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
        throw new Error(result.message || "Submission failed");
      }

      setSubmissionStatus("success");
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
              Speak with our <em>sports medicine team</em>
            </h2>
            <p>
              Whether you want help with a sports injury, a second opinion,
              or a tailored treatment plan, we would be glad to hear from you.
            </p>

            <div className="contact-details">
              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <MapPin size={18} />
                </div>
                <div>
                  <strong>Visit us</strong>
                  <span>Excelcare Hospital, Banashankari, Bengaluru</span>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <Mail size={18} />
                </div>
                <div>
                  <strong>Email</strong>
                  <a href="mailto:esmi.excelcare@gmail.com">esmi.excelcare@gmail.com</a>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <MessageSquareText size={18} />
                </div>
                <div>
                  <strong>Response time</strong>
                  <span>We usually reply within one business day.</span>
                </div>
              </div>
            </div>

            <img
              className="contact-illustration"
              src="/images/services/core-surgery/Physiotherapy%20Treatment%20and%20Sports%20Recovery.png"
              alt="A physiotherapist helping a patient with a knee injury"
            />
          </div>

          <div className="contact-form-panel">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-field">
                <label htmlFor="name" className="contact-label">
                  Patient Name <span className="contact-required">Required</span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className="contact-input"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter patient name"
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
                  Mobile Number <span className="contact-required">Required</span>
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
                  Preferred Department / Speciality <span className="contact-optional">Optional</span>
                </label>
                <select
                  id="department"
                  name="department"
                  className="contact-input"
                  value={formData.department}
                  onChange={handleChange}
                >
                  <option value="">Select department / speciality (optional)</option>
                  {doctorSpecialties.map((specialty) => (
                    <option value={specialty} key={specialty}>{specialty}</option>
                  ))}
                </select>
              </div>

              <div className="contact-field">
                <label htmlFor="doctor" className="contact-label">
                  Preferred Doctor <span className="contact-required">Required</span>
                </label>
                <select
                  id="doctor"
                  name="doctor"
                  className="contact-input"
                  value={formData.doctor}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a doctor</option>
                  {doctors.map((doctor) => (
                    <option value={doctor.name} key={doctor.id}>{doctor.name}</option>
                  ))}
                </select>
              </div>

              <div className="contact-field">
                <label htmlFor="preferredDate" className="contact-label">
                  Preferred Date <span className="contact-required">Required</span>
                </label>
                <input
                  id="preferredDate"
                  name="preferredDate"
                  type="date"
                  className="contact-input"
                  value={formData.preferredDate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="preferredTime" className="contact-label">
                  Preferred Time <span className="contact-required">Required</span>
                </label>
                <select
                  id="preferredTime"
                  name="preferredTime"
                  className="contact-input"
                  value={formData.preferredTime}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select preferred time</option>
                  {appointmentTimes.map((time) => <option value={time} key={time}>{time}</option>)}
                </select>
              </div>

              <div className="contact-field">
                <label htmlFor="source" className="contact-label">
                  How did you hear about us? <span className="contact-required">Required</span>
                </label>
                <select
                  id="source"
                  name="source"
                  className="contact-input"
                  value={formData.source}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select source</option>
                  {sources.map((source) => <option value={source} key={source}>{source}</option>)}
                </select>
              </div>

              <div className="contact-field">
                <label htmlFor="message" className="contact-label">
                  Concern / Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  className="contact-textarea"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your concern (optional)"
                />
              </div>

              <button
                type="submit"
                className="contact-submit"
                disabled={submissionStatus === "sending"}
              >
                <Send size={18} />
                {submissionStatus === "sending" ? "Sending..." : "Send Message"}
              </button>

              {submissionStatus !== "idle" && submissionStatus !== "sending" && (
                <p
                  className={`contact-feedback contact-feedback--${submissionStatus}`}
                  role={submissionStatus === "error" ? "alert" : "status"}
                >
                  {submissionStatus === "success"
                    ? "Thanks for reaching out. Our team will get back to you soon."
                    : "We couldn't send your message. Please try again or contact us by email."}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
