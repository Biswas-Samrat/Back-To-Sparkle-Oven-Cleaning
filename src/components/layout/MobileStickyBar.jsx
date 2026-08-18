import { CalendarDays, MessageCircle, Phone } from "lucide-react";
import { phoneLink, whatsappLink } from "../../data/business";

function MobileStickyBar() {
  return (
    <div className="mobile-bar">
      <a href={phoneLink}>
        <Phone size={18} /> Call
      </a>
      <a href={whatsappLink}>
        <MessageCircle size={18} /> WhatsApp
      </a>
      <a href="#booking">
        <CalendarDays size={18} /> Book
      </a>
    </div>
  );
}

export default MobileStickyBar;
