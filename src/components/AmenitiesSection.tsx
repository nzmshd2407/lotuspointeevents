import { Wifi, Car, Armchair, UtensilsCrossed, ShieldCheck, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";

const amenities = [
  { icon: Wifi, title: "Free WiFi", desc: "High-speed wireless internet throughout the venue" },
  { icon: Car, title: "On-Site Parking", desc: "Convenient parking available for all guests" },
  { icon: Armchair, title: "5 Tables & 50 Chairs", desc: "Round tables and chairs included with black tablecloths" },
  { icon: UtensilsCrossed, title: "Full Kitchen Access", desc: "Refrigerator, microwave & stove available for catering" },
  { icon: ShieldCheck, title: "Professional Setting", desc: "Clean, elegant environment maintained to the highest standard" },
  { icon: Users, title: "50–100 Guests", desc: "Two flexible event spaces with multiple setup configurations" },
];

function StackCard({
  amenity,
  index,
  total,
}: {
  amenity: (typeof amenities)[0];
  index: number;
  total: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "start 0.35"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [120, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 1], [0, 0.5, 1]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [2, 0]);

  const Icon = amenity.icon;

  return (
    <motion.div
      ref={cardRef}
      style={{
        y,
        opacity,
        scale,
        rotateX: rotate,
        zIndex: index + 1,
      }}
      className="sticky"
      // Each card sticks a bit lower so they visually stack
      // top offset: 200px base + index * 12px
    >
      <div
        className="group relative flex items-start gap-6 p-8 md:p-10 rounded-2xl bg-card border border-primary/[0.06] shadow-[0_4px_30px_-10px_hsl(var(--primary)/0.08)] hover:-translate-y-1 hover:shadow-[0_20px_50px_-12px_hsl(var(--primary)/0.12)] hover:border-primary/[0.15] transition-all duration-500"
        style={{
          // subtle depth via slightly different bg
          background: `linear-gradient(135deg, hsl(var(--card)) 0%, hsl(var(--secondary) / 0.3) 100%)`,
        }}
      >
        {/* Glow accent on top-left */}
        <div className="absolute -top-px -left-px w-24 h-24 rounded-tl-2xl bg-gradient-to-br from-primary/[0.08] to-transparent pointer-events-none" />

        <div className="w-14 h-14 rounded-full bg-primary/[0.08] flex items-center justify-center shrink-0 group-hover:bg-primary/[0.14] group-hover:scale-110 transition-all duration-500 relative z-10">
          <Icon className="w-6 h-6 text-primary group-hover:rotate-12 transition-transform duration-500" strokeWidth={1.5} />
        </div>
        <div className="relative z-10">
          <h3 className="font-serif text-lg md:text-xl font-semibold text-accent mb-2">{amenity.title}</h3>
          <p className="text-muted-foreground text-sm leading-relaxed font-light">{amenity.desc}</p>
        </div>

        {/* Card number badge */}
        <span className="absolute top-4 right-5 text-[10px] font-mono tracking-wider text-primary/30 uppercase">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
      </div>
    </motion.div>
  );
}

export default function AmenitiesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const headerY = useTransform(scrollYProgress, [0, 0.2], [60, 0]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.15], [0, 1]);

  return (
    <section id="amenities" ref={sectionRef} className="py-16 md:py-24 px-6 bg-secondary/50 overflow-hidden">
      <div className="container mx-auto max-w-5xl">
        {/* Header */}
        <motion.div
          className="text-center mb-16 md:mb-20"
          style={{ y: headerY, opacity: headerOpacity }}
        >
          <p className="text-primary tracking-[0.3em] uppercase text-xs font-medium mb-4">Everything Included</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-accent leading-tight">
            Amenities Included
          </h2>
          <div className="w-16 h-[2px] gold-gradient mx-auto mt-8 rounded-full" />
        </motion.div>

        {/* Stacking Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {amenities.map((a, i) => (
            <StackCard key={a.title} amenity={a} index={i} total={amenities.length} />
          ))}
        </div>
      </div>
    </section>
  );
}
