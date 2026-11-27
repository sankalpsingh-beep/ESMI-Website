import { CalendarDays, ArrowUpRight } from "lucide-react";
import { Search } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import ESMIFooter from "../components/sections/ESMIFooter";
import { doctors } from "../data/doctors";
import "../styles/team.css";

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

function TeamPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("all");
  const [selectedTeamType, setSelectedTeamType] = useState("doctors");
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase();
  const teamMembers = doctors.filter((doctor) =>
    selectedTeamType === "physio"
      ? isPhysiotherapist(doctor)
      : !isPhysiotherapist(doctor)
  );
  const teamSpecialties = [...new Set(teamMembers.map((doctor) => doctor.role))]
    .sort((first, second) => first.localeCompare(second));
  const filteredDoctors = [...teamMembers]
    .sort((first, second) =>
      first.name.replace(/^Dr\.\s*/i, "").localeCompare(
        second.name.replace(/^Dr\.\s*/i, "")
      )
    )
    .filter((doctor) => {
      const matchesSearch = `${doctor.name} ${doctor.role}`
        .toLocaleLowerCase()
        .includes(normalizedQuery);
      const matchesSpecialty =
        selectedSpecialty === "all" || doctor.role === selectedSpecialty;
      return matchesSearch && matchesSpecialty;
    });

  function clearFilters() {
    setSearchQuery("");
    setSelectedSpecialty("all");
  }

  function selectTeamType(type) {
    setSelectedTeamType(type);
    setSelectedSpecialty("all");
    setSearchQuery("");
  }

  return (
    <div className="team-directory-page">
      <Navbar />
      <main>
        <section className="team-directory">
          <header className="team-directory-heading">
            <div>
              <span className="team-eyebrow">Our Team</span>
              <h1>
                Meet the people behind <em>your recovery.</em>
              </h1>
            </div>
            <p>
              Meet our surgeons and sports physiotherapists, working together
              to support your care from diagnosis through recovery.
            </p>
          </header>

          <div className="team-directory-controls">
            <label className="team-search-control" htmlFor="team-search">
              <span>Search doctors</span>
              <span className="team-search-input-wrap">
                <Search size={18} aria-hidden="true" />
                <input
                  id="team-search"
                  type="search"
                  placeholder="Name or designation"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                />
              </span>
            </label>

            <div className="team-specialty-control">
              <label htmlFor="team-specialty">Specialty</label>
              <select
                id="team-specialty"
                value={selectedSpecialty}
                onChange={(event) => setSelectedSpecialty(event.target.value)}
              >
                <option value="all">All specialties</option>
                {teamSpecialties.map((specialty) => (
                  <option key={specialty} value={specialty}>
                    {specialty}
                  </option>
                ))}
              </select>
            </div>

            <p className="team-results-count" aria-live="polite">
              {filteredDoctors.length} {selectedTeamType === "physio"
                ? filteredDoctors.length === 1 ? "physiotherapist" : "physiotherapists"
                : filteredDoctors.length === 1 ? "doctor" : "doctors"}
            </p>
          </div>

          <div className="team-type-toggle" role="group" aria-label="Team category">
            <button
              type="button"
              className={selectedTeamType === "doctors" ? "is-active" : ""}
              aria-pressed={selectedTeamType === "doctors"}
              onClick={() => selectTeamType("doctors")}
            >
              Doctors
            </button>
            <button
              type="button"
              className={selectedTeamType === "physio" ? "is-active" : ""}
              aria-pressed={selectedTeamType === "physio"}
              onClick={() => selectTeamType("physio")}
            >
              Physiotherapists
            </button>
          </div>

          {filteredDoctors.length > 0 ? (
            <div className="team-directory-grid" aria-label={selectedTeamType === "physio" ? "ESMI physiotherapists" : "ESMI doctors"}>
              {filteredDoctors.map((doctor) => (
              <article className="team-member-card" key={doctor.id}>
                <Link
                  className="team-member-photo"
                  to={doctor.href}
                  aria-label={`View ${doctor.name}'s profile`}
                >
                  <img src={doctor.image} alt={doctor.name} loading="lazy" />
                </Link>
                <div className="team-member-info">
                  <span className="team-member-label">{teamCardSpecialties[doctor.href] || doctor.role}</span>
                  <h2>
                    <Link to={doctor.href}>{doctor.name}</Link>
                  </h2>
                  <p>{doctor.role}</p>
                  <div className="team-member-actions">
                    <Link className="team-profile-link" to={doctor.href}>
                      View profile <ArrowUpRight size={16} />
                    </Link>
                    <Link className="team-appointment-link" to="/contact">
                      <CalendarDays size={16} /> Book a consultation
                    </Link>
                  </div>
                </div>
              </article>
              ))}
            </div>
          ) : (
            <div className="team-empty-state" role="status">
              <p>No doctors match your search and specialty filter.</p>
              <button type="button" onClick={clearFilters}>
                Clear search and filter
              </button>
            </div>
          )}
        </section>
        <ESMIFooter />
      </main>
    </div>
  );
}

export default TeamPage;
