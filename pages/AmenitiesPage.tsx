import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import Tilt3DCard from "@/components/Tilt3DCard";

import { Wifi, Car, Armchair, UtensilsCrossed, Sun, Users, Monitor, Music, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";

const amenities = [
  { icon: Wifi, title: "High-Speed WiFi", desc: "Reliable, enterprise-grade wireless internet for presentations, streaming, and guest connectivity." },
  { icon: Car, title: "Free Parking", desc: "Generous complimentary parking with easy access for all guests and vendors." },
  { icon: Armchair, title: "Tables & Chairs", desc: "5 tables and 50 chairs with elegant black tablecloths included at no additional cost." },
  { icon: UtensilsCrossed, title: "Full Kitchen Access", desc: "Complete kitchen with refrigerator, microwave, and stove. Perfect for catering prep and food service." },
  { icon: Sun, title: "Elegant Setting", desc: "Beautifully appointed interiors with natural lighting, chandeliers, and tasteful décor throughout." },
  { icon: Users, title: "Up to 300 Guests", desc: "Flexible capacity that accommodates intimate gatherings of 50 to grand events of 300." },
  { icon: Monitor, title: "AV Equipment", desc: "Presentation displays, sound system, and microphone available for professional events." },
  { icon: Music, title: "Sound System", desc: "Built-in audio system for music, announcements, and presentations." },
  { icon: ShieldCheck, title: "Security & Privacy", desc: "Secure, private venue with controlled access for your peace of mind." },
  { icon: Sparkles, title: "Setup Support", desc: "Our team assists with event setup and breakdown so you can focus on your guests." },
];

export default function AmenitiesPage() {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Venue Amenities | Lotus Pointe Executive Venue Arlington TX"
        description="High-speed WiFi, free parking, full kitchen access, AV equipment, tables and chairs — all included with every booking at our Arlington, TX venue."
        path="/amenities"
      />
      <Navigation />

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 bg-secondary overflow-hidden">
        
        <div className="container mx-auto max-w-5xl text-center relative z-10">
          <ScrollReveal animation="fade-down" duration={600}>
            <p className="text-primary tracking-[0.3em] uppercase text-xs font-medium mb-4">What's Included</p>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={100}>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-accent mb-6">Amenities</h1>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={200}>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light">
              Everything you need for a seamless, elevated event experience — included with every booking.
            </p>
          </ScrollReveal>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" className="w-full" preserveAspectRatio="none">
            <path d="M0,50 C480,80 960,20 1440,50 L1440,80 L0,80 Z" fill="hsl(var(--background))" />
          </svg>
        </div>
      </section>

      {/* Amenities Grid */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {amenities.map((a, i) => (
              <ScrollReveal key={a.title} animation="fade-up" delay={i * 80}>
                <Tilt3DCard className="rounded-2xl h-full">
                  <div className="group p-8 rounded-2xl border border-primary/10 hover:border-primary/20 hover:shadow-[0_15px_40px_-12px_hsl(var(--accent)/0.1)] transition-all duration-500 h-full">
                    <div className="w-14 h-14 rounded-full bg-accent/[0.06] flex items-center justify-center mb-6 group-hover:bg-accent/[0.14] group-hover:scale-110 transition-all duration-500">
                      <a.icon className="w-6 h-6 text-accent group-hover:rotate-12 transition-transform duration-500" strokeWidth={1.5} />
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-accent mb-3">{a.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed font-light">{a.desc}</p>
                  </div>
                </Tilt3DCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included Summary */}
      <section className="py-16 px-6 bg-secondary/50">
        <div className="container mx-auto max-w-4xl text-center">
          <ScrollReveal animation="fade-up">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-accent mb-6">Standard Package Includes</h2>
            <div className="w-16 h-[2px] gold-gradient mx-auto mb-10 rounded-full" />
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={150}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left max-w-2xl mx-auto mb-12">
              {["5 Tables with black tablecloths", "50 Chairs included", "Full kitchen access", "High-speed WiFi", "Free parking", "Setup & breakdown support", "Sound system", "Natural lighting & chandeliers"].map((item, i) => (
                <div key={i} className="flex items-center gap-3 py-2">
                  <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                  <span className="text-muted-foreground font-light">{item}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>
          <ScrollReveal animation="zoom-in" delay={300}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/quote">
                <Button className="gold-gradient text-primary-foreground rounded-full px-10 py-6 text-sm tracking-[0.2em] uppercase font-medium">Request a Quote</Button>
              </Link>
              <Link to="/tour">
                <Button variant="outline" className="rounded-full px-10 py-6 text-sm tracking-[0.2em] uppercase font-medium border-primary/30 text-primary hover:bg-primary/5">Book a Tour</Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
