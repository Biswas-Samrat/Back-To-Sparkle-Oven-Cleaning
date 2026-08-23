import { useEffect, useState } from "react";
import { CircleCheck, Phone, ShieldCheck, Sparkles, Star } from "lucide-react";
import Button from "../common/Button";
import { businessInfo, phoneLink } from "../../data/business";

const heroPhotos = [
  "/hero 1/hero photo for home page 1 (1).png",
  "/hero 1/hero photo for home page 1 (2).png",
  "/hero 1/hero photo for home page 1 (3).png",
];

function HeroOven() {
  const [activePhoto, setActivePhoto] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return undefined;

    const timer = window.setInterval(() => {
      setActivePhoto((current) => (current + 1) % heroPhotos.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="hero hero-variant-oven" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="kicker">
            <span className="kicker-dot" /> LOCAL • INDEPENDENT • PROFESSIONAL
          </div>
          <h1>
            Say goodbye to grease. <em>Hello to a sparkling oven.</em>
          </h1>
          <p className="hero-lead">
            Professional oven cleaning that removes grease, grime and baked-on
            dirt, leaving your oven fresh, clean and ready to use.
          </p>
          <div className="hero-actions">
            <Button>Book a Clean</Button>
            <Button href={phoneLink} variant="outline">
              <Phone size={17} /> Call {businessInfo.displayPhone}
            </Button>
          </div>
          <div className="trust-row">
            <span>
              <CircleCheck size={18} /> 100% recommended
            </span>
            <span>
              <Star size={18} fill="currentColor" /> 82 reviews
            </span>
            <span>
              <ShieldCheck size={18} /> Local service
            </span>
          </div>
        </div>
        <div className="hero-visual">
          {heroPhotos.map((photo, index) => (
            <img
              className={`hero-carousel-image ${index === activePhoto ? "active" : ""}`}
              src={photo}
              alt={`Professional oven cleaning result ${index + 1} by Back To Sparkle Oven Cleaning`}
              fetchPriority={index === 0 ? "high" : undefined}
              aria-hidden={index === activePhoto ? undefined : "true"}
              key={photo}
            />
          ))}
          <div className="hero-stamp">
            <Sparkles size={20} />
            <span>
              SPARKLING
              <br />
              <b>RESULTS</b>
            </span>
          </div>
          <div className="hero-caption">
            <span className="caption-line" /> Deep cleaned. Ready to use.
          </div>
          <div className="hero-carousel-controls" aria-label="Hero photos">
            {heroPhotos.map((photo, index) => (
              <button
                key={photo}
                type="button"
                className={index === activePhoto ? "active" : ""}
                onClick={() => setActivePhoto(index)}
                aria-label={`Show hero photo ${index + 1}`}
                aria-current={index === activePhoto ? "true" : undefined}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroOven;
