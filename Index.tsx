import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import ImageUpload from "@/components/ImageUpload";
import PredictionResult from "@/components/PredictionResult";

const Index = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [predicting, setPredicting] = useState(false);
  const [result, setResult] = useState<{
    label: string;
    confidence: number;
    description?: string;
    model: string;
  } | null>(null);
  const { toast } = useToast();

  const handleImageSelect = (file: File, previewUrl: string) => {
    setSelectedFile(file);
    setPreview(previewUrl);
    setResult(null);
  };

  const handleClassify = async () => {
    if (!preview) {
      toast({
        title: "No image selected",
        description: "Please upload an image first",
        variant: "destructive",
      });
      return;
    }

    setPredicting(true);
    setResult(null);

    try {
      const { data, error } = await supabase.functions.invoke('classify-image', {
        body: { imageBase64: preview }
      });

      if (error) throw error;

      if (data.error) {
        throw new Error(data.error);
      }

      setResult({
        label: data.label,
        confidence: data.confidence,
        description: data.description,
        model: data.model
      });

      toast({
        title: "Classification complete",
        description: `Identified as: ${data.label}`,
      });
    } catch (error: any) {
      console.error('Classification error:', error);
      toast({
        title: "Classification failed",
        description: error.message || "An error occurred while classifying the image",
        variant: "destructive",
      });
    } finally {
      setPredicting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient">
              AI Image Classification
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Upload any image and let our AI-powered model identify what's in it with confidence scores
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <ImageUpload 
                onImageSelect={handleImageSelect}
                disabled={predicting}
              />
              
              {preview && (
                <Button 
                  onClick={handleClassify}
                  disabled={predicting}
                  className="w-full"
                  size="lg"
                >
                  {predicting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Classifying...
                    </>
                  ) : (
                    "Classify Image"
                  )}
                </Button>
              )}
            </div>

            <div>
              {result && (
                <PredictionResult
                  label={result.label}
                  confidence={result.confidence}
                  description={result.description}
                  model={result.model}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
