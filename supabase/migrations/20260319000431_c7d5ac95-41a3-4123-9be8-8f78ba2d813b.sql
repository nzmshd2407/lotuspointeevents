
CREATE TABLE public.contracts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  inquiry_id uuid REFERENCES public.inquiries(id) ON DELETE CASCADE NOT NULL,
  contract_number text NOT NULL,
  status text NOT NULL DEFAULT 'draft',
  venue_fee numeric NOT NULL DEFAULT 0,
  cleaning_fee numeric NOT NULL DEFAULT 200,
  deposit_amount numeric NOT NULL DEFAULT 200,
  additional_terms text,
  notes text,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  sent_at timestamp with time zone,
  signed_at timestamp with time zone
);

ALTER TABLE public.contracts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can manage contracts" ON public.contracts
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));
