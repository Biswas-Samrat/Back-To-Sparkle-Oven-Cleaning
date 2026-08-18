import HeroOven from "./HeroOven";
import HeroVehicle from "./HeroVehicle";

function HeroSwitcher({ heroVariant }) {
  return (
    <div className="hero-switcher" key={heroVariant}>
      {heroVariant === "oven" ? <HeroOven /> : <HeroVehicle />}
    </div>
  );
}

export default HeroSwitcher;
