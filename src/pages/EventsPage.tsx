import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import Tilt3DCard from "@/components/Tilt3DCard";

import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Briefcase, PartyPopper, Baby, GraduationCap, Heart, Presentation, Users, Cake } from "lucide-react";
import SEO from "@/components/SEO";
import venue1 from "@/assets/venue-1.png";
import venue16 from "@/assets/venue-16.png";
import venue18 from "@/assets/venue-18.png";
import venue5 from "@/assets/venue-5.png";
import venue12 from "@/assets/venue-12.png";
import venue20 from "@/assets/venue-20.png";
import venue21 from "@/assets/venue-21.png";

const eventTypes = [
  { icon: Briefcase, title: "Corporate Meetings", desc: "Professional boardroom and meeting spaces with AV equipment, WiFi, and comfortable seating for productive work sessions.", image: venue16 },
  { icon: PartyPopper, title: "Celebrations & Galas", desc: "Elegant spaces for milestone celebrations, galas, award ceremonies, and festive gatherings for up to 100 guests.", image: venue20 },
  { icon: Baby, title: "Baby & Bridal Showers", desc: "Beautifully appointed rooms perfect for intimate showers with customizable décor and setup assistance.", image: venue1 },
  { icon: GraduationCap, title: "Training & Workshops", desc: "Classroom-style setups with presentation equipment for professional development, seminars, and educational events.", image: venue12 },
  { icon: Heart, title: "Engagement Parties", desc: "Celebrate love in our elegant venues with space for dining, dancing, and memorable moments.", image: venue21 },
  { icon: Cake, title: "Birthday Parties", desc: "From kids' themed parties to milestone adult celebrations, our space adapts to your vision.", image: venue5 },
];

export default function EventsPage() {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Events We Host | Corporate & Private Events Arlington TX"
        description="Corporate meetings, training workshops, and private celebrations — Lotus Pointe hosts professional events in Arlington, TX near Dallas."
        path="/events"
      />
      <Navigation />

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 bg-secondary overflow-hidden">
        
        <div className="container mx-auto max-w-5xl text-center relative z-10">
          <ScrollReveal animation="fade-down" duration={600}>
            <p className="text-primary tracking-[0.3em] uppercase text-xs font-medium mb-4">Versatile</p>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={100}>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-accent mb-6">Events We Host</h1>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={200}>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light">
              From corporate conferences to intimate celebrations — our venue adapts to bring your vision to life.
            </p>
          </ScrollReveal>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" className="w-full" preserveAspectRatio="none">
            <path d="M0,50 C480,80 960,20 1440,50 L1440,80 L0,80 Z" fill="hsl(var(--background))" />
          </svg>
        </div>
      </section>

      {/* Event Types */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="space-y-16">
            {eventTypes.map((event, i) => (
              <ScrollReveal key={event.title} animation={i % 2 === 0 ? "fade-right" : "fade-left"} delay={100}>
                <div className={`flex flex-col ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-10 items-center`}>
                  <div className="md:w-1/2">
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-primary/10">
                      <img src={event.image} alt={event.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" loading="lazy" />
                    </div>
                  </div>
                  <div className="md:w-1/2">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-full bg-primary/[0.08] flex items-center justify-center">
                        <event.icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
                      </div>
                      <h3 className="font-serif text-2xl md:text-3xl font-semibold text-accent">{event.title}</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed font-light text-lg mb-6">{event.desc}</p>
                    <Link to="/quote">
                      <Button variant="outline" className="rounded-full px-8 py-5 text-sm tracking-[0.15em] uppercase border-primary/30 text-primary hover:bg-primary/5">
                        Inquire About This Event
                      </Button>
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-secondary/50 text-center">
        <ScrollReveal animation="zoom-in">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-accent mb-6">Have Something Else in Mind?</h2>
          <p className="text-muted-foreground mb-10 max-w-lg mx-auto">We'd love to hear about your event. Contact us to discuss how we can make it happen.</p>
          <Link to="/quote">
            <Button className="gold-gradient text-primary-foreground rounded-full px-10 py-6 text-sm tracking-[0.2em] uppercase font-medium">Get in Touch</Button>
          </Link>
        </ScrollReveal>
      </section>

      <Footer />
    </div>
  );
}
