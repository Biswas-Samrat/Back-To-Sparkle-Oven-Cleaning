import {
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Button from "../common/Button";
import { businessInfo, phoneLink, whatsappLink } from "../../data/business";

function HeroVehicle() {
  return (
    <section className="vehicle-hero" id="home">
      <div className="vehicle-hero-image">
        <img
          src="/hero 2/hero for 2.png"
          alt="Lincs Oven Cleans branded service vehicle ready to visit local customers"
          fetchPriority="high"
        />
      </div>
      <div className="vehicle-hero-panel">
        <span className="eyebrow">LOCAL SERVICE • WE COME TO YOU</span>
        <h1>
          Local oven cleaning.
          <br className="vehicle-hero-large-break" /> <em>Professional</em>
          <br className="vehicle-hero-large-break" /> <em>results.</em>
        </h1>
        <p>
          Serving customers across Lincolnshire with professional oven cleaning,
          wherever you need us.
        </p>
        <div className="vehicle-hero-actions">
          <Button>Book a Clean</Button>
          <Button href={phoneLink} variant="light">
            <Phone size={17} /> Call {businessInfo.displayPhone}
          </Button>
        </div>
        <div className="vehicle-proof">
          <span>
            <MapPin size={17} /> Lincolnshire coverage
          </span>
          <span>
            <ShieldCheck size={17} /> Fully insured
          </span>
          <span>
            <Sparkles size={17} /> Independent service
          </span>
        </div>
        <a className="vehicle-whatsapp" href={whatsappLink}>
          <MessageCircle size={18} /> Message us on WhatsApp
        </a>
      </div>
    </section>
  );
}

export default HeroVehicle;
