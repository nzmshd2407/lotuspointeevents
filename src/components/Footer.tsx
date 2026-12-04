import { MapPin, Phone, Mail, Facebook } from "lucide-react";
import logo from "@/assets/logo.png";

export default function Footer() {
  return (
    <footer className="bg-accent text-accent-foreground">
      <div className="container mx-auto max-w-6xl px-8 py-20 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-14">
          <div>
            <h4 className="font-serif text-lg font-semibold text-primary mb-6">Get in Touch</h4>
            <div className="space-y-5 text-accent-foreground/70">
              <a
                href="https://maps.google.com/?q=1408+W+Abram+St+Arlington+TX+76013"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 hover:text-primary transition-colors duration-300"
              >
                <MapPin className="w-5 h-5 mt-0.5 shrink-0 text-primary/80" strokeWidth={1.5} />
                <span className="text-sm leading-relaxed">1408 W Abram St<br />Arlington, TX 76013</span>
              </a>
              <a href="tel:9727755437" className="flex items-center gap-4 hover:text-primary transition-colors duration-300">
                <Phone className="w-5 h-5 shrink-0 text-primary/80" strokeWidth={1.5} />
                <span className="text-sm">972-775-5437</span>
              </a>
              <a href="mailto:infor.lotuspointe@gmail.com" className="flex items-center gap-4 hover:text-primary transition-colors duration-300">
                <Mail className="w-5 h-5 shrink-0 text-primary/80" strokeWidth={1.5} />
                <span className="text-sm">infor.lotuspointe@gmail.com</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold text-primary mb-6">Find Us</h4>
            <div className="aspect-video rounded-xl overflow-hidden border border-primary/15">
              <iframe
                title="Lotus Pointe Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3357.6!2d-97.128!3d32.735!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzLCsDQ0JzA2LjAiTiA5N8KwMDcnNDAuOCJX!5e0!3m2!1sen!2sus!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold text-primary mb-6">Quick Links</h4>
            <div className="grid grid-cols-2 gap-x-10 gap-y-4">
              <a href="/terms" className="text-sm text-accent-foreground/70 hover:text-primary transition-colors duration-300">Terms of Service</a>
              <a href="/privacy" className="text-sm text-accent-foreground/70 hover:text-primary transition-colors duration-300">Privacy Policy</a>
              <a href="/refund" className="text-sm text-accent-foreground/70 hover:text-primary transition-colors duration-300">Refund Policy</a>
              <a href="/accessibility" className="text-sm text-accent-foreground/70 hover:text-primary transition-colors duration-300">Accessibility</a>
              <a href="/cookies" className="text-sm text-accent-foreground/70 hover:text-primary transition-colors duration-300">Cookie Preferences</a>
              <a href="/contact" className="text-sm text-accent-foreground/70 hover:text-primary transition-colors duration-300">Contact Us</a>
            </div>
            <div className="flex gap-4 mt-8">
              <a href="https://www.facebook.com/profile.php?id=61558717516887" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-11 h-11 rounded-full border border-white bg-white flex items-center justify-center hover:bg-white/90 transition-all duration-300">
                <Facebook className="w-5 h-5 text-primary fill-primary" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary/15 mt-16 pt-10 text-center">
          <p className="text-accent-foreground/40 text-sm font-light tracking-wide">
            © {new Date().getFullYear()} Lotus Pointe Executive Venue. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
