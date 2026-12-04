
-- Venue settings: single-row config table
CREATE TABLE public.venue_settings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  venue_name TEXT NOT NULL DEFAULT 'Lotus Pointe Executive Venue',
  address_line1 TEXT NOT NULL DEFAULT '',
  address_line2 TEXT,
  city TEXT NOT NULL DEFAULT '',
  state TEXT NOT NULL DEFAULT '',
  zip TEXT NOT NULL DEFAULT '',
  phone TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT '',
  website TEXT,
  timezone TEXT NOT NULL DEFAULT 'America/New_York',
  opening_time TEXT NOT NULL DEFAULT '08:00',
  closing_time TEXT NOT NULL DEFAULT '23:00',
  min_booking_hours INTEGER NOT NULL DEFAULT 2,
  max_booking_hours INTEGER NOT NULL DEFAULT 12,
  advance_booking_days INTEGER NOT NULL DEFAULT 3,
  max_advance_months INTEGER NOT NULL DEFAULT 12,
  blackout_dates TEXT[] NOT NULL DEFAULT '{}',
  closed_days INTEGER[] NOT NULL DEFAULT '{}',
  deposit_amount NUMERIC NOT NULL DEFAULT 200,
  cleaning_fee NUMERIC NOT NULL DEFAULT 200,
  deposit_refundable BOOLEAN NOT NULL DEFAULT false,
  cancellation_hours INTEGER NOT NULL DEFAULT 72,
  reschedule_notice_days INTEGER NOT NULL DEFAULT 7,
  accepted_methods TEXT[] NOT NULL DEFAULT '{Cash,Zelle,Venmo,CashApp,Check,"Credit Card","Bank Transfer"}',
  payment_notes TEXT,
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.venue_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can manage settings" ON public.venue_settings
  FOR ALL TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Public can read settings" ON public.venue_settings
  FOR SELECT TO anon
  USING (true);

-- Seed with defaults
INSERT INTO public.venue_settings (
  venue_name, address_line1, city, state, zip, phone, email
) VALUES (
  'Lotus Pointe Executive Venue',
  '',
  '',
  '',
  '',
  '',
  'infor.lotuspointe@gmail.com'
);
