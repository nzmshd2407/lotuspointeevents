import {
  Briefcase, GraduationCap, Award, Baby,
  PartyPopper, Handshake, Crown,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const events = [
  { icon: Briefcase, label: "Corporate Meetings" },
  { icon: GraduationCap, label: "Trainings & Workshops" },
  { icon: Award, label: "Leadership Events" },
  { icon: Baby, label: "Baby Showers" },
  { icon: PartyPopper, label: "Private Celebrations" },
  { icon: Handshake, label: "Networking Events" },
  { icon: Crown, label: "Pageants & Professional Events" },
];

const marqueeEvents = [...events, ...events];

export default function EventTypesSection() {
  return (
    <section id="events" className="py-10 md:py-14 px-6 bg-secondary/50 overflow-hidden">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-12">
          <ScrollReveal animation="fade-down" duration={600}>
            <p className="text-primary tracking-[0.3em] uppercase text-xs font-medium mb-4">Versatile</p>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={100}>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-accent leading-tight">
              Perfect For
            </h2>
          </ScrollReveal>
          <ScrollReveal animation="zoom-in" delay={250}>
            <div className="w-16 h-[2px] gold-gradient mx-auto mt-8 rounded-full" />
          </ScrollReveal>
        </div>
      </div>

      <ScrollReveal animation="fade-up" delay={300} duration={800}>
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-secondary/50 to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-secondary/50 to-transparent pointer-events-none" />
          <div className="flex animate-marquee hover:[animation-play-state:paused]">
            {marqueeEvents.map((e, i) => (
              <div
                key={`${e.label}-${i}`}
                className="group flex items-center gap-4 px-7 py-5 mx-3 rounded-xl bg-card border border-primary/[0.06] hover:-translate-y-1 hover:shadow-[0_16px_40px_-10px_hsl(var(--primary)/0.1)] hover:border-primary/[0.18] transition-all duration-500 shrink-0 cursor-default"
              >
                <div className="w-11 h-11 rounded-full bg-primary/[0.08] flex items-center justify-center shrink-0 group-hover:bg-primary/[0.14] group-hover:scale-110 transition-all duration-500">
                  <e.icon className="w-5 h-5 text-primary group-hover:rotate-12 transition-transform duration-500" strokeWidth={1.5} />
                </div>
                <span className="font-serif text-lg text-accent font-medium whitespace-nowrap">{e.label}</span>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
