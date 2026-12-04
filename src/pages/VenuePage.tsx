import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import Tilt3DCard from "@/components/Tilt3DCard";

import { Users, LayoutGrid, Clock, Sparkles, MapPin, Ruler, Monitor, UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import venue1 from "@/assets/venue-1.png";
import venue5 from "@/assets/venue-5.png";
import venue12 from "@/assets/venue-12.png";
import venue16 from "@/assets/venue-16.png";

const highlights = [
  { icon: Users, title: "Up to 300 Guests", desc: "Spacious capacity for intimate to large gatherings" },
  { icon: LayoutGrid, title: "Two Event Spaces", desc: "Two beautifully appointed rooms for any occasion" },
  { icon: Clock, title: "Flexible Booking", desc: "Reserve by the hour or for the full day" },
  { icon: Sparkles, title: "Elegant Environment", desc: "A refined, professional atmosphere throughout" },
];

const features = [
  { icon: MapPin, title: "Prime Location", desc: "Conveniently located in Arlington, Texas with easy highway access and ample parking for all guests." },
  { icon: Ruler, title: "Versatile Layouts", desc: "Configure the space for boardroom meetings, classroom-style training, banquet dining, or theater seating." },
  { icon: Monitor, title: "Modern Technology", desc: "High-speed WiFi, presentation displays, and audio equipment available for professional events." },
  { icon: UtensilsCrossed, title: "Full Kitchen Access", desc: "Complete kitchen with refrigerator, microwave, and stove for catering prep and service." },
];

export default function VenuePage() {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Event Venue in Arlington, TX | Our Spaces | Lotus Pointe"
        description="Explore versatile event spaces in Arlington, TX — an executive boardroom, training room, and banquet hall with flexible hourly or full-day booking near Dallas."
        path="/venue"
      />
      <Navigation />

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 bg-secondary overflow-hidden">
        
        <div className="container mx-auto max-w-5xl text-center relative z-10">
          <ScrollReveal animation="fade-down" duration={600}>
            <p className="text-primary tracking-[0.3em] uppercase text-xs font-medium mb-4">Our Spaces</p>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={100}>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-accent mb-6">The Venue</h1>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={200}>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light">
              Two beautifully designed event spaces crafted for excellence — from executive boardrooms to grand celebrations.
            </p>
          </ScrollReveal>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" className="w-full" preserveAspectRatio="none">
            <path d="M0,50 C480,80 960,20 1440,50 L1440,80 L0,80 Z" fill="hsl(var(--background))" />
          </svg>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlights.map((h, i) => (
              <ScrollReveal key={h.title} animation="fade-up" delay={i * 120}>
                <Tilt3DCard className="rounded-2xl" glowColor="hsl(var(--accent) / 0.12)">
                  <div className="group text-center p-8 rounded-2xl hover:-translate-y-2 hover:shadow-[0_20px_50px_-15px_hsl(var(--accent)/0.12)] transition-all duration-500">
                    <div className="w-16 h-16 rounded-full bg-accent/[0.06] flex items-center justify-center mx-auto mb-6 group-hover:bg-accent/[0.14] group-hover:scale-110 transition-all duration-500">
                      <h.icon className="w-7 h-7 text-accent group-hover:rotate-12 transition-transform duration-500" strokeWidth={1.5} />
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-accent mb-3">{h.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed font-light">{h.desc}</p>
                  </div>
                </Tilt3DCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Venue images with descriptions */}
      <section className="py-16 px-6 bg-secondary/50">
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal animation="fade-up">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-accent text-center mb-16">Our Spaces</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              { src: venue16, title: "Executive Boardroom", desc: "A sophisticated setting designed for focused business meetings, strategic planning sessions, and corporate presentations. Seats up to 20 around our premium conference table." },
              { src: venue12, title: "Training & Workshop Room", desc: "Classroom-style seating with modern AV equipment, perfect for professional development, seminars, and educational workshops for up to 50 attendees." },
              { src: venue5, title: "Grand Banquet Hall", desc: "Our largest space, elegantly appointed for up to 300 guests. Ideal for galas, receptions, large celebrations, and corporate events that demand sophistication." },
              { src: venue1, title: "Intimate Event Space", desc: "A warm, beautifully decorated room perfect for baby showers, bridal showers, birthday celebrations, and small private events for up to 60 guests." },
            ].map((space, i) => (
              <ScrollReveal key={space.title} animation={i % 2 === 0 ? "fade-right" : "fade-left"} delay={i * 100}>
                <div className="group">
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-6 border border-primary/10">
                    <img src={space.src} alt={space.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-accent mb-3">{space.title}</h3>
                  <p className="text-muted-foreground leading-relaxed font-light">{space.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Features grid */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal animation="fade-up">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-accent text-center mb-4">Why Choose Us</h2>
            <div className="w-16 h-[2px] gold-gradient mx-auto mt-4 mb-16 rounded-full" />
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((f, i) => (
              <ScrollReveal key={f.title} animation="fade-up" delay={i * 100}>
                <Tilt3DCard className="rounded-2xl h-full">
                  <div className="group flex gap-6 p-8 rounded-2xl border border-primary/10 hover:border-primary/20 hover:shadow-[0_10px_40px_-15px_hsl(var(--accent)/0.1)] transition-all duration-500 h-full">
                    <div className="w-14 h-14 rounded-full bg-primary/[0.08] flex items-center justify-center shrink-0 group-hover:bg-primary/[0.15] transition-colors duration-500">
                      <f.icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-accent mb-2">{f.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed font-light">{f.desc}</p>
                    </div>
                  </div>
                </Tilt3DCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-secondary/50 text-center">
        <ScrollReveal animation="zoom-in">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-accent mb-6">Ready to See It In Person?</h2>
          <p className="text-muted-foreground mb-10 max-w-lg mx-auto">Schedule a private tour and experience the elegance of Lotus Pointe firsthand.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/tour">
              <Button className="gold-gradient text-primary-foreground rounded-full px-10 py-6 text-sm tracking-[0.2em] uppercase font-medium">Book a Tour</Button>
            </Link>
            <Link to="/quote">
              <Button variant="outline" className="rounded-full px-10 py-6 text-sm tracking-[0.2em] uppercase font-medium border-primary/30 text-primary hover:bg-primary/5">Request a Quote</Button>
            </Link>
          </div>
        </ScrollReveal>
      </section>

      <Footer />
    </div>
  );
}
