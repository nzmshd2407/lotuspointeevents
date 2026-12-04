
-- Create inquiry type enum
CREATE TYPE public.inquiry_type AS ENUM ('tour', 'quote');

-- Create inquiry status enum
CREATE TYPE public.inquiry_status AS ENUM ('new', 'contacted', 'scheduled', 'quoted', 'booked', 'closed');

-- Create inquiries table
CREATE TABLE public.inquiries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  inquiry_type inquiry_type NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  event_type TEXT,
  event_date TEXT,
  start_time TEXT,
  end_time TEXT,
  tour_date TEXT,
  tour_time TEXT,
  guest_count TEXT,
  setup_style TEXT,
  notes TEXT,
  status inquiry_status NOT NULL DEFAULT 'new',
  internal_notes TEXT
);

-- Enable RLS
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;

-- Public insert policy (anyone can submit an inquiry)
CREATE POLICY "Anyone can submit inquiries"
ON public.inquiries
FOR INSERT
WITH CHECK (true);

-- Only authenticated users can read inquiries (admin)
CREATE POLICY "Authenticated users can view inquiries"
ON public.inquiries
FOR SELECT
TO authenticated
USING (true);

-- Only authenticated users can update inquiries (admin)
CREATE POLICY "Authenticated users can update inquiries"
ON public.inquiries
FOR UPDATE
TO authenticated
USING (true);
