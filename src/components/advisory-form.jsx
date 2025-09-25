'use client';
import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { getAdvisoryAction, getSuggestionAction, translateTextAction } from '@/lib/actions';
import { Loader2, Wand2, Languages, Bot } from 'lucide-react';
import { diaryEntries, crops, soilTypes } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  location: z.string().min(2, { message: 'Location is required.' }),
  cropType: z.string().min(2, { message: 'Crop type is required.' }),
  farmSize: z.string().min(1, { message: 'Farm size is required.' }),
  soilType: z.string().min(2, { message: 'Soil type is required.' }),
  specificConcerns: z.string().optional(),
});


export function AdvisoryForm() {
  const [isAdvisoryPending, startAdvisoryTransition] = useTransition();
  const [isSuggestionPending, startSuggestionTransition] = useTransition();
  const [isTranslatePending, startTranslateTransition] = useTransition();
  const [advice, setAdvice] = useState(null);
  const { toast } = useToast();

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      location: '',
      cropType: '',
      farmSize: '',
      soilType: '',
      specificConcerns: '',
    },
  });

  const onSubmit = (data) => {
    startAdvisoryTransition(async () => {
      setAdvice(null);
      const historicalData = JSON.stringify(diaryEntries.slice(0, 2), null, 2);
      const result = await getAdvisoryAction({ ...data, historicalData });
      if (result.success) {
        setAdvice(result.advice);
      } else {
        toast({
          variant: "destructive",
          title: "Error",
          description: result.error || 'Failed to get advisory.',
        });
      }
    });
  };

  const handleSuggest = () => {
    const { location, cropType } = form.getValues();
    if (!location || !cropType) {
        toast({
            variant: "destructive",
            title: "Missing Information",
            description: "Please provide a location and crop type to get suggestions.",
        });
        return;
    }
    startSuggestionTransition(async () => {
        const historicalData = JSON.stringify(diaryEntries.slice(0, 2), null, 2);
        const result = await getSuggestionAction({ 
            location, 
            crop: cropType, 
            historicalData,
            minimumRequiredInfo: `Location: ${location}, Crop: ${cropType}`,
        });
        if (result.success && result.suggestion) {
            form.setValue('specificConcerns', result.suggestion, { shouldValidate: true });
            toast({ title: "Suggestion applied!", description: "AI has filled in some details for you." });
        } else {
            toast({ variant: "destructive", title: "Error", description: result.error || 'Failed to get suggestion.' });
        }
    });
  };

  const handleTranslate = () => {
    const concerns = form.getValues('specificConcerns');
    if (!concerns) {
      toast({ variant: "destructive", title: "No text to translate", description: "Please enter your concerns first." });
      return;
    }
    startTranslateTransition(async () => {
      const result = await translateTextAction({ text: concerns });
      if (result.success && result.translatedText) {
        form.setValue('specificConcerns', result.translatedText, { shouldValidate: true });
        toast({ title: "Text translated", description: "Your message has been translated to English." });
      } else {
        toast({ variant: "destructive", title: "Error", description: result.error || 'Failed to translate text.' });
      }
    });
  };

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Location</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Bhopal, Madhya Pradesh" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="farmSize"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Farm Size (in acres)</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., 10" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="cropType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Crop Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger><SelectValue placeholder="Select a crop" /></SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {crops.map(crop => <SelectItem key={crop} value={crop}>{crop}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="soilType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Soil Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger><SelectValue placeholder="Select a soil type" /></SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {soilTypes.map(soil => <SelectItem key={soil} value={soil}>{soil}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="specificConcerns"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Specific Concerns or Questions</FormLabel>
                <FormControl>
                  <Textarea placeholder="Describe any issues, questions, or observations..." {...field} rows={5} />
                </FormControl>
                <div className="text-sm text-muted-foreground flex items-center justify-between pt-1">
                  <span>Enter your concerns in any language.</span>
                  <div className="flex gap-2">
                    <Button type="button" variant="ghost" size="sm" onClick={handleTranslate} disabled={isTranslatePending}>
                      {isTranslatePending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Languages className="h-4 w-4" />}
                      <span className="ml-2 hidden sm:inline">Translate</span>
                    </Button>
                    <Button type="button" variant="ghost" size="sm" onClick={handleSuggest} disabled={isSuggestionPending}>
                      {isSuggestionPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}
                      <span className="ml-2 hidden sm:inline">Suggest with AI</span>
                    </Button>
                  </div>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" size="lg" disabled={isAdvisoryPending} className="w-full sm:w-auto shadow-md shadow-primary/20">
            {isAdvisoryPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Getting Advice...
              </>
            ) : 'Get Personalized Advice'}
          </Button>
        </form>
      </Form>

      <div className="flex flex-col">
        <h3 className="text-lg font-semibold mb-2">AI-Powered Advisory</h3>
        <Card className="flex-1 bg-gradient-to-br from-card to-secondary/20">
          <CardContent className="p-6">
            {(isAdvisoryPending) && (
              <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                <Bot className="h-12 w-12 text-primary animate-pulse" />
                <p className="mt-4 text-lg font-medium">Generating your personalized advice...</p>
                <p className="text-sm">This may take a moment.</p>
              </div>
            )}
            {advice ? (
                 <div className="prose prose-sm max-w-none text-foreground">
                    {advice.split('\n').map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                </div>
            ) : (
                !isAdvisoryPending && <p className="text-muted-foreground">Your tailored advice will appear here.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
