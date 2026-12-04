import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import SEO from "@/components/SEO";

const contactInfo = [
  { icon: Phone, label: "Phone", value: "972-775-5437", href: "tel:9727755437" },
  { icon: Mail, label: "Email", value: "infor.lotuspointe@gmail.com", href: "mailto:infor.lotuspointe@gmail.com" },
  { icon: MapPin, label: "Location", value: "Arlington, Texas", href: "https://maps.google.com/?q=Arlington+Texas" },
  { icon: Clock, label: "Hours", value: "By Appointment", href: null },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Contact Us | Lotus Pointe Executive Venue Arlington, TX"
        description="Contact Lotus Pointe Executive Venue in Arlington, TX. Call 972-775-5437 or email us to schedule a tour or request a quote for your event."
        path="/contact"
      />
      <Navigation />

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 bg-secondary overflow-hidden">
        
        <div className="container mx-auto max-w-5xl text-center relative z-10">
          <ScrollReveal animation="fade-down" duration={600}>
            <p className="text-primary tracking-[0.3em] uppercase text-xs font-medium mb-4">Reach Out</p>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={100}>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-accent mb-6">Contact Us</h1>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={200}>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light">
              We'd love to hear from you. Reach out to schedule a tour, request a quote, or ask any questions.
            </p>
          </ScrollReveal>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" className="w-full" preserveAspectRatio="none">
            <path d="M0,50 C480,80 960,20 1440,50 L1440,80 L0,80 Z" fill="hsl(var(--background))" />
          </svg>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-16">
            {contactInfo.map((c, i) => (
              <ScrollReveal key={c.label} animation="fade-up" delay={i * 100}>
                {c.href ? (
                  <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="block group p-8 rounded-2xl border border-primary/10 hover:border-primary/20 hover:shadow-[0_15px_40px_-12px_hsl(var(--accent)/0.1)] transition-all duration-500 text-center cursor-pointer">
                    <div className="w-14 h-14 rounded-full bg-primary/[0.08] flex items-center justify-center mx-auto mb-5 group-hover:bg-primary/[0.15] group-hover:scale-110 transition-all duration-500">
                      <c.icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
                    </div>
                    <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2">{c.label}</p>
                    <p className="font-serif text-lg text-accent group-hover:text-primary transition-colors">{c.value}</p>
                  </a>
                ) : (
                  <div className="group p-8 rounded-2xl border border-primary/10 hover:border-primary/20 hover:shadow-[0_15px_40px_-12px_hsl(var(--accent)/0.1)] transition-all duration-500 text-center">
                    <div className="w-14 h-14 rounded-full bg-primary/[0.08] flex items-center justify-center mx-auto mb-5 group-hover:bg-primary/[0.15] group-hover:scale-110 transition-all duration-500">
                      <c.icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
                    </div>
                    <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2">{c.label}</p>
                    <p className="font-serif text-lg text-accent">{c.value}</p>
                  </div>
                )}
              </ScrollReveal>
            ))}
          </div>

          {/* Actions */}
          <ScrollReveal animation="zoom-in">
            <div className="text-center bg-secondary/70 rounded-3xl p-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-accent mb-4">Ready to Get Started?</h2>
              <p className="text-muted-foreground mb-10 max-w-md mx-auto font-light">
                Book a private tour to see our spaces or request a custom quote for your upcoming event.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/tour">
                  <Button className="gold-gradient text-primary-foreground rounded-full px-10 py-6 text-sm tracking-[0.2em] uppercase font-medium">Book a Tour</Button>
                </Link>
                <Link to="/quote">
                  <Button variant="outline" className="rounded-full px-10 py-6 text-sm tracking-[0.2em] uppercase font-medium border-primary/30 text-primary hover:bg-primary/5">Request a Quote</Button>
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
