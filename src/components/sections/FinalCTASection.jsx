import "../../styles/final-cta.css";

const MAP_URL = "https://maps.app.goo.gl/rtmz2CEBRgNmAYLw5";

function FinalCTASection({ onBookAppointment }) {
  function handleBookAppointment() {
    if (onBookAppointment) {
      onBookAppointment();
      return;
    }

    document.getElementById("appointment")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <section className="esmi-final-cta" aria-labelledby="esmi-final-cta-title">
      <div className="esmi-final-cta__inner">
        <div className="esmi-final-cta__content">
          <p className="esmi-final-cta__eyebrow">Start your recovery</p>

          <h2 id="esmi-final-cta-title">
            Move better. Recover stronger. Return with confidence.
          </h2>

          <p className="esmi-final-cta__description">
            From specialist consultation and advanced diagnosis to surgery,
            rehabilitation and return-to-sport care—ESMI supports every stage
            of your recovery under one roof.
          </p>

          <div className="esmi-final-cta__actions">
            <button type="button" onClick={handleBookAppointment}>
              Book an Appointment
            </button>

            <a href={MAP_URL} target="_blank" rel="noreferrer">
              Get Directions
            </a>
          </div>
        </div>

        <aside className="esmi-final-cta__visit" aria-label="ESMI location">
          <p className="esmi-final-cta__visit-label">Visit ESMI</p>
          <h3>Excelcare Sports Medicine Institute</h3>
          <p>
            Excelcare Hospital, 3/2, 27th Cross, Banashankari 2nd Stage,
            Bengaluru 560070
          </p>

          <div className="esmi-final-cta__hours">
            <span>Monday–Saturday</span>
            <strong>9:00 AM–5:00 PM</strong>
          </div>

          <div className="esmi-final-cta__hours">
            <span>Sunday</span>
            <strong>Closed</strong>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default FinalCTASection;
