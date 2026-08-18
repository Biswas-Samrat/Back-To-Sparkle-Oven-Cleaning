// import { useState } from "react";
// import { ArrowRight, Menu, Phone, X } from "lucide-react";
// import Button from "../common/Button";
// import Logo from "../common/Logo";
// import { businessInfo, phoneLink } from "../../data/business";

// const links = [
//   ["Services", "#services"],
//   ["Before & After", "#results"],
//   ["Reviews", "#reviews"],
//   ["Areas We Cover", "#areas"],
//   ["Contact", "#contact"],
// ];

// function HeroSwitch({ variant, onChange }) {
//   return (
//     <div className="hero-switch" aria-label="Choose homepage hero">
//       <button
//         className={variant === "oven" ? "active" : ""}
//         onClick={() => onChange("oven")}
//         aria-pressed={variant === "oven"}
//       >
//         Homepage 1
//       </button>
//       <button
//         className={variant === "vehicle" ? "active" : ""}
//         onClick={() => onChange("vehicle")}
//         aria-pressed={variant === "vehicle"}
//       >
//         Homepage 2
//       </button>
//     </div>
//   );
// }

// function Navbar({ heroVariant, onHeroChange }) {
//   const [open, setOpen] = useState(false);
//   return (
//     <header className="navbar">
//       <div className="nav-inner">
//         <Logo />
//         <nav className="desktop-nav">
//           {links.map(([label, href]) => (
//             <a key={href} href={href}>
//               {label}
//             </a>
//           ))}
//         </nav>
//         <div className="nav-actions">
//           <HeroSwitch variant={heroVariant} onChange={onHeroChange} />
//           <a className="nav-phone" href={phoneLink}>
//             <Phone size={15} /> {businessInfo.displayPhone}
//           </a>
//           <Button className="nav-book">Book Now</Button>
//           <button
//             className="menu-button"
//             onClick={() => setOpen(!open)}
//             aria-label={open ? "Close menu" : "Open menu"}
//             aria-expanded={open}
//           >
//             {open ? <X /> : <Menu />}
//           </button>
//         </div>
//       </div>
//       {open && (
//         <nav className="mobile-nav">
//           {links.map(([label, href]) => (
//             <a key={href} href={href} onClick={() => setOpen(false)}>
//               {label}
//               <ArrowRight size={16} />
//             </a>
//           ))}
//           <Button onClick={() => setOpen(false)}>Book Now</Button>
//         </nav>
//       )}
//     </header>
//   );
// }

// export default Navbar;
import { useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import Button from "../common/Button";
import Logo from "../common/Logo";
import { businessInfo, phoneLink } from "../../data/business";

const links = [
  ["Services", "#services"],
  ["Before & After", "#results"],
  ["Reviews", "#reviews"],
  ["Areas We Cover", "#areas"],
  ["Contact", "#contact"],
];

function HeroSwitch({ variant, onChange }) {
  return (
    <div className="hero-switch" aria-label="Choose homepage hero">
      <button
        className={variant === "oven" ? "active" : ""}
        onClick={() => onChange("oven")}
        aria-pressed={variant === "oven"}
      >
        Homepage 1
      </button>
      <button
        className={variant === "vehicle" ? "active" : ""}
        onClick={() => onChange("vehicle")}
        aria-pressed={variant === "vehicle"}
      >
        Homepage 2
      </button>
    </div>
  );
}

function Navbar({ heroVariant, onHeroChange }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {open &&
        createPortal(
          <button
            className="mobile-overlay"
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close navigation menu"
          />,
          document.body,
        )}

      <header className="navbar">
        <div className="nav-inner">
          <Logo />
          <nav className="desktop-nav">
            {links.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <div className="nav-actions">
            <HeroSwitch variant={heroVariant} onChange={onHeroChange} />
            <a className="nav-phone" href={phoneLink}>
              <Phone size={15} /> {businessInfo.displayPhone}
            </a>
            <Button className="nav-book">Book Now</Button>
            <button
              className="menu-button"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="mobile-nav">
            {links.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setOpen(false)}>
                {label}
                <ArrowRight size={16} />
              </a>
            ))}
            <Button onClick={() => setOpen(false)}>Book Now</Button>
          </nav>
        )}
      </header>
    </>
  );
}

export default Navbar;
