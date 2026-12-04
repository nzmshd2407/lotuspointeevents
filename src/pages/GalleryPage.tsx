import { useState, useCallback, useEffect, useRef } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import GalleryLightbox from "@/components/GalleryLightbox";
import SEO from "@/components/SEO";
import venue1 from "@/assets/venue-1.png";
import venue2 from "@/assets/venue-2.png";
import venue3 from "@/assets/venue-3.png";
import venue4 from "@/assets/venue-4.png";
import venue5 from "@/assets/venue-5.png";
import venue6 from "@/assets/venue-6.png";

import venue11 from "@/assets/venue-11.png";
import venue12 from "@/assets/venue-12.png";
import venue14 from "@/assets/venue-14.png";
import venue15 from "@/assets/venue-15.png";
import venue16 from "@/assets/venue-16.png";
import venue18 from "@/assets/venue-18.png";
import venue19 from "@/assets/venue-19.png";
import venue20 from "@/assets/venue-20.png";
import venue21 from "@/assets/venue-21.png";

const images = [
  { label: "Elegant Dining Setup", src: venue1 },
  
  { label: "Seasonal Events", src: venue20 },
  { label: "Executive Boardroom", src: venue16 },
  { label: "Kids Parties", src: venue18 },
  { label: "Training & Workshops", src: venue12 },
  { label: "Table Details", src: venue2 },
  { label: "Celebrations", src: venue21 },
  { label: "Themed Décor", src: venue4 },
  { label: "Seminars & Lectures", src: venue14 },
  { label: "Banquet Hall", src: venue5 },
  { label: "Custom Displays", src: venue11 },
  { label: "Intimate Gatherings", src: venue15 },
  { label: "Themed Events", src: venue19 },
  { label: "Event Space", src: venue3 },
  { label: "Photo Backdrop", src: venue6 },
];

export default function GalleryPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const returnFocus = useRef<HTMLElement | null>(null);
  const openLightbox = (i: number, trigger: HTMLElement) => { returnFocus.current = trigger; setLightboxIndex(i); };
  const closeLightbox = () => setLightboxIndex(null);
  const prev = useCallback(() => setLightboxIndex((i) => (i !== null ? (i - 1 + images.length) % images.length : null)), []);
  const next = useCallback(() => setLightboxIndex((i) => (i !== null ? (i + 1) % images.length : null)), []);

  // Preload all images on mount so lightbox navigation is instant
  useEffect(() => {
    images.forEach((img) => {
      const link = new Image();
      link.src = img.src;
    });
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Event Gallery | Lotus Pointe Executive Venue Arlington, TX"
        description="Browse photos of events and venue setups at Lotus Pointe Executive Venue in Arlington, TX — corporate meetings, trainings, and private celebrations."
        path="/gallery"
      />
      <Navigation />

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 bg-secondary overflow-hidden">
        <div className="container mx-auto max-w-5xl text-center relative z-10">
          <ScrollReveal animation="fade-down" duration={600}>
            <p className="text-primary tracking-[0.3em] uppercase text-xs font-medium mb-4">Explore</p>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={100}>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-accent mb-6">Gallery</h1>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={200}>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light">
              Explore our beautifully curated spaces through past events and venue setups.
            </p>
          </ScrollReveal>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" className="w-full" preserveAspectRatio="none">
            <path d="M0,50 C480,80 960,20 1440,50 L1440,80 L0,80 Z" fill="hsl(var(--background))" />
          </svg>
        </div>
      </section>

      {/* Full Gallery Grid */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((img, i) => (
              <ScrollReveal key={img.label + i} animation="fade-up" delay={(i % 6) * 80}>
                <Button
                  type="button" variant="ghost"
                  aria-label={`View ${img.label}`} aria-haspopup="dialog"
                  className="group relative w-full h-auto p-0 block text-left aspect-[4/3] overflow-hidden rounded-2xl border border-primary/[0.1] cursor-pointer"
                  onClick={(event) => openLightbox(i, event.currentTarget)}
                >
                  <img
                    src={img.src}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                  />
                  <div className="absolute inset-0 bg-accent/20 group-hover:bg-accent/5 transition-colors duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-accent/80 to-transparent translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-background font-serif text-lg font-semibold">{img.label}</p>
                  </div>
                </Button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-secondary/50 text-center">
        <ScrollReveal animation="zoom-in">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-accent mb-6">Love What You See?</h2>
          <p className="text-muted-foreground mb-10 max-w-lg mx-auto">Schedule a tour and experience Lotus Pointe in person.</p>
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

      <GalleryLightbox images={images} index={lightboxIndex} onClose={closeLightbox}
        onPrevious={prev} onNext={next} returnFocus={returnFocus.current} />
    </div>
  );
}
