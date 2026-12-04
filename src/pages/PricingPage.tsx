import Navigation from "@/components/Navigation";
import PricingSection from "@/components/PricingSection";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const PricingPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Venue Pricing & Packages | Lotus Pointe Arlington, TX"
        description="Transparent pricing for our Arlington, TX event venue. Compare packages for corporate meetings, training sessions, and private celebrations near Dallas."
        path="/pricing"
      />
      <Navigation />
      <div className="pt-32">
        <PricingSection />
      </div>
      <Footer />
    </div>
  );
};

export default PricingPage;
