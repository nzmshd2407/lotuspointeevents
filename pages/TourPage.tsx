import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const schema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100),
  email: z.string().trim().email("Valid email required").max(255),
  phone: z.string().trim().min(7, "Phone number is required").max(20),
  tourDate: z.string().min(1, "Select a preferred tour date"),
  tourTime: z.string().min(1, "Select a preferred time"),
  eventType: z.string().min(1, "Select an event type"),
  guestCount: z.string().min(1, "Enter guest count"),
  dayType: z.string().min(1, "Select a day type"),
  hoursNeeded: z.string().min(1, "Select hours needed"),
  notes: z.string().max(1000).optional(),
});

type FormData = z.infer<typeof schema>;

const eventTypes = [
  "Corporate Meeting", "Training & Workshop", "Leadership Event",
  "Baby Shower", "Private Celebration", "Networking Event",
  "Pageant / Professional Event", "Other",
];

const tourTimes = [
  "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM",
];
const dayTypes = ["Weekday (Mon–Fri)", "Weekend (Sat–Sun)", "Holiday"];
const hoursOptions = ["1 hour", "2 hours", "3 hours", "4 hours", "5 hours", "6 hours", "7 hours", "8 hours"];

export default function TourPage() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setSubmitting(true);
    setSubmitError("");
    const { error } = await supabase.functions.invoke("send-inquiry", {
      body: { formType: "tour", ...data, website: honeypot },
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
        title="Book a Tour | Lotus Pointe Executive Venue Arlington, TX"
        description="Schedule a private tour of Lotus Pointe Executive Venue in Arlington, TX. See our meeting and event spaces in person before you book."
        path="/tour"
      />
      <Navigation />
      <div className="pt-32 pb-24 px-6">
        <div className="container mx-auto max-w-2xl">
          <div className="text-center mb-16">
            <p className="text-primary tracking-[0.3em] uppercase text-xs font-medium mb-4">Schedule</p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-accent leading-tight">Book a Tour</h1>
            <p className="text-muted-foreground mt-6 text-lg font-light max-w-lg mx-auto leading-relaxed">
              Experience Lotus Pointe in person. Schedule a private tour of our elegant venue.
            </p>
            <div className="w-16 h-[2px] gold-gradient mx-auto mt-8 rounded-full" />
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6 bg-card rounded-3xl p-8 md:p-12 border border-primary/[0.06] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.06)]"
          >
            <div>
              <label htmlFor="tour-name" className={labelClass}>Full Name{req}</label>
              <Input id="tour-name" autoComplete="name" placeholder="Full Name" {...register("name")} className={inputClass} aria-required="true" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "tour-name-error" : undefined} />
              {errors.name && <p id="tour-name-error" className="text-destructive text-xs mt-1.5">{errors.name.message}</p>}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="tour-email" className={labelClass}>Email{req}</label>
                <Input id="tour-email" type="email" autoComplete="email" placeholder="Email" {...register("email")} className={inputClass} aria-required="true" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "tour-email-error" : undefined} />
                {errors.email && <p id="tour-email-error" className="text-destructive text-xs mt-1.5">{errors.email.message}</p>}
              </div>
              <div>
                <label htmlFor="tour-phone" className={labelClass}>Phone{req}</label>
                <Input id="tour-phone" type="tel" autoComplete="tel" placeholder="Phone" {...register("phone")} className={inputClass} aria-required="true" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "tour-phone-error" : undefined} />
                {errors.phone && <p id="tour-phone-error" className="text-destructive text-xs mt-1.5">{errors.phone.message}</p>}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="tour-date" className={labelClass}>Preferred Tour Date{req}</label>
                <Input id="tour-date" type="date" {...register("tourDate")} className={inputClass} aria-required="true" aria-invalid={Boolean(errors.tourDate)} aria-describedby={errors.tourDate ? "tour-date-error" : undefined} />
                {errors.tourDate && <p id="tour-date-error" className="text-destructive text-xs mt-1.5">{errors.tourDate.message}</p>}
              </div>
              <div>
                <label htmlFor="tour-time" className={labelClass}>Preferred Time{req}</label>
                <Select onValueChange={(v) => setValue("tourTime", v)}>
                  <SelectTrigger id="tour-time" className={inputClass} aria-required="true" aria-invalid={Boolean(errors.tourTime)} aria-describedby={errors.tourTime ? "tour-time-error" : undefined}><SelectValue placeholder="Select time" /></SelectTrigger>
                  <SelectContent>{tourTimes.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                </Select>
                {errors.tourTime && <p id="tour-time-error" className="text-destructive text-xs mt-1.5">{errors.tourTime.message}</p>}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="tour-event-type" className={labelClass}>Event Type{req}</label>
                <Select onValueChange={(v) => setValue("eventType", v)}>
                  <SelectTrigger id="tour-event-type" className={inputClass} aria-required="true" aria-invalid={Boolean(errors.eventType)} aria-describedby={errors.eventType ? "tour-event-type-error" : undefined}><SelectValue placeholder="Select event type" /></SelectTrigger>
                  <SelectContent>{eventTypes.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                </Select>
                {errors.eventType && <p id="tour-event-type-error" className="text-destructive text-xs mt-1.5">{errors.eventType.message}</p>}
              </div>
              <div>
                <label htmlFor="tour-guest-count" className={labelClass}>Estimated Guest Count{req}</label>
                <Input id="tour-guest-count" type="number" min={1} placeholder="Guest Count" {...register("guestCount")} className={inputClass} aria-required="true" aria-invalid={Boolean(errors.guestCount)} aria-describedby={errors.guestCount ? "tour-guest-count-error" : undefined} />
                {errors.guestCount && <p id="tour-guest-count-error" className="text-destructive text-xs mt-1.5">{errors.guestCount.message}</p>}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="tour-day-type" className={labelClass}>Event Schedule{req}</label>
                <Select onValueChange={(v) => setValue("dayType", v)}>
                  <SelectTrigger id="tour-day-type" className={inputClass} aria-required="true" aria-invalid={Boolean(errors.dayType)} aria-describedby={errors.dayType ? "tour-day-type-error" : undefined}><SelectValue placeholder="Select schedule" /></SelectTrigger>
                  <SelectContent>{dayTypes.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                </Select>
                {errors.dayType && <p id="tour-day-type-error" className="text-destructive text-xs mt-1.5">{errors.dayType.message}</p>}
              </div>
              <div>
                <label htmlFor="tour-hours" className={labelClass}>Hours Needed{req}</label>
                <Select onValueChange={(v) => setValue("hoursNeeded", v)}>
                  <SelectTrigger id="tour-hours" className={inputClass} aria-required="true" aria-invalid={Boolean(errors.hoursNeeded)} aria-describedby={errors.hoursNeeded ? "tour-hours-error" : undefined}><SelectValue placeholder="Select hours" /></SelectTrigger>
                  <SelectContent>{hoursOptions.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                </Select>
                {errors.hoursNeeded && <p id="tour-hours-error" className="text-destructive text-xs mt-1.5">{errors.hoursNeeded.message}</p>}
              </div>
            </div>
            <div>
              <label htmlFor="tour-notes" className={labelClass}>Notes <span className="text-muted-foreground normal-case tracking-normal">(optional)</span></label>
              <Textarea id="tour-notes" placeholder="Anything else we should know?" {...register("notes")} className="bg-card border-primary/[0.1] focus:border-primary text-sm rounded-xl min-h-[100px]" />
            </div>
            <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
            {submitError && <p role="alert" className="text-destructive text-sm text-center">{submitError}</p>}
            <p className="text-xs text-muted-foreground leading-relaxed text-center">
              The details you share are used only to respond to your inquiry and arrange your tour. See our{" "}
              <Link to="/privacy" className="text-primary underline underline-offset-2">Privacy Policy</Link>.
            </p>
            <Button
              type="submit"
              disabled={submitting}
              className="w-full gold-gradient text-primary-foreground rounded-full h-14 text-sm tracking-[0.2em] uppercase font-medium shadow-[0_8px_30px_-6px_hsl(30_33%_57%/0.4)] hover:opacity-90 transition-all"
            >
              {submitting ? "Submitting..." : "Request Tour"}
            </Button>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
}
