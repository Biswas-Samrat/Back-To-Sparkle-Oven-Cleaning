import { ArrowRight } from "lucide-react";

function Button({
  children,
  href = "#booking",
  variant = "primary",
  className = "",
  onClick,
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`button button-${variant} ${className}`}
    >
      {children}
      <ArrowRight size={17} />
    </a>
  );
}

export default Button;
