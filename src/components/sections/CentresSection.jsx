import "../../styles/centres.css";
import { Link } from "react-router-dom";

const centres = [
  {
    id: 1,
    title: "Core Sports Medicine Surgery",
    shortTitle: "Core Surgery",
    description: "Advanced Arthroscopic Care",
    href: "/core-sports-medicine-surgery",
    featured: true,
  },
  {
    id: 2,
    title: "Regenerative Therapy",
    shortTitle: "Regenerative Therapy",
    description: "Biologic Healing Solutions",
    href: "/orthobiologics",
  },
  {
    id: 3,
    title: "Rehabilitation & Performance",
    shortTitle: "Rehabilitation",
    description: "Return-to-Sport Programmes",
    href: "/rehabilitation",
  },
  {
    id: 4,
    title: "Diagnostics & Imaging",
    shortTitle: "Diagnostics",
    description: "Precision Musculoskeletal Diagnosis",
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
                  <p>{centre.description}</p>

                  <h3>
                    {centre.featured ? centre.title : centre.shortTitle}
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
