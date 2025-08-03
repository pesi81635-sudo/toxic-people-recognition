-- Create table for anonymous test results
CREATE TABLE public.test_results (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  typ_osobnosti TEXT NOT NULL,
  skore INTEGER NOT NULL,
  slovni_hodnoceni TEXT NOT NULL,
  vek_hodnocene_osoby INTEGER,
  pohlavi_hodnocene_osoby TEXT CHECK (pohlavi_hodnocene_osoby IN ('muž', 'žena')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.test_results ENABLE ROW LEVEL SECURITY;

-- Create policy for inserting anonymous data (no auth required)
CREATE POLICY "Anyone can insert anonymous test results" 
ON public.test_results 
FOR INSERT 
WITH CHECK (true);

-- Create policy for reading data (for potential analytics)
CREATE POLICY "Anyone can read test results" 
ON public.test_results 
FOR SELECT 
USING (true);