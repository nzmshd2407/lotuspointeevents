import ScrollReveal from "@/components/ScrollReveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "What is the capacity of the venue?", a: "Lotus Pointe can accommodate 50 to 100 guests depending on the setup style and event layout you choose." },
  { q: "Can I book the venue by the hour?", a: "Yes! We offer flexible booking options — by the hour or for the full day. Contact us for custom pricing and availability." },
  { q: "What is included with every booking?", a: "Every booking includes tables, chairs, free WiFi, parking, shared kitchen access, and a clean professional environment." },
  { q: "What types of events can be hosted here?", a: "We host corporate meetings, trainings, leadership retreats, baby showers, celebrations, networking events, pageants, and more." },
  { q: "How do I book a tour of the venue?", a: "You can book a tour by filling out our tour request form, calling 972-775-5437, or emailing infor.lotuspointe@gmail.com." },
  { q: "Is there parking available?", a: "Yes, convenient parking is available on-site for all guests and event attendees at no additional charge." },
  { q: "Can I bring outside catering?", a: "Absolutely. We have shared kitchen facilities available and welcome outside catering for your event." },
  { q: "How far in advance should I book?", a: "We recommend booking as early as possible to secure your preferred date. Popular weekends tend to fill quickly." },
];

export default function FAQSection() {
  return (
    <section className="py-10 md:py-14 px-6">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-12">
          <ScrollReveal animation="fade-down" duration={600}>
            <p className="text-primary tracking-[0.3em] uppercase text-xs font-medium mb-4">FAQ</p>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={100}>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-accent leading-tight">
              Common Questions
            </h2>
          </ScrollReveal>
          <ScrollReveal animation="zoom-in" delay={250}>
            <div className="w-16 h-[2px] gold-gradient mx-auto mt-8 rounded-full" />
          </ScrollReveal>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((f, i) => (
            <ScrollReveal key={i} animation="fade-up" delay={i * 80} duration={500}>
              <AccordionItem
                value={`faq-${i}`}
                className="border border-primary/[0.08] rounded-xl px-6 bg-card"
              >
                <AccordionTrigger className="font-serif text-lg text-accent hover:text-primary py-5 hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed font-light pb-5">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            </ScrollReveal>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
