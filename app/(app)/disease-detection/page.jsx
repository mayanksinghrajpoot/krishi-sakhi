import { DiseaseDetectionTool } from '@/components/disease-detection-tool';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb } from 'lucide-react';

export default function DiseaseDetectionPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">AI Disease Detection</h1>
        <p className="text-muted-foreground">Upload a photo of a crop to get an instant analysis of potential diseases.</p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Disease Analysis Tool</CardTitle>
          <CardDescription>Our AI expert in plant pathology will analyze your image.</CardDescription>
        </CardHeader>
        <CardContent>
          <DiseaseDetectionTool />
        </CardContent>
      </Card>
      <Card className="bg-accent/20 border-accent/50">
        <CardHeader className="flex flex-row items-start gap-4">
            <Lightbulb className="w-8 h-8 text-accent-foreground mt-1" />
            <div>
                <CardTitle className="text-lg">Pro Tip</CardTitle>
                <CardDescription className="text-accent-foreground/80">
                For the best results, take a clear, close-up photo of the affected area (leaf, stem, or fruit) in good natural light.
                </CardDescription>
            </div>
        </CardHeader>
      </Card>
    </div>
  );
}
