import { Flame } from "lucide-react";

function Logo() {
  return (
    <a
      href="#home"
      className="logo"
      aria-label="Back To Sparkle Oven Cleaning home"
    >
      <span className="logo-mark">
        <Flame size={23} fill="currentColor" />
      </span>
      <span>
        <b>BACK TO SPARKLE</b>
        <small>OVEN CLEANING</small>
      </span>
    </a>
  );
}

export default Logo;
