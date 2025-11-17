-- Create predictions table to store image classification history
CREATE TABLE public.predictions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  image_url TEXT NOT NULL,
  predicted_label TEXT NOT NULL,
  confidence NUMERIC(5,2) NOT NULL,
  model_name TEXT NOT NULL DEFAULT 'gemini-2.5-flash',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.predictions ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anyone to view predictions (public app)
CREATE POLICY "Anyone can view predictions" 
ON public.predictions 
FOR SELECT 
USING (true);

-- Create policy to allow anyone to insert predictions (public app)
CREATE POLICY "Anyone can insert predictions" 
ON public.predictions 
FOR INSERT 
WITH CHECK (true);

-- Create index for faster queries on created_at
CREATE INDEX idx_predictions_created_at ON public.predictions(created_at DESC);