import { useState } from "react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import MobileStickyBar from "../../components/layout/MobileStickyBar";
import HeroSwitcher from "../../components/home/HeroSwitcher";
import BookingSection from "../../components/home/BookingSection";
import TrustBar from "../../components/home/TrustBar";
import ServicesSection from "../../components/home/ServicesSection";
import BeforeAfterSection from "../../components/home/BeforeAfterSection";
import HowItWorksSection from "../../components/home/HowItWorksSection";
import WhyChooseUsSection from "../../components/home/WhyChooseUsSection";
import EcoFriendlySection from "../../components/home/EcoFriendlySection";
import OfferSection from "../../components/home/OfferSection";
import ReviewsSection from "../../components/home/ReviewsSection";
import ServiceAreaSection from "../../components/home/ServiceAreaSection";
import VehicleServiceBand from "../../components/home/VehicleServiceBand";
import FinalCTA from "../../components/home/FinalCTA";

function Home() {
  const [heroVariant, setHeroVariant] = useState("oven");
  return (
    <>
      <Navbar heroVariant={heroVariant} onHeroChange={setHeroVariant} />
      <main>
        <HeroSwitcher heroVariant={heroVariant} />
        <BookingSection />
        <BeforeAfterSection />
        <TrustBar />
        <ServicesSection />
        <HowItWorksSection />
        <WhyChooseUsSection />
        <EcoFriendlySection />
        <OfferSection />
        <ReviewsSection />
        <ServiceAreaSection />
        <VehicleServiceBand />
        <FinalCTA />
      </main>
      <Footer />
      <MobileStickyBar />
    </>
  );
}

export default Home;
