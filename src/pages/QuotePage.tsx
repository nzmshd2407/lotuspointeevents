import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate, Link } from "react-router-dom";
import { useState, useMemo } from "react";
import { Clock } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const schema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100),
  email: z.string().trim().email("Valid email required").max(255),
  phone: z.string().trim().min(7, "Phone number is required").max(20),
  eventType: z.string().min(1, "Select an event type"),
  eventDate: z.string().min(1, "Select an event date"),
  startTime: z.string().min(1, "Select start time"),
  endTime: z.string().min(1, "Select end time"),
  guestCount: z.string().min(1, "Enter guest count"),
  setupStyle: z.string().min(1, "Select a setup style"),
  dayType: z.string().min(1, "Select event schedule"),
  notes: z.string().max(1000).optional(),
});

type FormData = z.infer<typeof schema>;

const eventTypes = [
  "Corporate Meeting", "Training & Workshop", "Leadership Event",
  "Baby Shower", "Private Celebration", "Networking Event",
  "Pageant / Professional Event", "Other",
];

const setupStyles = [
  "Classroom", "U-Shape", "Boardroom", "Banquet", "Theater", "Cocktail",
];

const dayTypes = ["Weekday (Mon–Fri)", "Weekend (Sat–Sun)", "Holiday"];

const times = [
  "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM",
  "6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM",
];

export default function QuotePage() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const hoursCount = useMemo(() => {
    if (!startTime || !endTime) return null;
    const parse = (t: string) => {
      const [time, period] = t.split(" ");
      let [h, m] = time.split(":").map(Number);
      if (period === "PM" && h !== 12) h += 12;
      if (period === "AM" && h === 12) h = 0;
      return h + m / 60;
    };
    const diff = parse(endTime) - parse(startTime);
    return diff > 0 ? diff : null;
  }, [startTime, endTime]);

  const onSubmit = async (data: FormData) => {
    setSubmitting(true);
    setSubmitError("");
    const { error } = await supabase.functions.invoke("send-inquiry", {
      body: { formType: "quote", ...data, hoursNeeded: hoursCount ? `${hoursCount} hours` : "", website: honeypot },
    });
    setSubmitting(false);
    if (error) { setSubmitError("Sorry, we couldn't send your request. Please try again or call us at (972) 775-5437."); return; }
    navigate("/thank-you");
  };

  const inputClass = "bg-card border-primary/[0.1] focus:border-primary h-13 text-sm rounded-xl";
  const labelClass = "block text-xs font-medium tracking-[0.12em] uppercase text-accent mb-2";
  const req = <span className="text-destructive" aria-hidden="true"> *</span>;

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Request a Quote | Lotus Pointe Executive Venue Arlington"
        description="Request custom pricing for your event at Lotus Pointe Executive Venue in Arlington, TX. Tell us your date, guest count, and setup needs."
        path="/quote"
      />
      <Navigation />
      <div className="pt-32 pb-24 px-6">
        <div className="container mx-auto max-w-2xl">
          <div className="text-center mb-16">
            <p className="text-primary tracking-[0.3em] uppercase text-xs font-medium mb-4">Inquire</p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-accent leading-tight">Request a Quote</h1>
            <p className="text-muted-foreground mt-6 text-lg font-light max-w-lg mx-auto leading-relaxed">
              Tell us about your event and we'll provide custom pricing tailored to your needs.
            </p>
            <div className="w-16 h-[2px] gold-gradient mx-auto mt-8 rounded-full" />
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6 bg-card rounded-3xl p-8 md:p-12 border border-primary/[0.06] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.06)]"
          >
            <div>
              <label htmlFor="quote-name" className={labelClass}>Full Name{req}</label>
              <Input id="quote-name" autoComplete="name" placeholder="Full Name" {...register("name")} className={inputClass} aria-required="true" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "quote-name-error" : undefined} />
              {errors.name && <p id="quote-name-error" className="text-destructive text-xs mt-1.5">{errors.name.message}</p>}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="quote-email" className={labelClass}>Email{req}</label>
                <Input id="quote-email" type="email" autoComplete="email" placeholder="Email" {...register("email")} className={inputClass} aria-required="true" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "quote-email-error" : undefined} />
                {errors.email && <p id="quote-email-error" className="text-destructive text-xs mt-1.5">{errors.email.message}</p>}
              </div>
              <div>
                <label htmlFor="quote-phone" className={labelClass}>Phone{req}</label>
                <Input id="quote-phone" type="tel" autoComplete="tel" placeholder="Phone" {...register("phone")} className={inputClass} aria-required="true" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "quote-phone-error" : undefined} />
                {errors.phone && <p id="quote-phone-error" className="text-destructive text-xs mt-1.5">{errors.phone.message}</p>}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="quote-event-type" className={labelClass}>Event Type{req}</label>
                <Select onValueChange={(v) => setValue("eventType", v)}>
                  <SelectTrigger id="quote-event-type" className={inputClass} aria-required="true" aria-invalid={Boolean(errors.eventType)} aria-describedby={errors.eventType ? "quote-event-type-error" : undefined}><SelectValue placeholder="Select event type" /></SelectTrigger>
                  <SelectContent>{eventTypes.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                </Select>
                {errors.eventType && <p id="quote-event-type-error" className="text-destructive text-xs mt-1.5">{errors.eventType.message}</p>}
              </div>
              <div>
                <label htmlFor="quote-event-date" className={labelClass}>Event Date{req}</label>
                <Input id="quote-event-date" type="date" {...register("eventDate")} className={inputClass} aria-required="true" aria-invalid={Boolean(errors.eventDate)} aria-describedby={errors.eventDate ? "quote-event-date-error" : undefined} />
                {errors.eventDate && <p id="quote-event-date-error" className="text-destructive text-xs mt-1.5">{errors.eventDate.message}</p>}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="quote-start-time" className={labelClass}>Start Time{req}</label>
                <Select onValueChange={(v) => { setStartTime(v); setValue("startTime", v); }}>
                  <SelectTrigger id="quote-start-time" className={inputClass} aria-required="true" aria-invalid={Boolean(errors.startTime)} aria-describedby={errors.startTime ? "quote-start-time-error" : undefined}><SelectValue placeholder="Select start time" /></SelectTrigger>
                  <SelectContent>{times.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                </Select>
                {errors.startTime && <p id="quote-start-time-error" className="text-destructive text-xs mt-1.5">{errors.startTime.message}</p>}
              </div>
              <div>
                <label htmlFor="quote-end-time" className={labelClass}>End Time{req}</label>
                <Select onValueChange={(v) => { setEndTime(v); setValue("endTime", v); }}>
                  <SelectTrigger id="quote-end-time" className={inputClass} aria-required="true" aria-invalid={Boolean(errors.endTime)} aria-describedby={errors.endTime ? "quote-end-time-error" : undefined}><SelectValue placeholder="Select end time" /></SelectTrigger>
                  <SelectContent>{times.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                </Select>
                {errors.endTime && <p id="quote-end-time-error" className="text-destructive text-xs mt-1.5">{errors.endTime.message}</p>}
              </div>
            </div>
            {hoursCount !== null && (
              <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-primary/[0.05] border border-primary/[0.1]">
                <Clock className="h-4 w-4 text-primary" />
                <span className="text-sm text-accent font-medium">
                  Total Duration: {hoursCount} {hoursCount === 1 ? "hour" : "hours"}
                </span>
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <label htmlFor="quote-guest-count" className={labelClass}>Guest Count{req}</label>
                <Input id="quote-guest-count" type="number" min={1} placeholder="Guest Count" {...register("guestCount")} className={inputClass} aria-required="true" aria-invalid={Boolean(errors.guestCount)} aria-describedby={errors.guestCount ? "quote-guest-count-error" : undefined} />
                {errors.guestCount && <p id="quote-guest-count-error" className="text-destructive text-xs mt-1.5">{errors.guestCount.message}</p>}
              </div>
              <div>
                <label htmlFor="quote-setup-style" className={labelClass}>Setup Style{req}</label>
                <Select onValueChange={(v) => setValue("setupStyle", v)}>
                  <SelectTrigger id="quote-setup-style" className={inputClass} aria-required="true" aria-invalid={Boolean(errors.setupStyle)} aria-describedby={errors.setupStyle ? "quote-setup-style-error" : undefined}><SelectValue placeholder="Select setup" /></SelectTrigger>
                  <SelectContent>{setupStyles.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
                </Select>
                {errors.setupStyle && <p id="quote-setup-style-error" className="text-destructive text-xs mt-1.5">{errors.setupStyle.message}</p>}
              </div>
              <div>
                <label htmlFor="quote-day-type" className={labelClass}>Event Schedule{req}</label>
                <Select onValueChange={(v) => setValue("dayType", v)}>
                  <SelectTrigger id="quote-day-type" className={inputClass} aria-required="true" aria-invalid={Boolean(errors.dayType)} aria-describedby={errors.dayType ? "quote-day-type-error" : undefined}><SelectValue placeholder="Select schedule" /></SelectTrigger>
                  <SelectContent>{dayTypes.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                </Select>
                {errors.dayType && <p id="quote-day-type-error" className="text-destructive text-xs mt-1.5">{errors.dayType.message}</p>}
              </div>
            </div>
            <div>
              <label htmlFor="quote-notes" className={labelClass}>Additional Notes <span className="text-muted-foreground normal-case tracking-normal">(optional)</span></label>
              <Textarea id="quote-notes" placeholder="Anything else we should know?" {...register("notes")} className="bg-card border-primary/[0.1] focus:border-primary text-sm rounded-xl min-h-[100px]" />
            </div>
            <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
            {submitError && <p role="alert" className="text-destructive text-sm text-center">{submitError}</p>}
            <p className="text-xs text-muted-foreground leading-relaxed text-center">
              The details you share are used only to respond to your inquiry and plan your event. See our{" "}
              <Link to="/privacy" className="text-primary underline underline-offset-2">Privacy Policy</Link>.
            </p>
            <Button
              type="submit"
              disabled={submitting}
              className="w-full gold-gradient text-primary-foreground rounded-full h-14 text-sm tracking-[0.2em] uppercase font-medium shadow-[0_8px_30px_-6px_hsl(30_33%_57%/0.4)] hover:opacity-90 transition-all"
            >
              {submitting ? "Submitting..." : "Request Quote"}
            </Button>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
}
