// import { useState } from "react";
// import { Check, Clock3, MessageCircle, Phone } from "lucide-react";
// import SectionHeading from "../common/SectionHeading";
// import { businessInfo, phoneLink, whatsappLink } from "../../data/business";
// import { services } from "../../data/services";

// function BookingSection() {
//   const [form, setForm] = useState({
//     name: "",
//     phone: "",
//     email: "",
//     postcode: "",
//     type: "",
//     date: "",
//     message: "",
//   });
//   const [status, setStatus] = useState("idle");
//   function update(field, value) {
//     setForm((current) => ({ ...current, [field]: value }));
//   }
//   function submit(event) {
//     event.preventDefault();
//     if (!event.currentTarget.checkValidity()) {
//       event.currentTarget.reportValidity();
//       return;
//     }
//     setStatus("loading");
//     setTimeout(() => setStatus("success"), 700);
//   }
//   if (status === "success")
//     return (
//       <section className="booking-wrap" id="booking">
//         <div className="container">
//           <div className="booking success">
//             <div className="success-icon">
//               <Check />
//             </div>
//             <SectionHeading
//               eyebrow="Request received"
//               title="Thanks! Your request has been received."
//             >
//               We'll be in touch shortly. You can also contact us directly while
//               you wait.
//             </SectionHeading>
//             <div className="contact-options">
//               <a href={phoneLink}>
//                 <Phone size={18} /> Call {businessInfo.displayPhone}
//               </a>
//               <a href={whatsappLink}>
//                 <MessageCircle size={18} /> Message on WhatsApp
//               </a>
//               <a
//                 href={businessInfo.facebookUrl}
//                 target="_blank"
//                 rel="noreferrer"
//               >
//                 <span className="social-f">f</span> Message on Facebook
//               </a>
//             </div>
//             <button className="text-button" onClick={() => setStatus("idle")}>
//               Send another request
//             </button>
//           </div>
//         </div>
//       </section>
//     );
//   return (
//     <section className="booking-wrap" id="booking">
//       <div className="container">
//         <div className="booking">
//           <div className="booking-intro">
//             <span className="eyebrow">QUICK QUOTE</span>
//             <h2>
//               Ready when
//               <br />
//               <em>you are.</em>
//             </h2>
//             <p>
//               Tell us a little about your oven and we'll get back to you with a
//               straightforward quote.
//             </p>
//             <div className="booking-note">
//               <Clock3 size={18} />
//               <span>
//                 Easy to book
//                 <br />
//                 <b>Friendly, local service</b>
//               </span>
//             </div>
//           </div>
//           <form onSubmit={submit} className="quote-form">
//             <label>
//               Name
//               <input
//                 required
//                 value={form.name}
//                 onChange={(event) => update("name", event.target.value)}
//                 placeholder="Your name"
//               />
//             </label>
//             <label>
//               Phone number
//               <input
//                 required
//                 type="tel"
//                 value={form.phone}
//                 onChange={(event) => update("phone", event.target.value)}
//                 placeholder="+44 7702 320923"
//               />
//             </label>
//             <label>
//               Email
//               <input
//                 required
//                 type="email"
//                 value={form.email}
//                 onChange={(event) => update("email", event.target.value)}
//                 placeholder="you@example.com"
//               />
//             </label>
//             <label>
//               Postcode
//               <input
//                 required
//                 value={form.postcode}
//                 onChange={(event) => update("postcode", event.target.value)}
//                 placeholder="Your postcode"
//               />
//             </label>
//             <label>
//               What needs cleaning?
//               <select
//                 required
//                 value={form.type}
//                 onChange={(event) => update("type", event.target.value)}
//               >
//                 <option value="">Choose an option</option>
//                 {services.map((service) => (
//                   <option key={service.name}>{service.name}</option>
//                 ))}
//                 <option>Other</option>
//               </select>
//             </label>
//             <label>
//               Preferred date
//               <input
//                 required
//                 type="date"
//                 value={form.date}
//                 onChange={(event) => update("date", event.target.value)}
//               />
//             </label>
//             <label className="full">
//               Anything else? <span>(optional)</span>
//               <textarea
//                 rows="2"
//                 value={form.message}
//                 onChange={(event) => update("message", event.target.value)}
//                 placeholder="Tell us anything helpful about the job..."
//               />
//             </label>
//             <button
//               className="button button-primary full submit"
//               disabled={status === "loading"}
//               type="submit"
//             >
//               {status === "loading" ? "Sending request..." : "Request a Quote"}
//               <span aria-hidden="true">→</span>
//             </button>
//           </form>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default BookingSection;
import { useState } from "react";
import { Check, Clock3, MessageCircle, Phone } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import { businessInfo, phoneLink, whatsappLink } from "../../data/business";
import { services } from "../../data/services";

function BookingSection() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    postcode: "",
    type: "",
    date: "",
    message: "",
  });
  const [status, setStatus] = useState("idle");

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function submit(event) {
    event.preventDefault();
    if (!event.currentTarget.checkValidity()) {
      event.currentTarget.reportValidity();
      return;
    }
    setStatus("loading");
    setTimeout(() => setStatus("success"), 700);
  }

  if (status === "success")
    return (
      <section className="booking-wrap" id="booking">
        <div className="container">
          <div className="booking success">
            <div className="success-icon">
              <Check />
            </div>
            <SectionHeading
              eyebrow="Request received"
              title="Thanks! Your request has been received."
            >
              We'll be in touch shortly. You can also contact us directly while
              you wait.
            </SectionHeading>
            <div className="contact-options">
              <a href={phoneLink}>
                <Phone size={18} /> Call {businessInfo.displayPhone}
              </a>
              <a href={whatsappLink}>
                <MessageCircle size={18} /> Message on WhatsApp
              </a>
              <a
                href={businessInfo.facebookUrl}
                target="_blank"
                rel="noreferrer"
              >
                <span className="social-f">f</span> Message on Facebook
              </a>
            </div>
            <button className="text-button" onClick={() => setStatus("idle")}>
              Send another request
            </button>
          </div>
        </div>
      </section>
    );

  return (
    <section className="booking-wrap" id="booking">
      <div className="container">
        <div className="booking">
          <div className="booking-intro">
            <span className="eyebrow">QUICK QUOTE</span>
            <h2>
              Ready when
              <br />
              <em>you are.</em>
            </h2>
            <p>
              Tell us a little about your oven and we'll get back to you with a
              straightforward quote.
            </p>
            <div className="booking-note">
              <Clock3 size={18} />
              <span>
                Easy to book
                <br />
                <b>Friendly, local service</b>
              </span>
            </div>
          </div>

          <form
            onSubmit={submit}
            className="quote-form max-sm:grid max-sm:grid-cols-2 max-sm:gap-3"
          >
            <label className="max-sm:col-span-1 max-sm:min-w-0">
              Name
              <input
                required
                value={form.name}
                onChange={(event) => update("name", event.target.value)}
                placeholder="Your name"
                className="max-sm:w-full max-sm:min-w-0 max-sm:max-w-full"
              />
            </label>

            <label className="max-sm:col-span-1 max-sm:min-w-0">
              Phone number
              <input
                required
                type="tel"
                value={form.phone}
                onChange={(event) => update("phone", event.target.value)}
                placeholder="+44 7702 320923"
                className="max-sm:w-full max-sm:min-w-0 max-sm:max-w-full"
              />
            </label>

            <label className="max-sm:col-span-1 max-sm:min-w-0">
              Email
              <input
                required
                type="email"
                value={form.email}
                onChange={(event) => update("email", event.target.value)}
                placeholder="you@example.com"
                className="max-sm:w-full max-sm:min-w-0 max-sm:max-w-full"
              />
            </label>

            <label className="max-sm:col-span-1 max-sm:min-w-0">
              Postcode
              <input
                required
                value={form.postcode}
                onChange={(event) => update("postcode", event.target.value)}
                placeholder="Your postcode"
                className="max-sm:w-full max-sm:min-w-0 max-sm:max-w-full"
              />
            </label>

            <label className="max-sm:col-span-1 max-sm:min-w-0">
              What needs cleaning?
              <select
                required
                value={form.type}
                onChange={(event) => update("type", event.target.value)}
                className="max-sm:w-full max-sm:min-w-0 max-sm:max-w-full"
              >
                <option value="">Choose an option</option>
                {services.map((service) => (
                  <option key={service.name}>{service.name}</option>
                ))}
                <option>Other</option>
              </select>
            </label>

            <label className="max-sm:col-span-1 max-sm:min-w-0">
              Preferred date
              <input
                required
                type="date"
                value={form.date}
                onChange={(event) => update("date", event.target.value)}
                className="max-sm:w-full max-sm:min-w-0 max-sm:max-w-full"
              />
            </label>

            <label className="max-sm:col-span-2 max-sm:min-w-0">
              Anything else? <span>(optional)</span>
              <textarea
                rows="2"
                value={form.message}
                onChange={(event) => update("message", event.target.value)}
                placeholder="Tell us anything helpful about the job..."
                className="max-sm:w-full max-sm:min-w-0 max-sm:max-w-full"
              />
            </label>

            <button
              className="button button-primary max-sm:col-span-2 submit"
              disabled={status === "loading"}
              type="submit"
            >
              {status === "loading" ? "Sending request..." : "Request a Quote"}
              <span aria-hidden="true">→</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default BookingSection;
