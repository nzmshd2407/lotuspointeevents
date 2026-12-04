import { Button } from "@/components/ui/button";
import { Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import ScrollReveal from "@/components/ScrollReveal";

export default function FinalCTASection() {
  return (
    <section id="contact" className="py-10 md:py-14 px-6 bg-secondary/50">
      <div className="container mx-auto max-w-4xl text-center">
        <ScrollReveal animation="fade-down" duration={600}>
          <p className="text-primary tracking-[0.3em] uppercase text-xs font-medium mb-4">Get Started</p>
        </ScrollReveal>
        <ScrollReveal animation="fade-up" delay={100}>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-accent leading-tight mb-8">
            Book Your Next<br />Event Today
          </h2>
        </ScrollReveal>
        <ScrollReveal animation="fade-up" delay={200} duration={600}>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-12 leading-relaxed font-light">
            Contact us for availability and custom pricing. Our team will respond within 24 business hours.
          </p>
        </ScrollReveal>

        <ScrollReveal animation="zoom-in" delay={300} duration={600}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/tour">
              <Button className="gold-gradient text-primary-foreground rounded-full px-12 py-7 text-sm tracking-[0.2em] uppercase font-medium shadow-[0_8px_30px_-6px_hsl(30_33%_57%/0.4)] hover:opacity-90 transition-all duration-300">
                Book a Tour
              </Button>
            </Link>
            <Link to="/quote">
              <Button
                variant="outline"
                className="rounded-full px-12 py-7 text-sm tracking-[0.2em] uppercase font-medium border-primary/30 text-primary hover:bg-primary/5 transition-all duration-300"
              >
                Request a Quote
              </Button>
            </Link>
          </div>
        </ScrollReveal>

        <ScrollReveal animation="fade-up" delay={400} duration={600}>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a href="tel:9727755437" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group">
              <div className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center group-hover:border-primary/40 transition-colors">
                <Phone className="w-4 h-4 text-primary" />
              </div>
              <span className="text-sm tracking-wide">Call Now</span>
            </a>
            <div className="hidden sm:block w-px h-6 bg-border" />
            <a href="mailto:infor.lotuspointe@gmail.com" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group">
              <div className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center group-hover:border-primary/40 transition-colors">
                <Mail className="w-4 h-4 text-primary" />
              </div>
              <span className="text-sm tracking-wide">Email Us</span>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
