import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function CoreSurgeryOverviewCards({ cards }) {
  const [expandedCards, setExpandedCards] = useState({});

  return (
    <div className="latarjet-overview__grid">
      {cards.map(({ label, title, text }) => {
        const isExpanded = Boolean(expandedCards[title]);

        return (
          <article className="latarjet-overview__card" key={title}>
            <span className="latarjet-overview__label">{label}</span>
            <h3>{title}</h3>
            <p className={isExpanded ? "" : "latarjet-overview__description--collapsed"}>
              {text}
            </p>
            <button
              type="button"
              className="latarjet-overview__read-more"
              aria-expanded={isExpanded}
              onClick={() => setExpandedCards((current) => ({
                ...current,
                [title]: !current[title],
              }))}
            >
              {isExpanded ? "Show less" : "Read more"}
              <ChevronDown
                size={16}
                className={isExpanded ? "is-flipped" : ""}
                aria-hidden="true"
              />
            </button>
          </article>
        );
      })}
    </div>
  );
}
