import { Button } from "@/components/ui/button";
import { Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { useRef, useEffect } from "react";
import FloatingParticles from "@/components/FloatingParticles";
import heroBg from "@/assets/hero-bg.png";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Parallax transforms for decorative elements
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const scale1 = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const rotate1 = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Mouse-follow glow
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, [mouseX, mouseY]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[100vh] flex items-center justify-center overflow-hidden"
    >
      {/* Background image with parallax */}
      <motion.div
        style={{ y: y3, scale: scale1 }}
        className="absolute inset-0 z-0"
      >
        <img
          src={heroBg}
          alt="Lotus Pointe venue"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Split reveal: left side overlaid for text, right side shows image */}
      <div className="absolute inset-0 z-[1]" style={{
        background: "linear-gradient(to right, hsl(var(--secondary) / 0.92) 0%, hsl(var(--secondary) / 0.75) 40%, hsl(var(--secondary) / 0.3) 70%, hsl(var(--secondary) / 0.15) 100%)"
      }} />
      <div className="absolute inset-0 z-[1]" style={{
        background: "linear-gradient(to bottom, hsl(var(--secondary) / 0.6) 0%, transparent 40%, transparent 60%, hsl(var(--secondary) / 0.7) 100%)"
      }} />

      {/* Mouse-follow glow */}
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full pointer-events-none z-[2]"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          background: "radial-gradient(circle, hsl(var(--primary) / 0.12) 0%, transparent 70%)",
        }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0 z-[3]" style={{ pointerEvents: "auto" }}>
        <FloatingParticles count={25} />
      </div>

      {/* Parallax decorative elements */}
      <motion.div
        style={{ y: y1, scale: scale1 }}
        className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full bg-primary/[0.07] -translate-y-1/3 translate-x-1/4 z-[2]"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-primary/[0.05] translate-y-1/3 -translate-x-1/4 z-[2]"
      />

      {/* Floating geometric shapes */}
      <motion.div
        style={{ y: y3, rotate: rotate1 }}
        className="absolute top-[15%] right-[10%] w-20 h-20 border border-primary/15 rounded-lg z-[2]"
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute bottom-[30%] left-[8%] w-12 h-12 border border-primary/15 rounded-full z-[2]"
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Animated line accents */}
      <motion.div
        style={{ y: y2 }}
        className="absolute top-[20%] right-[15%] w-[1px] h-48 bg-gradient-to-b from-transparent via-primary/25 to-transparent rotate-12 z-[2]"
        animate={{ opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        style={{ y: y1 }}
        className="absolute bottom-[25%] left-[20%] w-[1px] h-36 bg-gradient-to-b from-transparent via-primary/20 to-transparent -rotate-12 z-[2]"
        animate={{ opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
      />

      {/* Main content with staggered entrance */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-24"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-primary font-semibold tracking-[0.4em] uppercase text-xs mb-8"
        >
          Arlington, Texas
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-accent leading-[1.1] mb-8"
        >
          Elevate Your<br />Meetings & Events
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-accent text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed font-medium drop-shadow-[0_2px_4px_hsl(var(--background)/0.8)]"
        >
          Executive venue for meetings, trainings, celebrations and elevated professional gatherings in Arlington, Texas.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          <Link to="/tour">
            <Button className="gold-gradient text-primary-foreground rounded-full px-12 py-7 text-sm tracking-[0.2em] uppercase font-semibold shadow-[0_8px_30px_-6px_hsl(30_33%_57%/0.4)] hover:opacity-90 transition-all duration-300 hover:shadow-[0_12px_40px_-6px_hsl(30_33%_57%/0.5)] hover:scale-105">
              Book a Tour
            </Button>
          </Link>
          <Link to="/quote">
            <Button
              variant="outline"
              className="rounded-full px-12 py-7 text-sm tracking-[0.2em] uppercase font-semibold border-primary/30 text-primary hover:bg-primary/5 transition-all duration-300 hover:scale-105"
            >
              Request a Quote
            </Button>
          </Link>
        </motion.div>

        {/* Quick action row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <a
            href="tel:9727755437"
            className="flex items-center gap-3 text-accent hover:text-primary transition-colors duration-300 group drop-shadow-[0_2px_4px_hsl(var(--background)/0.8)]"
          >
            <div className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center group-hover:border-primary/40 group-hover:scale-110 transition-all">
              <Phone className="w-4 h-4 text-primary" />
            </div>
            <span className="text-sm tracking-wide font-medium">972-775-5437</span>
          </a>
          <div className="hidden sm:block w-px h-6 bg-border" />
          <a
            href="mailto:infor.lotuspointe@gmail.com"
            className="flex items-center gap-3 text-accent hover:text-primary transition-colors duration-300 group drop-shadow-[0_2px_4px_hsl(var(--background)/0.8)]"
          >
            <div className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center group-hover:border-primary/40 group-hover:scale-110 transition-all">
              <Mail className="w-4 h-4 text-primary" />
            </div>
            <span className="text-sm tracking-wide font-medium">infor.lotuspointe@gmail.com</span>
          </a>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="w-full" preserveAspectRatio="none">
          <path d="M0,80 C480,120 960,40 1440,80 L1440,120 L0,120 Z" fill="hsl(var(--background))" />
        </svg>
      </div>
    </section>
  );
}
