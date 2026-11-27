import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { doctors } from "../../data/doctors";
import "../../styles/doctors.css";

const teamCardSpecialties = {
  "/team/dr-barath-suresh": "Knee, Shoulder & Hip",
  "/team/dr-akshay-dhanda": "Arthroscopy & Orthopaedics",
  "/team/dr-shekar-mudramaiah": "Foot & Ankle",
  "/team/prajna-poonacha": "Sports",
  "/team/dr-sathya-vamsi-krishna": "Hand & Upper Limb",
  "/team/kavana-acharya": "Sports Science",
  "/team/gopakumar": "Physiotherapy & Sports Science",
};

function isPhysiotherapist(member) {
  const profile = member.profile || {};
  return [
    member.role,
    profile.title,
    profile.photoLabel,
    ...(profile.specialties || []),
    ...(profile.areasOfFocus || []),
  ].join(" ").toLocaleLowerCase().includes("physio");
}

function DoctorsSection() {
  const [selectedTeamType, setSelectedTeamType] = useState("doctors");
  const teamMembers = doctors.filter((doctor) =>
    selectedTeamType === "physio"
      ? isPhysiotherapist(doctor)
      : !isPhysiotherapist(doctor)
  );

  return (
    <section className="doctors-section" id="team">
      <div className="doctors-heading">
        <div>
          <span className="doctors-eyebrow">Meet the specialists</span>
          <h2>
            Expertise that keeps you <em>moving.</em>
          </h2>
        </div>

        <p>
          A multidisciplinary team of surgeons and sports physiotherapists,
          working together from diagnosis through recovery.
        </p>
      </div>

      <div className="doctors-type-toggle" role="group" aria-label="Team category">
        <button
          type="button"
          className={selectedTeamType === "doctors" ? "is-active" : ""}
          aria-pressed={selectedTeamType === "doctors"}
          onClick={() => setSelectedTeamType("doctors")}
        >
          Doctors
        </button>
        <button
          type="button"
          className={selectedTeamType === "physio" ? "is-active" : ""}
          aria-pressed={selectedTeamType === "physio"}
          onClick={() => setSelectedTeamType("physio")}
        >
          Physiotherapists
        </button>
      </div>

      <div className="doctors-carousel">
        <div
          key={selectedTeamType}
          className="doctors-track"
          role="list"
          aria-live="polite"
          aria-label={`ESMI ${selectedTeamType === "doctors" ? "doctor" : "physiotherapist"} profiles`}
        >
          {teamMembers.map((doctor, index) => (
              <article className="doctor-card" key={doctor.id} role="listitem">
                <div className="doctor-photo">
                  <img src={doctor.image} alt={doctor.name} loading="lazy" />
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>

                <div className="doctor-details">
                  <span>{teamCardSpecialties[doctor.href] || doctor.role}</span>
                  <h3>{doctor.name}</h3>
                  <p>{doctor.role}</p>

                  <a
                    href={doctor.href}
                    className="doctor-profile-link"
                  >
                    View profile <ArrowUpRight size={16} />
                  </a>
                </div>
              </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default DoctorsSection;
