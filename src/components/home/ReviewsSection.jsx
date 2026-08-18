import { ArrowRight, BadgeCheck, Star } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import { businessInfo } from "../../data/business";
import { reviews } from "../../data/reviews";
function ReviewsSection() {
  return (
    <section className="section reviews" id="reviews">
      <div className="container">
        <div className="review-intro">
          <SectionHeading
            eyebrow="KIND WORDS"
            title="Loved by customers across Lincolnshire"
          >
            A few words from people who have trusted us with their ovens.
          </SectionHeading>
          <div className="review-stat">
            <strong>{businessInfo.recommendation}</strong>
            <div>
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} size={17} fill="currentColor" />
              ))}
            </div>
            <span>
              recommend <b>({businessInfo.reviewCount} reviews)</b>
            </span>
          </div>
        </div>
        <div className="review-grid">
          {reviews.map((review) => (
            <article className="review-card" key={review.quote}>
              <div className="stars">★★★★★</div>
              <p>{review.quote}</p>
              <footer>
                <span className="avatar">{review.author[0]}</span>
                <span>
                  <b>{review.author}</b>
                  <small>Verified Facebook feedback</small>
                </span>
                <BadgeCheck size={20} />
              </footer>
            </article>
          ))}
        </div>
        <a
          className="facebook-link"
          href={businessInfo.facebookUrl}
          target="_blank"
          rel="noreferrer"
        >
          <span className="social-f">f</span> See more reviews on Facebook{" "}
          <ArrowRight size={16} />
        </a>
      </div>
    </section>
  );
}
export default ReviewsSection;
