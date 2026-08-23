import Button from "../common/Button";
function OfferSection() {
  return (
    <section className="offer">
      <div className="container offer-inner">
        <div>
          <span className="offer-tag">EXCLUSIVE SAVING</span>
          <h2>Local oven cleaning in Grimsby</h2>
          <p>Professional cleaning for homes across North East Lincolnshire.</p>
        </div>
        <Button href="#booking" variant="light">
          Book your clean
        </Button>
      </div>
    </section>
  );
}
export default OfferSection;
