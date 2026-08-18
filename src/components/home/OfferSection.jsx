import Button from "../common/Button";
function OfferSection() {
  return (
    <section className="offer">
      <div className="container offer-inner">
        <div>
          <span className="offer-tag">EXCLUSIVE SAVING</span>
          <h2>10% off for Blue Light Card holders</h2>
          <p>Includes teachers.</p>
        </div>
        <Button href="#booking" variant="light">
          Book your clean
        </Button>
      </div>
    </section>
  );
}
export default OfferSection;
