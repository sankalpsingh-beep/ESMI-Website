import {
  ArrowRight,
  ArrowLeft,
  Award,
  BadgeCheck,
  BriefcaseBusiness,
  CalendarDays,
  ChevronDown,
  GraduationCap,
  Languages,
  MapPin,
  Phone,
  Quote,
  Video,
} from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import ESMIFooter from "../components/sections/ESMIFooter";
import { doctors } from "../data/doctors";
import "../styles/team.css";

function DoctorProfilePage() {
  const { doctorSlug } = useParams();
  const doctor = doctors.find(
    (item) => item.href === `/team/${doctorSlug}`
  );

  if (!doctor) return <Navigate to="/team" replace />;

  const profile = doctor.profile;
  const expertise = profile?.areasOfFocus || profile?.specialties || [];
  const isStaticExpertise = true;

  function renderAccordionHeading(icon, eyebrow, title) {
    const Icon = icon;

    return (
      <summary>
        <span className="doctor-profile-accordion-icon">
          <Icon size={21} />
        </span>
        <span className="doctor-profile-accordion-heading">
          <small>{eyebrow}</small>
          <strong>{title}</strong>
        </span>
        <span className="doctor-profile-accordion-toggle">
          <span className="doctor-profile-toggle-closed">Explore</span>
          <span className="doctor-profile-toggle-open">Close</span>
          <ChevronDown size={17} />
        </span>
      </summary>
    );
  }

  return (
    <div className="team-directory-page">
      <Navbar />
      <main className="doctor-profile-page">
        <section className="doctor-profile-hero">
          <div className="doctor-profile-container">
            <Link className="doctor-profile-back" to="/team">
              <ArrowLeft size={17} /> Back to team
            </Link>
            <article className="doctor-profile-layout">
              <div className="doctor-profile-photo">
                <img src={doctor.image} alt={doctor.name} />
                {profile?.photoLabel && (
                  <span className="doctor-profile-photo-label">
                    {profile.photoLabel}
                  </span>
                )}
              </div>
              <div className="doctor-profile-copy">
                <span className="doctor-profile-eyebrow">
                  <BriefcaseBusiness size={14} />
                  {profile?.title || "ESMI specialist"}
                </span>
                <h1>{doctor.name}</h1>
                {profile?.credentials?.length > 0 && (
                  <div className="doctor-profile-credentials">
                    <GraduationCap size={20} />
                    <span>{profile.credentials.join("  •  ")}</span>
                  </div>
                )}
                {expertise.length > 0 && (
                  <div className="doctor-profile-expertise">
                    <span>Key expertise</span>
                    <div className={`doctor-profile-expertise-window ${isStaticExpertise ? "is-static" : ""}`}>
                      <div className={`doctor-profile-expertise-track ${isStaticExpertise ? "is-static" : ""}`}>
                        {(isStaticExpertise ? [false] : [false, true]).map((isDuplicate) => (
                          <div
                            className="doctor-profile-expertise-group"
                            key={isDuplicate ? "duplicate" : "original"}
                            aria-hidden={isDuplicate || undefined}
                          >
                            {expertise.map((item) => (
                              <span className="doctor-profile-expertise-chip" key={item}>
                                {item}
                              </span>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                {(profile?.experience || profile?.opdTime || profile?.consultation || profile?.license) && (
                  <div className={`doctor-profile-facts ${doctor.href === "/team/dr-barath-suresh" ? "doctor-profile-facts-barath" : ""}`}>
                    {profile.experience && (
                      <div>
                        <span>Experience</span>
                        <strong>{profile.experience}</strong>
                      </div>
                    )}
                    {profile.opdTime && (
                      <div>
                        <span><CalendarDays size={14} /> OPD time</span>
                        <strong>{profile.opdTime}</strong>
                      </div>
                    )}
                    {profile.consultation && (
                      <div>
                        <span><Video size={14} /> Consultation</span>
                        <strong>{profile.consultation}</strong>
                      </div>
                    )}
                    {!profile.opdTime && profile.license && profile.license !== "NA" && (
                      <div>
                        <span>Licence number</span>
                        <strong>
                          {profile.licenseSecondary ? (
                            <>
                              {profile.license}
                              <br />
                              {profile.licenseSecondary}
                            </>
                          ) : profile.licenseAuthority
                            ? `${profile.licenseAuthority} — ${profile.license}`
                            : profile.license}
                        </strong>
                      </div>
                    )}
                  </div>
                )}
                <div className="doctor-profile-hero-actions">
                  {profile?.appointmentUrl ? (
                    <a
                      className="doctor-profile-appointment"
                      href="/contact"
                    >
                      Book a consultation <ArrowRight size={18} />
                    </a>
                  ) : (
                    <Link className="doctor-profile-appointment" to="/contact">
                      <CalendarDays size={18} /> Book a consultation
                    </Link>
                  )}
                </div>
              </div>
            </article>
          </div>
        </section>

        {profile?.about && doctor.href !== "/team/dr-barath-suresh" && (
          <section className="doctor-profile-about">
            <span>About {doctor.name}</span>
            <h2>Orthopaedic sports medicine and arthroscopic care</h2>
            <p>{profile.about}</p>
          </section>
        )}

        <section className="doctor-profile-details" aria-label="Doctor details">
          {profile?.qualifications?.length > 0 && (
            <details className="doctor-profile-accordion" open>
              {renderAccordionHeading(GraduationCap, "Training & education", "Qualifications & Training")}
              <div className="doctor-profile-accordion-content">
                <h2>Qualifications</h2>
                <ul className="doctor-profile-qualification-list">
                  {profile.qualifications.map((qualification) => (
                    <li key={qualification}>
                      <BadgeCheck size={16} />
                      <span>{qualification}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          )}

          {(profile?.areasOfFocus?.length > 0 || profile?.procedures?.length > 0 || profile?.specialties?.length > 0) && (
            <details className="doctor-profile-accordion">
              {renderAccordionHeading(BriefcaseBusiness, "Clinical expertise", "Areas of Expertise & Procedures")}
              <div className="doctor-profile-accordion-content doctor-profile-expertise-content">
                {expertise.length > 0 && (
                  <div>
                    <h2>Areas of focus</h2>
                    <ol>
                      {expertise.map((item, index) => (
                        <li key={item}>
                          <span>{String(index + 1).padStart(2, "0")}</span>
                          {item}
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
                {profile.procedures?.length > 0 && (
                  <div>
                    <h2>Procedures performed</h2>
                    <ol>
                      {profile.procedures.map((item, index) => (
                        <li key={item}>
                          <span>{String(index + 1).padStart(2, "0")}</span>
                          {item}
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            </details>
          )}

          {(profile?.achievements?.length > 0 || profile?.philosophy) && (
            <details className="doctor-profile-accordion">
              {renderAccordionHeading(Award, "Professional recognition", "Achievements & Care Approach")}
              <div className="doctor-profile-accordion-content">
                {profile.philosophy && (
                  <blockquote className="doctor-profile-philosophy">
                    <span><Quote size={20} /> Medical philosophy</span>
                    <p>{profile.philosophy}</p>
                    <cite>— {doctor.name}</cite>
                  </blockquote>
                )}
                {profile.achievements?.length > 0 && (
                  <>
                    <h2>Achievements</h2>
                    <ul className="doctor-profile-qualification-list">
                      {profile.achievements.map((achievement) => (
                        <li key={achievement}>
                          <Award size={16} />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </details>
          )}

          {(profile?.opdTime || profile?.consultation || profile?.languages?.length > 0 || profile?.location) && (
            <details className="doctor-profile-accordion">
              {renderAccordionHeading(Video, "Consultation", "Clinic timings")}
              <div className="doctor-profile-accordion-content">
                <div className="doctor-profile-consultation-grid">
                  {profile.opdTime && (
                    <div><CalendarDays size={17} /><span><small>OPD time</small><strong>{profile.opdTime}</strong></span></div>
                  )}
                  {profile.consultation && (
                    <div><Video size={17} /><span><small>Consultation</small><strong>{profile.consultation}</strong></span></div>
                  )}
                  {profile.languages?.length > 0 && (
                    <div><Languages size={17} /><span><small>Languages</small><strong>{profile.languages.join(", ")}</strong></span></div>
                  )}
                  {profile.location && (
                    <div><MapPin size={17} /><span><small>Location</small><strong>{profile.location}</strong></span></div>
                  )}
                </div>
              </div>
            </details>
          )}

        </section>

        {profile?.appointmentDescription && doctor.href !== "/team/dr-barath-suresh" && (
          <section className="doctor-profile-cta">
            <div>
              <span>Orthopaedics & Sports Medicine Consultation</span>
              <h2>Ready to consult {doctor.name}?</h2>
              <p>{profile.appointmentDescription}</p>
            </div>
            <div className="doctor-profile-cta-actions">
              <a className="doctor-profile-appointment" href="/contact">
                Book a consultation <ArrowRight size={18} />
              </a>
              <a className="doctor-profile-call" href={`tel:${profile.hospitalPhone.replace(/\D/g, "")}`}>
                <Phone size={17} /> Call Hospital
              </a>
            </div>
          </section>
        )}
      </main>
      <ESMIFooter />
    </div>
  );
}

export default DoctorProfilePage;
