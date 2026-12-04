import { useState, useCallback, useEffect, useRef } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import GalleryLightbox from "@/components/GalleryLightbox";
import useEmblaCarousel from "embla-carousel-react";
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

export default function GallerySection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const returnFocus = useRef<HTMLElement | null>(null);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
    dragFree: true,
    breakpoints: {
      "(min-width: 768px)": { slidesToScroll: 2 },
      "(min-width: 1024px)": { slidesToScroll: 3 },
    },
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCurrentIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => { emblaApi.off("select", onSelect); };
  }, [emblaApi, onSelect]);

  const totalSlides = emblaApi?.scrollSnapList().length || 1;

  // Lightbox
  const closeLightbox = () => setLightboxIndex(null);
  const prev = useCallback(() => setLightboxIndex((i) => (i !== null ? (i - 1 + images.length) % images.length : null)), []);
  const next = useCallback(() => setLightboxIndex((i) => (i !== null ? (i + 1) % images.length : null)), []);

  // Preload all images
  useEffect(() => {
    images.forEach((img) => { const link = new Image(); link.src = img.src; });
  }, []);

  return (
    <section id="gallery" className="py-10 md:py-14 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <ScrollReveal animation="fade-down" duration={600}>
            <p className="text-primary tracking-[0.3em] uppercase text-xs font-medium mb-4">Gallery</p>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={100}>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-accent leading-tight">
              Experience the Space
            </h2>
          </ScrollReveal>
          <ScrollReveal animation="zoom-in" delay={250}>
            <div className="w-16 h-[2px] gold-gradient mx-auto mt-8 rounded-full" />
          </ScrollReveal>
        </div>

        <ScrollReveal animation="zoom-in" delay={200} duration={800}>
          <div className="relative">
            <Button type="button" variant="ghost"
              onClick={scrollPrev}
              className="absolute -left-4 md:-left-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-background/90 border border-primary/20 shadow-lg flex items-center justify-center text-primary hover:bg-primary hover:text-background transition-all duration-300"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button type="button" variant="ghost"
              onClick={scrollNext}
              className="absolute -right-4 md:-right-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-background/90 border border-primary/20 shadow-lg flex items-center justify-center text-primary hover:bg-primary hover:text-background transition-all duration-300"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>

            <div ref={emblaRef} className="overflow-hidden rounded-2xl">
              <div className="flex">
                {images.map((img, i) => (
                  <div key={img.label + i} className="flex-none w-full md:w-1/2 lg:w-1/3 px-2">
                    <Button
                      type="button" variant="ghost"
                      aria-label={`View ${img.label}`} aria-haspopup="dialog"
                      className="group relative w-full h-auto p-0 block text-left aspect-[4/3] overflow-hidden rounded-2xl border border-primary/[0.1] cursor-pointer"
                      onClick={(event) => { returnFocus.current = event.currentTarget; setLightboxIndex(i); }}
                    >
                      <img
                        src={img.src}
                        alt=""
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                      />
                      <div className="absolute inset-0 bg-accent/30 group-hover:bg-accent/10 transition-colors duration-500" />
                      <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-accent/80 to-transparent">
                        <p className="text-background font-serif text-lg font-semibold">{img.label}</p>
                      </div>
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-0 mt-8">
              {Array.from({ length: totalSlides }).map((_, i) => (
                <Button type="button" variant="ghost"
                  key={i}
                  onClick={() => emblaApi?.scrollTo(i)}
                  className="h-11 w-11 p-0 hover:bg-transparent"
                  aria-current={i === currentIndex ? "true" : undefined}
                  aria-label={`Go to slide ${i + 1}`}
                >
                  <span aria-hidden="true" className={`h-2.5 rounded-full transition-all duration-300 ${i === currentIndex ? "bg-primary w-8" : "bg-primary/30 w-2.5"}`} />
                </Button>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>

      <GalleryLightbox images={images} index={lightboxIndex} onClose={closeLightbox}
        onPrevious={prev} onNext={next} returnFocus={returnFocus.current} />
    </section>
  );
}