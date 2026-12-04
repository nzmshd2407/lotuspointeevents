import ScrollReveal from "@/components/ScrollReveal";
import Tilt3DCard from "@/components/Tilt3DCard";
import { useNavigate } from "react-router-dom";
import venue1 from "@/assets/venue-1.png";
import venue16 from "@/assets/venue-16.png";
import venue18 from "@/assets/venue-18.png";

const categories = [
  {
    title: "CORPORATE",
    image: venue16,
    subtitle: "ELEVATE YOUR BUSINESS",
    description: "From executive boardroom meetings to full-scale conferences, our venue provides the professional ambiance and premium amenities your team deserves.",
    cta: "Plan Your Event",
  },
  {
    title: "CELEBRATIONS",
    image: venue1,
    subtitle: "UNFORGETTABLE MOMENTS",
    description: "Whether it's a milestone birthday, anniversary, or holiday gathering — we transform every celebration into an elegant, memorable experience.",
    cta: "Start Planning",
  },
  {
    title: "SHOWERS",
    image: venue18,
    subtitle: "CHERISH EVERY DETAIL",
    description: "Baby showers, bridal showers, and intimate gatherings styled to perfection. Let us help you create a beautifully curated event for your special day.",
    cta: "Book Now",
  },
];

const bgColors = ["bg-accent", "bg-primary/90", "bg-[hsl(345,35%,65%)]"];
const textColors = ["text-accent-foreground", "text-primary-foreground", "text-accent-foreground"];

export default function EventShowcaseSection() {
  const navigate = useNavigate();

  return (
    <section className="py-10 md:py-14 px-6 bg-secondary/50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <ScrollReveal animation="fade-down" duration={600}>
            <p className="text-primary tracking-[0.3em] uppercase text-xs font-medium mb-4">What We Offer</p>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={100}>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-accent leading-tight">
              Tailored For You
            </h2>
          </ScrollReveal>
          <ScrollReveal animation="zoom-in" delay={250}>
            <div className="w-16 h-[2px] gold-gradient mx-auto mt-8 rounded-full" />
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <ScrollReveal key={cat.title} animation={i === 1 ? "fade-up" : i === 0 ? "fade-right" : "fade-left"} delay={i * 150} duration={700}>
              <Tilt3DCard className="rounded-2xl h-full" intensity={8} glowColor="hsl(var(--primary) / 0.2)">
                <div className={`${bgColors[i]} rounded-2xl p-8 flex flex-col items-center text-center h-full group hover:-translate-y-2 hover:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.15)] transition-all duration-500`}>
                  <h3 className={`font-serif text-3xl md:text-4xl font-bold ${textColors[i]} mb-8 tracking-wide`}>
                    {cat.title}
                  </h3>
                  <div className="bg-background p-3 pb-12 rounded-sm shadow-xl rotate-[-2deg] hover:rotate-0 transition-transform duration-500 mb-8 w-[85%] max-w-[260px]">
                    <img src={cat.image} alt={cat.title} className="w-full aspect-[4/3] object-cover" loading="lazy" />
                  </div>
                  <p className={`font-serif text-sm tracking-[0.2em] uppercase ${textColors[i]} opacity-90 mb-4`}>
                    {cat.subtitle}
                  </p>
                  <p className={`text-sm leading-relaxed ${textColors[i]} opacity-80 mb-8 max-w-[280px]`}>
                    {cat.description}
                  </p>
                  <button
                    onClick={() => navigate("/quote")}
                    className={`mt-auto font-serif text-sm tracking-[0.15em] uppercase px-6 py-3 border-2 rounded-full transition-all duration-300 ${
                      i === 0
                        ? "border-background text-background hover:bg-background hover:text-accent"
                        : i === 1
                        ? "border-background text-background hover:bg-background hover:text-primary"
                        : "border-background text-background hover:bg-background hover:text-[hsl(345,35%,65%)]"
                    }`}
                  >
                    {cat.cta}
                  </button>
                </div>
              </Tilt3DCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
