import { MapPin, MessageCircle } from "lucide-react";
import Button from "../common/Button";
import { whatsappLink } from "../../data/business";
function VehicleServiceBand() {
  return (
    <section className="vehicle">
      <div className="vehicle-photo">
        <img
          src="/hero 2/hero for 2.png"
          alt="Back To Sparkle Oven Cleaning service vehicle ready to travel to local customers"
          loading="lazy"
        />
      </div>
      <div className="vehicle-content">
        <span className="eyebrow">WE COME TO YOU</span>
        <h2>
          Local, professional & ready to
          <br />
          bring your oven back to life.
        </h2>
        <p>
          Serving homes in Grimsby, North East Lincolnshire and surrounding
          areas with professional oven cleaning.
        </p>
        <div className="vehicle-actions">
          <Button href={whatsappLink} variant="light">
            <MessageCircle size={17} /> WhatsApp us
          </Button>
          <Button href="#areas" variant="dark-outline">
            Check your area
          </Button>
        </div>
        <div className="vehicle-locations">
          <MapPin size={17} /> Grimsby <span /> North East Lincolnshire <span />{" "}
          Surrounding areas
        </div>
      </div>
    </section>
  );
}
export default VehicleServiceBand;
