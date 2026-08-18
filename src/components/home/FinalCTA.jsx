import { MessageCircle, Phone, Sparkles } from "lucide-react";
import Button from "../common/Button";
import { businessInfo, phoneLink, whatsappLink } from "../../data/business";
function FinalCTA() {
  return (
    <section className="final-cta">
      <div className="container">
        <Sparkles size={30} />
        <h2>
          Ready to get your oven
          <br />
          <em>sparkling again?</em>
        </h2>
        <p>
          Book your professional oven clean today and let us take care of the
          dirty work.
        </p>
        <div>
          <Button href="#booking">Request a Quote</Button>
          <Button href={phoneLink} variant="light">
            <Phone size={17} /> Call {businessInfo.displayPhone}
          </Button>
          <Button href={whatsappLink} variant="ghost">
            <MessageCircle size={17} /> WhatsApp us
          </Button>
        </div>
      </div>
    </section>
  );
}
export default FinalCTA;
