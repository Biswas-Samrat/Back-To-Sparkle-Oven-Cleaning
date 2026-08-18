import { Flame } from "lucide-react";

function Logo() {
  return (
    <a href="#home" className="logo" aria-label="Lincs Oven Cleans home">
      <span className="logo-mark">
        <Flame size={23} fill="currentColor" />
      </span>
      <span>
        <b>LINCS</b>
        <small>OVEN CLEANS</small>
      </span>
    </a>
  );
}

export default Logo;
