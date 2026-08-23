import { MapPin } from "lucide-react";
import Button from "../common/Button";
import SectionHeading from "../common/SectionHeading";
import { businessInfo, phoneLink } from "../../data/business";
import { locations } from "../../data/locations";
function ServiceAreaSection() {
  return (
    <section className="section areas" id="areas">
      <div className="container areas-grid">
        <div className="area-copy">
          <SectionHeading
            eyebrow="LOCAL COVERAGE"
            title="Proudly serving Grimsby"
          >
            Professional oven cleaning based in North East Lincolnshire and
            surrounding areas. We come to customers in Grimsby and nearby areas.
            Not sure if we cover your postcode? Give us a call.
          </SectionHeading>
          <Button href={phoneLink}>Call {businessInfo.displayPhone}</Button>
        </div>
        <div className="area-map">
          <div className="map-ring ring-one" />
          <div className="map-ring ring-two" />
          <div className="map-pin">
            <MapPin size={22} fill="currentColor" />
            <span>GRIMSBY</span>
          </div>
          {locations.map((location, index) => (
            <span className={`location-chip chip-${index}`} key={location}>
              <span />
              {location}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
export default ServiceAreaSection;
