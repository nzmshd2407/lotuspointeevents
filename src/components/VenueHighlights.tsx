import { Users, LayoutGrid, Clock, Sparkles } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import Tilt3DCard from "@/components/Tilt3DCard";

const highlights = [
  { icon: Users, title: "50–100 Guests", desc: "Spacious capacity for intimate to mid-size groups" },
  { icon: LayoutGrid, title: "Two Event Spaces", desc: "Two beautifully appointed rooms for any occasion" },
  { icon: Clock, title: "Flexible Booking", desc: "Reserve by the hour or for the full day" },
  { icon: Sparkles, title: "Elegant Environment", desc: "A refined, professional atmosphere throughout" },
];

export default function VenueHighlights() {
  return (
    <section id="venue" className="py-10 md:py-14 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <ScrollReveal animation="fade-down" duration={600}>
            <p className="text-primary tracking-[0.3em] uppercase text-xs font-medium mb-4">Discover</p>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={100} duration={700}>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-accent leading-tight">
              The Perfect Venue
            </h2>
          </ScrollReveal>
          <ScrollReveal animation="zoom-in" delay={250}>
            <div className="w-16 h-[2px] gold-gradient mx-auto mt-8 rounded-full" />
          </ScrollReveal>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((h, i) => (
            <ScrollReveal key={h.title} animation="fade-up" delay={i * 120} duration={600}>
              <Tilt3DCard className="rounded-2xl" glowColor="hsl(var(--accent) / 0.12)">
                <div className="group text-center p-6 rounded-2xl hover:-translate-y-2 hover:shadow-[0_20px_50px_-15px_hsl(var(--accent)/0.12)] transition-all duration-500">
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
  );
}
