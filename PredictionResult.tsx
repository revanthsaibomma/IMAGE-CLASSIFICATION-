import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Sparkles, TrendingUp } from "lucide-react";

interface PredictionResultProps {
  label: string;
  confidence: number;
  description?: string;
  model: string;
}

const PredictionResult = ({ label, confidence, description, model }: PredictionResultProps) => {
  const getConfidenceColor = () => {
    if (confidence >= 90) return "text-green-500";
    if (confidence >= 70) return "text-blue-500";
    if (confidence >= 50) return "text-yellow-500";
    return "text-red-500";
  };

  const getConfidenceBg = () => {
    if (confidence >= 90) return "bg-green-500";
    if (confidence >= 70) return "bg-blue-500";
    if (confidence >= 50) return "bg-yellow-500";
    return "bg-red-500";
  };

  return (
    <Card className="border-2 shadow-lg animate-in fade-in-50 duration-500">
      <CardHeader>
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Classification Result
          </CardTitle>
        </div>
        <CardDescription className="text-3xl font-bold text-foreground">
          {label}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Confidence Score</span>
            <span className={`text-2xl font-bold ${getConfidenceColor()}`}>
              {confidence.toFixed(1)}%
            </span>
          </div>
          <Progress value={confidence} className="h-2" indicatorClassName={getConfidenceBg()} />
        </div>

        {description && (
          <div className="space-y-2">
            <span className="text-sm font-medium flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Analysis
            </span>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>
        )}

        <div className="flex items-center gap-2 pt-4 border-t">
          <span className="text-xs text-muted-foreground">Powered by</span>
          <Badge variant="outline" className="text-xs">
            {model}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
};

export default PredictionResult;