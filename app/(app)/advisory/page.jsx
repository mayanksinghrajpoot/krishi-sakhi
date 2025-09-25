import { AdvisoryForm } from '@/components/advisory-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdvisoryPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Personalized Advisory</h1>
        <p className="text-muted-foreground">
          Get AI-powered advice tailored to your farm's unique conditions.
        </p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Farm Details</CardTitle>
          <CardDescription>
            Provide as much detail as possible for the most accurate advice.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AdvisoryForm />
        </CardContent>
      </Card>
    </div>
  );
}
