import "../../styles/centres.css";
import { Link } from "react-router-dom";

const centres = [
  {
    id: 1,
    title: "Core Sports Medicine Surgery",
    shortTitle: "Surgery",
    href: "/core-sports-medicine-surgery",
    featured: true,
  },
  {
    id: 2,
    title: "Regenerative Therapies",
    shortTitle: "Regenerative Therapies",
    href: "/orthobiologics",
  },
  {
    id: 3,
    title: "Rehabilitation",
    shortTitle: "Rehabilitation",
    href: "/rehabilitation",
  },
  {
    id: 4,
    title: "Diagnostics",
    shortTitle: "Diagnostics",
    href: "/#centres",
  },
];

function CentresSection() {
  return (
    <section className="centres-section" id="centres">
      <div className="centres-container">
        <div className="centres-showcase">
          <div className="centres-header">
            <div>
              <div className="centres-eyebrow">
                <span className="centres-eyebrow-line" />
                How care is organised
              </div>

              <h2>Centre of Excellence</h2>
            </div>

            <p>
              Integrated centres delivering specialist surgery, regenerative
              therapy, rehabilitation and diagnostic excellence under one roof.
            </p>
          </div>

          <div className="centres-bento">
            {centres.map((centre) => (
              <article
                className={`centre-card${
                  centre.featured ? " centre-card--featured" : ""
                }`}
                key={centre.id}
              >
                <div className="centre-card-panel">
                  <h3>
                    {centre.shortTitle}
                  </h3>

                  <Link
                    to={centre.href}
                    className="centre-card-explore"
                    aria-label={`Explore ${centre.title}`}
                  >
                    Explore
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="centres-footer">
            <span />
            <p>
              Five specialised centres. One multidisciplinary team.
              Complete sports medicine care.
            </p>
            <span />
          </div>
        </div>
      </div>
    </section>
  );
}

export default CentresSection;
