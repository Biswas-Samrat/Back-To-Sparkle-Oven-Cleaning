import { Leaf } from "lucide-react";
function EcoFriendlySection() {
  return (
    <section className="eco">
      <div className="container eco-inner">
        <div>
          <span className="eyebrow">KIND TO YOUR HOME</span>
          <h2>A thorough clean for a sparkling result.</h2>
          <p>
            Professional oven cleaning that tackles grease and grime with care.
          </p>
        </div>
        <div className="eco-icon">
          <Leaf size={34} />
        </div>
      </div>
    </section>
  );
}
export default EcoFriendlySection;
