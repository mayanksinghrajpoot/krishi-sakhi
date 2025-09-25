'use client';
import { useState, useRef, useTransition } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { analyzeImageAction } from '@/lib/actions';
import { Loader2, Upload, X, Bot } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function DiseaseDetectionTool() {
  const [preview, setPreview] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState(null);
  const [isPending, startTransition] = useTransition();
  const fileInputRef = useRef(null);
  const { toast } = useToast();

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      // Limit file size to 5MB
      if (file.size > 5 * 1024 * 1024) {
        toast({
          variant: "destructive",
          title: "Image too large",
          description: "Please select an image smaller than 5MB.",
        });
        return;
      }
      setAnalysis(null);
      setError(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!preview) {
      toast({
        variant: "destructive",
        title: "No Image Selected",
        description: "Please select an image to analyze.",
      });
      return;
    }

    startTransition(async () => {
      setError(null);
      setAnalysis(null);
      const result = await analyzeImageAction({ photoDataUri: preview });
      if (result.success) {
        setAnalysis(result.analysis);
      } else {
        setError(result.error || 'An unknown error occurred.');
        toast({
          variant: "destructive",
          title: "Analysis Failed",
          description: result.error || 'Could not analyze the image.',
        });
      }
    });
  };

  const handleClear = () => {
    setPreview(null);
    setAnalysis(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="flex flex-col gap-4">
        <Card className="flex-1 flex flex-col items-center justify-center border-2 border-dashed hover:border-primary/50 transition-colors duration-300">
            <CardContent className="p-6 text-center">
            {!preview ? (
                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <Upload className="h-12 w-12" />
                    <h3 className="text-xl font-semibold">Upload Crop Image</h3>
                    <p>Click the button below to select an image</p>
                    <Button onClick={() => fileInputRef.current?.click()} className="mt-4 shadow-md shadow-primary/20">
                        Select Image
                    </Button>
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        className="hidden"
                        accept="image/*"
                    />
                </div>
            ) : (
                <div className="relative w-full max-w-sm mx-auto">
                    <Image
                        src={preview}
                        alt="Crop preview"
                        width={400}
                        height={300}
                        className="rounded-md object-contain"
                    />
                    <Button
                        variant="destructive"
                        size="icon"
                        className="absolute top-2 right-2 rounded-full h-8 w-8 shadow-lg"
                        onClick={handleClear}
                    >
                        <X className="h-4 w-4" />
                    </Button>
                </div>
            )}
            </CardContent>
        </Card>
        {preview && (
          <Button onClick={handleAnalyze} disabled={isPending} size="lg" className="shadow-md shadow-primary/20">
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              'Analyze Image'
            )}
          </Button>
        )}
      </div>

      <div className="flex flex-col">
        <h3 className="text-lg font-semibold mb-2">Analysis Result</h3>
        <Card className="flex-1 bg-gradient-to-br from-card to-secondary/20">
          <CardContent className="p-6">
            {isPending && (
              <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                <Bot className="h-12 w-12 text-primary animate-pulse" />
                <p className="mt-4 text-lg font-medium">AI is analyzing your image...</p>
                <p className="text-sm">This may take a moment.</p>
              </div>
            )}
            {error && <p className="text-destructive">{error}</p>}
            {analysis ? (
                <div className="prose prose-sm max-w-none text-foreground">
                    {analysis.split('\n').map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                </div>
            ) : (
                !isPending && <p className="text-muted-foreground">The analysis result will appear here.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
