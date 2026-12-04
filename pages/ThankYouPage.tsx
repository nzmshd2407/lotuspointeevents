import { Button } from "@/components/ui/button";
import { CheckCircle, Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Thank You | Lotus Pointe Executive Venue"
        description="Thank you for contacting Lotus Pointe Executive Venue. We have received your inquiry and will respond shortly."
        path="/thank-you"
        noindex
      />
      <Navigation />
      <div className="pt-40 pb-32 px-6">
        <div className="container mx-auto max-w-2xl text-center animate-fade-up">
          <CheckCircle className="w-20 h-20 text-primary mx-auto mb-8" strokeWidth={1.5} />
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-accent leading-tight mb-6">
            Thank You!
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed font-light mb-12 max-w-lg mx-auto">
            Thank you for contacting Lotus Pointe Executive Events! We have received your inquiry. Our team will review your information and contact you shortly.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a href="tel:9727755437">
              <Button variant="outline" className="rounded-full px-8 py-6 border-primary/20 text-primary hover:bg-primary/5 gap-3">
                <Phone className="w-4 h-4" /> Call Now
              </Button>
            </a>
            <a href="mailto:infor.lotuspointe@gmail.com">
              <Button variant="outline" className="rounded-full px-8 py-6 border-primary/20 text-primary hover:bg-primary/5 gap-3">
                <Mail className="w-4 h-4" /> Email Us
              </Button>
            </a>
          </div>

          <Link to="/" className="text-primary text-sm tracking-wider uppercase hover:underline underline-offset-4">
            ← Back to Home
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}
