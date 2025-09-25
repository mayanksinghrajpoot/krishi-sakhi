
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowRight, Bot, HeartPulse, Leaf, NotebookText } from 'lucide-react';

const features = [
  {
    icon: <Bot className="w-10 h-10 text-primary" />,
    title: 'Personalized Advisory',
    description: "Get AI-powered advice tailored to your farm's unique conditions. Our system analyzes your location, crop type, soil, and historical data to provide actionable insights for better yields.",
    image: 'https://picsum.photos/seed/advisory/500/300',
    imageHint: 'farmer using tablet'
  },
  {
    icon: <HeartPulse className="w-10 h-10 text-primary" />,
    title: 'AI Disease Detection',
    description: 'Instantly identify potential crop diseases. Just upload a photo of an affected plant, and our AI model will analyze it to provide a diagnosis and recommend treatment options.',
    image: 'https://picsum.photos/seed/disease-detection/500/300',
    imageHint: 'close-up plant leaf'
  },
  {
    icon: <NotebookText className="w-10 h-10 text-primary" />,
    title: "Farmer's Diary",
    description: 'Keep a detailed digital log of all your farming activities. Record soil preparations, pest scouting, irrigation schedules, and fertilizer applications to track progress and inform future decisions.',
    image: 'https://picsum.photos/seed/diary-entry/500/300',
    imageHint: 'farmer writing notebook'
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <Link href="/" className="flex items-center gap-2 font-semibold text-lg">
            <Leaf className="w-7 h-7 text-primary" />
            <span>Krishi Sakhi</span>
          </Link>
          <nav className="ml-auto flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link href="/dashboard">Log In</Link>
            </Button>
            <Button asChild className="shadow-md shadow-primary/20">
              <Link href="/dashboard">Get Started <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full py-20 lg:py-32">
           <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10"></div>
            <Image
                src="https://picsum.photos/seed/hero-farm/1920/1080"
                alt="Lush green farm"
                fill
                className="object-cover"
                data-ai-hint="green farm landscape"
                priority
            />
            <div className="container relative z-20 text-center text-primary-foreground">
                <div className="bg-black/50 p-8 rounded-xl backdrop-blur-sm inline-block">
                    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-white">
                        Your AI Companion for Smart Farming
                    </h1>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-200 md:text-xl">
                        Krishi Sakhi empowers farmers with data-driven insights, disease detection, and personalized advice to boost productivity and secure harvests.
                    </p>
                    <div className="mt-8 flex justify-center">
                        <Button size="lg" asChild className="shadow-xl shadow-primary/20">
                        <Link href="/dashboard">
                            Go to Dashboard
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </section>

        {/* Features Section */}
        <section id="features" className="container py-12 md:py-24 lg:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Everything You Need for a Better Harvest</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              From intelligent advice to activity logging, Krishi Sakhi is the all-in-one tool for the modern farmer.
            </p>
          </div>

          <div className="mt-12 space-y-20">
            {features.map((feature, index) => (
              <div key={feature.title} className={`grid gap-12 md:grid-cols-2 items-center ${index % 2 === 1 ? 'md:grid-flow-col-dense' : ''}`}>
                <div className={`space-y-4 ${index % 2 === 1 ? 'md:col-start-2' : ''}`}>
                    <div className="inline-block rounded-lg bg-secondary p-3">
                        {feature.icon}
                    </div>
                    <h3 className="text-2xl font-bold">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                </div>
                <div className={`relative aspect-video rounded-xl overflow-hidden shadow-2xl transition-transform hover:scale-105 ${index % 2 === 1 ? 'md:col-start-1' : ''}`}>
                    <Image 
                        src={feature.image} 
                        alt={feature.title} 
                        fill
                        className="object-cover"
                        data-ai-hint={feature.imageHint}
                    />
                </div>
              </div>
            ))}
          </div>
        </section>
        
        {/* Call to Action Section */}
        <section className="bg-secondary/50">
            <div className="container py-20 text-center">
                 <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Ready to Transform Your Farm?</h2>
                 <p className="mt-4 text-lg text-muted-foreground">
                    Join thousands of farmers who are using Krishi Sakhi to make smarter decisions.
                </p>
                <div className="mt-8">
                    <Button size="lg" asChild className="shadow-md shadow-primary/20">
                        <Link href="/dashboard">Start Your Journey Today</Link>
                    </Button>
                </div>
            </div>
        </section>

      </main>

      <footer className="border-t">
        <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
          <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
            <Leaf className="h-6 w-6 text-primary" />
            <p className="text-center text-sm leading-loose md:text-left text-muted-foreground">
              © {new Date().getFullYear()} Krishi Sakhi. All Rights Reserved.
            </p>
          </div>
           <nav className="flex items-center gap-4 text-sm text-muted-foreground">
                <Link href="#features" className="hover:text-foreground">Features</Link>
                <Link href="#" className="hover:text-foreground">Pricing</Link>
                <Link href="#" className="hover:text-foreground">About</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
