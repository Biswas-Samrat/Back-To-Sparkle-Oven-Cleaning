import { Leaf } from "lucide-react";
function EcoFriendlySection() {
  return (
    <section className="eco">
      <div className="container eco-inner">
        <div>
          <span className="eyebrow">KIND TO YOUR HOME</span>
          <h2>A deep clean without the harsh approach.</h2>
          <p>
            We use non-toxic and eco-friendly products as part of our
            professional cleaning process.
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
