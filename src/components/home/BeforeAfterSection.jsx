import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import { gallery } from "../../data/gallery";
function BeforeAfterSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return undefined;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % gallery.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="section results" id="results">
      <div className="container">
        <div className="results-head">
          <SectionHeading
            eyebrow="REAL RESULTS"
            title="The difference a professional clean makes"
          >
            Grease, grime and baked-on residue can build up over time. Our
            deep-cleaning process brings your oven back to life.
          </SectionHeading>
        </div>
        <div className="comparison">
          <div className="comparison-side">
            <span>BEFORE</span>
            {gallery.map((item, index) => (
              <img
                className={index === active ? "active" : ""}
                src={item.before}
                alt={`Before professional oven cleaning ${index + 1}`}
                loading={index === 0 ? "eager" : "lazy"}
                aria-hidden={index === active ? undefined : "true"}
                key={item.before}
              />
            ))}
          </div>
          <div className="comparison-divider">
            <span>VS</span>
          </div>
          <div className="comparison-side after">
            <span>AFTER</span>
            {gallery.map((item, index) => (
              <img
                className={index === active ? "active" : ""}
                src={item.after}
                alt={`After professional oven cleaning ${index + 1}`}
                loading={index === 0 ? "eager" : "lazy"}
                aria-hidden={index === active ? undefined : "true"}
                key={item.after}
              />
            ))}
          </div>
        </div>
        <div
          className="comparison-controls"
          aria-label="Choose before and after photos"
        >
          {gallery.map((item, index) => (
            <button
              type="button"
              className={index === active ? "active" : ""}
              onClick={() => setActive(index)}
              aria-label={`Show before and after photo ${index + 1}`}
              aria-current={index === active ? "true" : undefined}
              key={item.before}
            />
          ))}
        </div>
        <p className="gallery-foot">
          Swipe through examples <ChevronDown size={16} />
        </p>
      </div>
    </section>
  );
}
export default BeforeAfterSection;
