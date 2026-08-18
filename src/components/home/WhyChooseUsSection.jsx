import { Check, Sparkles } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import { benefits } from "../../data/benefits";
function WhyChooseUsSection() {
  return (
    <section className="section why">
      <div className="container why-grid">
        <div className="why-image">
          <img
            src="https://images.pexels.com/photos/9462323/pexels-photo-9462323.jpeg"
            alt="Professional cleaner preparing oven cleaning equipment"
            loading="lazy"
          />
          <div className="why-badge">
            <Sparkles size={20} />
            <b>
              Satisfaction
              <br />
              guaranteed
            </b>
          </div>
        </div>
        <div>
          <SectionHeading
            eyebrow="THE LINCS DIFFERENCE"
            title="Why choose Lincs Oven Cleans?"
          >
            Professional cleaning. Friendly local service. Sparkling results.
          </SectionHeading>
          <div className="benefit-list">
            {benefits.map((benefit) => (
              <div key={benefit}>
                <Check size={17} /> {benefit}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
export default WhyChooseUsSection;
