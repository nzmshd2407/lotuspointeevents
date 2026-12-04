import ScrollReveal from "@/components/ScrollReveal";
import { Star } from "lucide-react";
import { useState, useEffect } from "react";

const testimonials = [
  {
    quote: "Lotus Pointe exceeded every expectation. The space was immaculate, elegant, and perfectly suited for our corporate leadership retreat.",
    name: "Amanda R.",
    title: "CEO, Elevate Consulting",
  },
  {
    quote: "From the moment we walked in, we knew this was the perfect venue. Professional, beautiful, and truly unforgettable.",
    name: "Marcus T.",
    title: "Event Coordinator",
  },
  {
    quote: "Our baby shower at Lotus Pointe was absolutely stunning. The ambiance was pure luxury and our guests couldn't stop complimenting the space.",
    name: "Jasmine W.",
    title: "Guest of Honor",
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setActive((p) => (p + 1) % testimonials.length), 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-10 md:py-14 px-6 bg-secondary/50">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <ScrollReveal animation="fade-down" duration={600}>
            <p className="text-primary tracking-[0.3em] uppercase text-xs font-medium mb-4">Testimonials</p>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={100}>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-accent leading-tight">
              What Our Guests Say
            </h2>
          </ScrollReveal>
          <ScrollReveal animation="zoom-in" delay={250}>
            <div className="w-16 h-[2px] gold-gradient mx-auto mt-8 rounded-full" />
          </ScrollReveal>
        </div>

        <ScrollReveal animation="fade-up" delay={300} duration={700}>
          <div className="text-center">
            <div className="flex justify-center gap-1 mb-8">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-primary fill-primary" />
              ))}
            </div>

            <div className="relative min-h-[200px]">
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className={`absolute inset-0 transition-all duration-700 ${
                    i === active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
                  }`}
                >
                  <blockquote className="font-serif text-2xl md:text-3xl text-accent leading-relaxed font-normal italic mb-10">
                    "{t.quote}"
                  </blockquote>
                  <p className="text-primary font-medium tracking-wider uppercase text-sm">{t.name}</p>
                  <p className="text-muted-foreground text-sm mt-1 font-light">{t.title}</p>
                </div>
              ))}
            </div>

            <div className="flex justify-center gap-3 mt-12">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-500 ${
                    i === active ? "bg-primary w-8" : "bg-primary/25"
                  }`}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
