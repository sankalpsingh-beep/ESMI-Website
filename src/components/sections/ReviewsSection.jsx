import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Quote, Star } from "lucide-react";
import AIGeneratedNote from "../ui/AIGeneratedNote";
import "../../styles/reviews.css";

const reviews = [
  {
    id: 1,
    name: "Siddu MB",
    initials: "SM",
    text: "Had an excellent experience at Excelcare Hospital for my ACL treatment under Dr. Bharath. The doctor is highly skilled and reassuring. The support staff and nurses were very helpful, and the overall hospital coordination was great. The discharge and insurance process was handled quickly without any delays. I highly recommend Dr. Bharath and     Excelcare Hospital Bengaluru for orthopaedic care.",
    url: "https://share.google/hFcLB5CsZDsF3TtrT",
  },
  {
    id: 2,
    name: "Dinesh G",
    initials: "DG",
    text: "Excellent Sports Medicine care! The doctor was very knowledgeable, explained everything clearly, and gave me the confidence to get back to my activities safely. Highly recommended!",
    url: "https://share.google/W8RrHPWOlKAZYeAOW",
  },
  {
    id: 3,
    name: "Faiz Chouthai",
    initials: "FC",
    text: "The surgery went well and in the same day they discharged me. Thanks to Dr Akshay Dhanda and his team.",
    url: "https://share.google/Csd969Czln0pwIDci",
  },
  {
    id: 4,
    name: "Baba Motors",
    initials: "BM",
    text: "I came here by reference of Dr. Sameer. The Excelcare Hospital service was so good; I felt like I am in my home. Nurses were all good and provided good service. Thank you Excelcare (ESMI).",
    url: "https://share.google/fzSpzoHGL46EO5wXF",
  },
];

function ReviewsSection() {
  const [activeReview, setActiveReview] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const cardsRef = useRef([]);
  const trackRef = useRef(null);

  useEffect(() => {
    if (isPaused) return undefined;

    const timer = window.setTimeout(() => {
      setActiveReview((current) => (current + 1) % reviews.length);
    }, 4200);

    return () => window.clearTimeout(timer);
  }, [activeReview, isPaused]);

  useEffect(() => {
    const card = cardsRef.current[activeReview];
    const track = trackRef.current;

    if (!card || !track || window.innerWidth > 760) return;

    const left =
      card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2;

    track.scrollTo({
      left: Math.max(0, left),
      behavior: "smooth",
    });
  }, [activeReview]);

  return (
    <section className="reviews-section" id="testimonials">
      <div className="reviews-container">
        <header className="reviews-heading">
          <div>
            <span>Patient stories</span>
            <h2>
              In our patients’ words
            </h2>
          </div>

          <p>
            Experiences shared by patients who chose Excelcare Sports Medicine
            Institute for treatment, rehabilitation and recovery.
          </p>
        </header>

        <div
          className="reviews-showcase"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <article className="reviews-feature">
            <img
              src="/images/reviews/esmi-sports-recovery.png"
              alt="Illustrative sports rehabilitation scene"
            />

            <div className="reviews-feature-shade" />
            <AIGeneratedNote
              overlay
              className="ai-image-disclosure--top-right"
            />

            <div className="reviews-feature-brand">
              <span>ESMI</span>
              <p>Excelcare Sports Medicine Institute</p>
            </div>

            <div className="reviews-feature-copy">
              <Quote size={24} aria-hidden="true" />
              <h3>Back to the sport you love.</h3>
            </div>
          </article>

          <div className="reviews-content">
            <div className="reviews-content-top">
              <div>
                <span className="reviews-google-label">Google reviews</span>
                <h3>What our patients say</h3>
              </div>

              <div className="reviews-count">
                <strong>{String(activeReview + 1).padStart(2, "0")}</strong>
                <span>/</span>
                <small>{String(reviews.length).padStart(2, "0")}</small>
              </div>
            </div>

            <div className="reviews-track" ref={trackRef}>
              {reviews.map((review, index) => (
                <article
                  ref={(element) => {
                    cardsRef.current[index] = element;
                  }}
                  className={`review-card ${
                    index === activeReview ? "is-active" : ""
                  }`}
                  key={review.id}
                  onClick={() => setActiveReview(index)}
                  aria-current={index === activeReview ? "true" : undefined}
                >
                  <div className="review-stars" aria-label="5-star review">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star
                        key={starIndex}
                        size={13}
                        fill="currentColor"
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  <p className="review-text">“{review.text}”</p>

                  <footer className="review-author">
                    <span className="review-avatar">{review.initials}</span>
                    <div>
                      <strong>{review.name}</strong>
                      <small>Verified Google review</small>
                    </div>

                    <a
                      href={review.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Read ${review.name}'s review on Google`}
                    >
                      <ArrowUpRight size={16} />
                    </a>
                  </footer>
                </article>
              ))}
            </div>

            <div className="reviews-dots" aria-label="Choose a review">
              {reviews.map((review, index) => (
                <button
                  type="button"
                  key={review.id}
                  className={index === activeReview ? "is-active" : ""}
                  onClick={() => setActiveReview(index)}
                  aria-label={`Show review from ${review.name}`}
                  aria-pressed={index === activeReview}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ReviewsSection;
