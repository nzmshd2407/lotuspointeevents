import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import VenueHighlights from "@/components/VenueHighlights";
import AmenitiesSection from "@/components/AmenitiesSection";
import PricingSection from "@/components/PricingSection";
import GallerySection from "@/components/GallerySection";
import EventTypesSection from "@/components/EventTypesSection";
import EventShowcaseSection from "@/components/EventShowcaseSection";
import FounderSection from "@/components/FounderSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import NewsletterSection from "@/components/NewsletterSection";
import FinalCTASection from "@/components/FinalCTASection";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Lotus Pointe Executive Venue | Event Space in Arlington, TX"
        description="Corporate meeting and event space in Arlington, Texas. Book elegant spaces for meetings, trainings, celebrations and professional gatherings near Dallas."
        path="/"
      />
      <Navigation />
      <HeroSection />
      <VenueHighlights />
      <AmenitiesSection />
      <PricingSection showComparison={false} />
      <GallerySection />
      <EventShowcaseSection />
      <EventTypesSection />
      <FounderSection />
      <TestimonialsSection />
      <FAQSection />
      <NewsletterSection />
      <FinalCTASection />
      <Footer />
    </div>
  );
};

export default Index;
