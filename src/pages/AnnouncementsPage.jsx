import { useMemo, useState } from "react";
import {
  CalendarDays,
  Handshake,
  Megaphone,
  Search,
} from "lucide-react";
import Navbar from "../components/layout/Navbar";
import ESMIFooter from "../components/sections/ESMIFooter";
import "../styles/announcements.css";

const updates = [
  {
    category: "Collaboration",
    title: "ESMI × Stride Sports Football Club",
    tagline: "Official Medical & Sports Science Partner",
    content:
      "Excelcare Sports Medicine Institute (ESMI) has been appointed the Official Medical & Sports Science Partner to Stride Sports Football Club, with Stride Sports FC named as ESMI's founding club partner. The partnership provides registered players with priority sports medicine access, injury assessment, rehabilitation, return-to-play support, imaging coordination, telemedicine follow-up and matchday medical support.",
    tags: ["Sports Medicine", "Player Care", "Return to Play", "Matchday Support"],
    icon: Handshake,
  },
  {
    category: "Collaboration",
    title: "ESMI × Bergman Triathlon 2026",
    tagline: "Proud Sports Medicine Partner",
    content:
      "Excelcare Sports Medicine Institute (ESMI) is proud to partner with Bergman Triathlon 2026, supporting athletes through preparation, performance and recovery.",
    tags: ["Prepare", "Perform", "Recover"],
    icon: Handshake,
  },
  {
    category: "Events",
    title: "Excelcare Sports Medicine Institute Launch",
    tagline: "A new era of movement has begun",
    content:
      "Highlights from the inauguration of Excelcare Sports Medicine Institute and our advanced Physiotherapy Department, inaugurated by Mr. Anil Kumble, Former Captain and Indian Cricket Icon.",
    tags: ["ESMI Launch", "Physiotherapy", "Sports Medicine"],
    meta: "Launch Event",
    icon: CalendarDays,
  },
];

const categories = ["All", "Collaboration", "Events", "Hospital Updates"];

function TagList({ tags }) {
  return (
    <ul className="announcement-tags" aria-label="Topics">
      {tags.map((tag) => <li key={tag}>{tag}</li>)}
    </ul>
  );
}

export default function AnnouncementsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase();

  const visibleUpdates = useMemo(() => updates.filter((update) => {
    const matchesCategory = activeCategory === "All" || update.category === activeCategory;
    const matchesSearch = `${update.title} ${update.tagline} ${update.content} ${update.tags.join(" ")}`
      .toLocaleLowerCase()
      .includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  }), [activeCategory, normalizedQuery]);

  return (
    <div className="announcements-page">
      <Navbar />
      <main className="announcements-main">
        <div className="announcements-controls">
          <div className="announcement-category-filters" role="group" aria-label="Filter announcements">
            {categories.map((category) => (
              <button
                className={activeCategory === category ? "is-active" : ""}
                type="button"
                key={category}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <label className="announcement-search">
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              placeholder="Search announcements"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
          </label>
        </div>

        <header className="announcements-heading">
          <div>
            <span className="announcements-eyebrow">ESMI</span>
            <h1>Announcements <em>&amp; Collaborations</em></h1>
          </div>
          <p>What’s happening at ESMI. New collaborations, events and hospital updates will be added here as they are announced.</p>
        </header>

        <section className="announcements-list" aria-label="All announcements">
          {visibleUpdates.map((update) => {
            const Icon = update.icon;
            return (
              <article className="announcement-card" key={update.title}>
                <span className="announcement-card__category">{update.category}</span>
                <h2>{update.title}</h2>
                <strong className="announcement-card__tagline">{update.tagline}</strong>
                <p>{update.content}</p>
                <TagList tags={update.tags} />
                {update.meta && (
                  <div className="announcement-card__meta">
                    <Icon size={16} aria-hidden="true" />
                    <span>{update.meta}</span>
                  </div>
                )}
              </article>
            );
          })}
        </section>

        <aside className="announcements-coming-soon">
          <span className="announcements-coming-soon__icon" aria-hidden="true">
            <Megaphone size={25} />
          </span>
          <h2>More announcements coming soon</h2>
          <p>New collaborations, events and hospital updates will appear here as they are announced.</p>
        </aside>
      </main>
      <ESMIFooter />
    </div>
  );
}
