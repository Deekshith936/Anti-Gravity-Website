import HeroSection from "@/components/home/HeroSection";
import TrustSection from "@/components/home/TrustSection";
import AboutSection from "@/components/home/AboutSection";
import ServicesSection from "@/components/home/ServicesSection";
import FleetPreviewSection from "@/components/home/FleetPreviewSection";
import RoutesPreviewSection from "@/components/home/RoutesPreviewSection";
import ReviewsSection from "@/components/home/ReviewsSection";
import CTASection from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustSection />
      <AboutSection />
      <ServicesSection />
      <FleetPreviewSection />
      <RoutesPreviewSection />
      <ReviewsSection />
      <CTASection />
    </>
  );
}
