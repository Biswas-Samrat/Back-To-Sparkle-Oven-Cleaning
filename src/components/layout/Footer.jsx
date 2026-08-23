import { Mail, MessageCircle, Phone } from "lucide-react";
import Logo from "../common/Logo";
import { businessInfo, phoneLink, whatsappLink } from "../../data/business";

function Footer() {
  return (
    <>
      <section className="contact" id="contact">
        <div className="container contact-grid">
          <div>
            <Logo />
            <p>
              Professional oven cleaning in Grimsby, North East Lincolnshire and
              surrounding areas.
            </p>
          </div>
          <div>
            <span className="footer-label">CONTACT</span>
            <a href={phoneLink}>
              <Phone size={17} /> {businessInfo.displayPhone}
            </a>
            <a href={`mailto:${businessInfo.email}`}>
              <Mail size={17} /> {businessInfo.email}
            </a>
            <a href={whatsappLink}>
              <MessageCircle size={17} /> Message on WhatsApp
            </a>
            <a href={businessInfo.facebookUrl} target="_blank" rel="noreferrer">
              <span className="social-f">f</span> {businessInfo.facebookName}
            </a>
          </div>
          <div>
            <span className="footer-label">EXPLORE</span>
            <a href="#services">Services</a>
            <a href="#results">Before & After</a>
            <a href="#reviews">Reviews</a>
            <a href="#areas">Areas We Cover</a>
          </div>
        </div>
      </section>
      <footer className="footer">
        <div className="container">
          <span>© {businessInfo.name}</span>
          <span>Independent professional oven cleaning service</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}

export default Footer;
