import { useState } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export default function NewsletterSection() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !lastName || !email) {
      toast.error("Please fill in all fields");
      return;
    }
    setLoading(true);
    const { error } = await (supabase as any).from("subscribers").insert({
      first_name: firstName,
      last_name: lastName,
      email,
    });
    setLoading(false);
    if (error) {
      if (error.code === "23505") {
        toast.info("You're already subscribed!");
      } else {
        toast.error("Something went wrong. Please try again.");
      }
      return;
    }
    toast.success("You're subscribed! Thank you.");
    setFirstName("");
    setLastName("");
    setEmail("");
  };

  const text = "LOTUS POINTE ✦ EXECUTIVE VENUE ✦ LOTUS POINTE ✦ EXECUTIVE VENUE ✦ ";
  const circleRadius = 42;

  return (
    <section className="py-10 md:py-14 px-6">
      <div className="container mx-auto max-w-5xl">
        <div className="relative rounded-3xl bg-accent/[0.07] border border-primary/10 p-10 md:p-16">
          {/* Spinning circle badge */}
          <ScrollReveal animation="zoom-in" duration={800}>
            <div className="flex justify-center -mt-24 md:-mt-28 mb-6">
              <div className="w-28 h-28 md:w-32 md:h-32 relative">
                <div className="absolute inset-0 rounded-full gold-gradient shadow-lg" />
                <svg className="absolute inset-0 w-full h-full animate-spin-slow" viewBox="0 0 120 120">
                  <defs>
                    <path
                      id="circlePath"
                      d={`M 60,60 m -${circleRadius},0 a ${circleRadius},${circleRadius} 0 1,1 ${circleRadius * 2},0 a ${circleRadius},${circleRadius} 0 1,1 -${circleRadius * 2},0`}
                    />
                  </defs>
                  <text fill="white" fontSize="7.8" fontWeight="700" letterSpacing="1.8">
                    <textPath href="#circlePath">{text}</textPath>
                  </text>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white text-2xl md:text-3xl">✦</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={100} duration={600}>
            <div className="text-center mb-8">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-accent mb-3">Subscribe</h2>
              <p className="text-muted-foreground text-sm md:text-base">
                Sign up with your email address to receive news and updates.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={250} duration={600}>
            <form
              onSubmit={handleSubmit}
              className="flex flex-col md:flex-row gap-3 md:gap-4 items-stretch md:items-center max-w-4xl mx-auto"
            >
              <input type="text" aria-label="First name" autoComplete="given-name" placeholder="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)}
                className="flex-1 px-5 py-3.5 rounded-xl bg-card border border-primary/10 text-foreground placeholder:text-muted-foreground/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all" />
              <input type="text" aria-label="Last name" autoComplete="family-name" placeholder="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)}
                className="flex-1 px-5 py-3.5 rounded-xl bg-card border border-primary/10 text-foreground placeholder:text-muted-foreground/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all" />
              <input type="email" aria-label="Email address" autoComplete="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-5 py-3.5 rounded-xl bg-card border border-primary/10 text-foreground placeholder:text-muted-foreground/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all" />
              <button type="submit" disabled={loading}
                className="px-8 py-3.5 rounded-full bg-accent text-accent-foreground font-medium text-sm tracking-wider uppercase hover:bg-accent/90 transition-all disabled:opacity-50 whitespace-nowrap">
                {loading ? "..." : "Sign Up"}
              </button>
            </form>
            <p className="text-center text-muted-foreground/60 text-xs mt-6">We respect your privacy.</p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
