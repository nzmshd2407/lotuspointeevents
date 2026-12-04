import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import founderPhoto from "@/assets/founder.png";
import logoChampionKids from "@/assets/logo-champion-kids.png";
import logoDynamic from "@/assets/logo-dynamic-processes.png";
import logoVA from "@/assets/logo-va-workforce.png";
import logoAraliya from "@/assets/logo-araliya.png";
import logoKids from "@/assets/logo-kids-learning.png";
import logoLotus from "@/assets/logo-lotus-pointe.png";

const companyLogos = [
  { name: "Champion for Kids", src: logoChampionKids },
  { name: "Dynamic Processes & Systems", src: logoDynamic },
  { name: "Build Your VA Workforce", src: logoVA },
  { name: "The Araliya", src: logoAraliya },
  { name: "Kids Early Learning Centers", src: logoKids },
  { name: "Lotus Pointe Executive Venue", src: logoLotus },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="About Us | Lotus Pointe Executive Venue Arlington, TX"
        description="Learn about Lotus Pointe Executive Venue in Arlington, TX — a professional event space built on excellence, hospitality, and memorable experiences."
        path="/about"
      />
      <Navigation />

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 bg-secondary overflow-hidden">
        
        <div className="container mx-auto max-w-5xl text-center relative z-10">
          <ScrollReveal animation="fade-down" duration={600}>
            <p className="text-primary tracking-[0.3em] uppercase text-xs font-medium mb-4">Our Story</p>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={100}>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-accent mb-6">About Us</h1>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={200}>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light">
              Built on a foundation of excellence, hospitality, and an unwavering commitment to creating unforgettable experiences.
            </p>
          </ScrollReveal>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" className="w-full" preserveAspectRatio="none">
            <path d="M0,50 C480,80 960,20 1440,50 L1440,80 L0,80 Z" fill="hsl(var(--background))" />
          </svg>
        </div>
      </section>

      {/* Founder */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal animation="fade-right">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-primary/10">
                <img src={founderPhoto} alt="Kishani M. Woldberhan, Founder" className="w-full h-full object-contain" loading="lazy" />
              </div>
            </ScrollReveal>
            <div>
              <ScrollReveal animation="fade-left" delay={100}>
                <h2 className="font-serif text-4xl md:text-5xl font-bold text-accent mb-6">Meet Our Founder</h2>
                <div className="w-16 h-[2px] gold-gradient mb-8 rounded-full" />
              </ScrollReveal>
              <ScrollReveal animation="fade-up" delay={200}>
                <p className="text-muted-foreground text-lg leading-[1.8] mb-6 font-light">
                  Lotus Pointe Executive Venue was created by Kishani M. Woldberhan to provide a professional, elegant, and seamless environment where leaders, businesses, and visionaries can host elevated experiences with ease and excellence.
                </p>
              </ScrollReveal>
              <ScrollReveal animation="fade-up" delay={300}>
                <p className="text-muted-foreground leading-[1.8] mb-6 font-light">
                  With a deep passion for hospitality and a vision for creating spaces that inspire, Kishani built Lotus Pointe to be more than just a venue — it's a destination where every event is treated as an opportunity to create lasting impressions.
                </p>
              </ScrollReveal>
              <ScrollReveal animation="fade-up" delay={400}>
                <p className="text-muted-foreground leading-[1.8] font-light">
                  Every detail — from the lighting to the layout — has been thoughtfully curated to ensure your event leaves a lasting impression on every guest. Our commitment to excellence drives everything we do.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* My Companies - Scrolling Logos */}
      <section className="py-14 px-6 bg-background">
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal animation="fade-up">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-accent text-center mb-12">My Companies</h2>
          </ScrollReveal>
          <div className="relative overflow-hidden">
            {/* Fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />
            {/* Scrolling track */}
            <div className="flex animate-[marquee_25s_linear_infinite] hover:[animation-play-state:paused] w-max">
              {[...companyLogos, ...companyLogos].map((logo, i) => (
                <div key={`${logo.name}-${i}`} className="flex-none mx-10 flex items-center justify-center h-24">
                  <img
                    src={logo.src}
                    alt={logo.name}
                    className="h-20 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-500"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-16 px-6 bg-secondary/50">
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal animation="fade-up">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-accent text-center mb-4">Our Values</h2>
            <div className="w-16 h-[2px] gold-gradient mx-auto mt-4 mb-16 rounded-full" />
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { title: "Excellence", desc: "We hold ourselves to the highest standards in every aspect of our service, from the cleanliness of our spaces to the warmth of our hospitality." },
              { title: "Elegance", desc: "Every detail has been thoughtfully curated to create an atmosphere of sophistication that elevates any gathering or occasion." },
              { title: "Experience", desc: "We don't just provide a space — we create memorable experiences that leave lasting impressions on every guest who walks through our doors." },
            ].map((v, i) => (
              <ScrollReveal key={v.title} animation="fade-up" delay={i * 150}>
                <div className="text-center p-8">
                  <h3 className="font-serif text-2xl font-semibold text-accent mb-4">{v.title}</h3>
                  <p className="text-muted-foreground leading-relaxed font-light">{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 text-center">
        <ScrollReveal animation="zoom-in">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-accent mb-6">Let's Create Something Special</h2>
          <p className="text-muted-foreground mb-10 max-w-lg mx-auto">We'd love to welcome you to Lotus Pointe and help bring your vision to life.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/tour">
              <Button className="gold-gradient text-primary-foreground rounded-full px-10 py-6 text-sm tracking-[0.2em] uppercase font-medium">Book a Tour</Button>
            </Link>
            <Link to="/quote">
              <Button variant="outline" className="rounded-full px-10 py-6 text-sm tracking-[0.2em] uppercase font-medium border-primary/30 text-primary hover:bg-primary/5">Contact Us</Button>
            </Link>
          </div>
        </ScrollReveal>
      </section>

      <Footer />
    </div>
  );
}
