import ScrollReveal from "@/components/ScrollReveal";

import founderPhoto from "@/assets/founder.png";

export default function FounderSection() {
  return (
    <section id="about" className="relative py-10 md:py-14 px-6 overflow-hidden">
      
      <div className="absolute top-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" className="w-full" preserveAspectRatio="none">
          <path d="M0,0 L1440,0 L1440,30 C1080,80 360,0 0,50 Z" fill="hsl(var(--secondary) / 0.5)" />
        </svg>
      </div>

      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          <div>
            <ScrollReveal animation="fade-right" duration={600}>
              <p className="text-primary tracking-[0.3em] uppercase text-xs font-medium mb-4">Our Story</p>
            </ScrollReveal>
            <ScrollReveal animation="fade-right" delay={100} duration={700}>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-accent mb-10 leading-tight">
                Created for<br />Excellence
              </h2>
            </ScrollReveal>
            <ScrollReveal animation="fade-up" delay={200} duration={600}>
              <p className="text-muted-foreground text-lg leading-[1.8] mb-8 font-light">
                Lotus Pointe Executive Venue was created to provide a professional, elegant, and seamless
                environment where leaders, businesses, and visionaries can host elevated experiences with
                ease and excellence.
              </p>
            </ScrollReveal>
            <ScrollReveal animation="fade-up" delay={300} duration={600}>
              <p className="text-muted-foreground leading-[1.8] font-light">
                Every detail — from the lighting to the layout — has been thoughtfully curated to ensure
                your event leaves a lasting impression on every guest.
              </p>
              <div className="w-16 h-[2px] gold-gradient mt-10 rounded-full" />
            </ScrollReveal>
          </div>

          <ScrollReveal animation="fade-left" delay={200} duration={800}>
            <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-primary/10">
              <img
                src={founderPhoto}
                alt="Kishani M. Woldberhan, Founder of Lotus Pointe Executive Venue"
                className="w-full h-full object-contain border-none"
                loading="lazy"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
