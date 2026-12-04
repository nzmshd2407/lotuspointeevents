import ScrollReveal from "@/components/ScrollReveal";
import { Check, Sparkles, Clock, DollarSign, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const plans = [
  {
    name: "Weekday",
    subtitle: "Perfect for intimate gatherings & meetings",
    price: "$150",
    unit: "/hour",
    note: "Up to 6 hours",
    popular: false,
    features: [
      "5 round tables & 50 chairs",
      "Black tablecloths included",
      "Kitchen access (fridge, microwave, stove)",
      "Clean professional environment",
    ],
    cta: "Request a Quote",
    ctaStyle: "outline" as const,
  },
  {
    name: "Weekend",
    subtitle: "For celebrations & special occasions",
    price: "$250",
    unit: "/hour",
    note: "Up to 6 hours",
    popular: true,
    features: [
      "Everything in Weekday, plus:",
      "Priority date reservation",
      "Extended setup & teardown time",
      "Premium event consultation",
      "Flexible layout options",
    ],
    cta: "Request a Quote",
    ctaStyle: "filled" as const,
  },
  {
    name: "Holiday",
    subtitle: "Custom solutions for holiday celebrations",
    price: "$350",
    unit: "/hour",
    note: "Up to 4 hours",
    popular: false,
    features: [
      "Everything in Weekend, plus:",
      "Holiday-themed coordination",
      "Dedicated event support",
      "Custom table arrangements",
    ],
    cta: "Contact Us",
    ctaStyle: "outline" as const,
  },
];

const comparisonRows = [
  { feature: "Hourly Rate", weekday: "$150", weekend: "$250", holiday: "$350" },
  { feature: "Max Duration", weekday: "6 hours", weekend: "6 hours", holiday: "4 hours" },
  { feature: "Tables & Chairs", weekday: "5 tables, 50 chairs", weekend: "5 tables, 50 chairs", holiday: "5 tables, 50 chairs" },
  { feature: "Kitchen Access", weekday: "✓", weekend: "✓", holiday: "✓" },
  { feature: "Setup Time", weekday: "Standard", weekend: "Extended", holiday: "Extended" },
  { feature: "Event Consultation", weekday: "—", weekend: "✓", holiday: "✓" },
  { feature: "Dedicated Support", weekday: "—", weekend: "—", holiday: "✓" },
  { feature: "Cleaning Fee", weekday: "$200", weekend: "$200", holiday: "$200" },
  { feature: "Deposit Required", weekday: "$200", weekend: "$200", holiday: "$200" },
];

export default function PricingSection({ showComparison = true }: { showComparison?: boolean }) {
  const navigate = useNavigate();

  return (
    <section id="pricing" className="py-10 md:py-14 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-14">
          <ScrollReveal animation="fade-down" duration={600}>
            <p className="text-primary tracking-[0.3em] uppercase text-xs font-medium mb-4">Transparent</p>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={100}>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-accent leading-tight">
              Event Space Pricing
            </h2>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={200}>
            <p className="text-muted-foreground mt-4 max-w-lg mx-auto text-sm md:text-base">
              Choose the perfect package for your event. No hidden fees, no surprises.
            </p>
          </ScrollReveal>
          <ScrollReveal animation="zoom-in" delay={300}>
            <div className="w-16 h-[2px] gold-gradient mx-auto mt-8 rounded-full" />
          </ScrollReveal>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 mb-20 md:items-end">
          {plans.map((plan, i) => (
            <ScrollReveal key={plan.name} animation="fade-up" delay={i * 150} duration={600}>
              <div
                className={`relative rounded-2xl p-8 border transition-all duration-500 flex flex-col ${
                  plan.popular
                    ? "bg-accent text-accent-foreground border-primary/30 shadow-2xl md:scale-[1.05] z-10 md:-mx-2 md:py-10"
                    : "bg-card border-primary/10 hover:border-primary/20 hover:shadow-lg"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-5 py-1.5 rounded-full gold-gradient text-primary-foreground text-xs font-semibold tracking-wider uppercase shadow-lg">
                    Most Popular
                  </div>
                )}

                <div className="mb-6">
                  <h3 className={`font-serif text-xl font-semibold ${plan.popular ? "text-accent-foreground" : "text-accent"}`}>
                    {plan.name}
                  </h3>
                  <p className={`text-xs mt-1 ${plan.popular ? "text-accent-foreground/60" : "text-muted-foreground"}`}>
                    {plan.subtitle}
                  </p>
                </div>

                <div className="flex items-baseline gap-1 mb-1">
                  <span className={`font-serif text-5xl font-bold ${plan.popular ? "text-primary" : "text-primary"}`}>
                    {plan.price}
                  </span>
                  <span className={`text-sm ${plan.popular ? "text-accent-foreground/70" : "text-muted-foreground"}`}>
                    {plan.unit}
                  </span>
                </div>
                <p className={`text-xs mb-8 ${plan.popular ? "text-accent-foreground/50" : "text-muted-foreground"}`}>
                  {plan.note}
                </p>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3">
                      <Check
                        className={`w-4 h-4 mt-0.5 shrink-0 ${plan.popular ? "text-primary" : "text-primary"}`}
                        strokeWidth={2.5}
                      />
                      <span className={`text-sm ${plan.popular ? "text-accent-foreground/80" : "text-muted-foreground"}`}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => navigate(plan.ctaStyle === "outline" && i === 2 ? "/contact" : "/quote")}
                  className={`w-full py-3.5 rounded-full text-sm font-medium tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 group ${
                    plan.popular
                      ? "gold-gradient text-primary-foreground hover:opacity-90 shadow-md"
                      : "border border-primary/20 text-accent hover:border-primary/40 hover:bg-primary/5"
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Additional Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          <ScrollReveal animation="fade-up" delay={0} duration={600}>
            <div className="rounded-2xl bg-card border border-primary/10 p-7 text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <DollarSign className="w-6 h-6 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-lg font-semibold text-accent mb-2">$200 Cleaning Fee</h3>
              <p className="text-muted-foreground text-sm">Mandatory fee covering trash removal, tablecloth removal & bin cleaning</p>
            </div>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={150} duration={600}>
            <div className="rounded-2xl bg-card border border-primary/10 p-7 text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-6 h-6 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-lg font-semibold text-accent mb-2">$200 Deposit</h3>
              <p className="text-muted-foreground text-sm">Required at booking to secure your event date — applied to your total</p>
            </div>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={300} duration={600}>
            <div className="rounded-2xl bg-card border border-primary/10 p-7 text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-lg font-semibold text-accent mb-2">Add-Ons Available</h3>
              <p className="text-muted-foreground text-sm">Extra tables, chairs & extended time can be added to any package</p>
            </div>
          </ScrollReveal>
        </div>

        {showComparison && (
          <>
            {/* Comparison Table */}
            <ScrollReveal animation="fade-up" delay={100} duration={700}>
              <div className="text-center mb-10">
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-accent">Compare Plans in Detail</h3>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={200} duration={700}>
              <div className="rounded-2xl border border-primary/10 overflow-hidden bg-card">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-primary/10">
                        <th className="text-left p-4 md:p-5 font-serif font-semibold text-accent w-[30%]">Features</th>
                        <th className="text-center p-4 md:p-5 font-serif font-semibold text-accent">Weekday</th>
                        <th className="text-center p-4 md:p-5 font-serif font-semibold text-primary bg-primary/5">Weekend</th>
                        <th className="text-center p-4 md:p-5 font-serif font-semibold text-accent">Holiday</th>
                      </tr>
                    </thead>
                    <tbody>
                      {comparisonRows.map((row, idx) => (
                        <tr
                          key={row.feature}
                          className={`border-b border-primary/5 last:border-0 ${idx % 2 === 0 ? "" : "bg-muted/30"}`}
                        >
                          <td className="p-4 md:p-5 font-medium text-accent">{row.feature}</td>
                          <td className="p-4 md:p-5 text-center text-muted-foreground">{row.weekday}</td>
                          <td className="p-4 md:p-5 text-center text-muted-foreground bg-primary/5 font-medium">{row.weekend}</td>
                          <td className="p-4 md:p-5 text-center text-muted-foreground">{row.holiday}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </ScrollReveal>
          </>
        )}
      </div>
    </section>
  );
}
