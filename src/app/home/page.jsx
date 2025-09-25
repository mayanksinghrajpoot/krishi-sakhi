'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowRight, Bot, HeartPulse, Leaf, NotebookText, UploadCloud, MessageSquare, BarChart, Sun, Cloud, Droplets } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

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
  {
    icon: <div className="flex -space-x-2"><Sun className="w-6 h-6 text-yellow-400" /><Cloud className="w-6 h-6 text-gray-400" /><Droplets className="w-6 h-6 text-blue-400" /></div>,
    title: "Weather Integration",
    description: 'Receive real-time weather updates and forecasts directly in your dashboard. Plan your activities like irrigation and pesticide application with confidence based on accurate weather data.',
    image: 'https://picsum.photos/seed/weather-feature/500/300',
    imageHint: 'weather forecast chart'
  },
];

const howItWorksSteps = [
    {
        icon: <UploadCloud className="w-10 h-10 text-primary" />,
        title: "Step 1: Provide Your Details",
        description: "Sign up and enter basic information about your farm, including location, crop types, and soil conditions."
    },
    {
        icon: <MessageSquare className="w-10 h-10 text-primary" />,
        title: "Step 2: Get Instant Insights",
        description: "Use our AI tools to get personalized advice, detect crop diseases from photos, and log your daily activities."
    },
    {
        icon: <BarChart className="w-10 h-10 text-primary" />,
        title: "Step 3: Boost Your Yield",
        description: "Apply the data-driven recommendations to optimize your farming practices, increase productivity, and secure your harvest."
    }
]

const testimonials = [
    {
        quote: "Krishi Sakhi has changed the way I farm. The disease detection tool saved my tomato crop this season. It's like having an expert in my pocket!",
        name: "Ramesh Kumar",
        location: "Haryana, India",
        avatar: "https://picsum.photos/seed/testimonial1/100/100",
        avatarHint: "smiling indian farmer"
    },
    {
        quote: "The personalized advice is incredibly accurate. I was skeptical at first, but following the irrigation schedule suggested by the app has led to a 20% increase in my yield.",
        name: "Priya Singh",
        location: "Punjab, India",
        avatar: "https://picsum.photos/seed/testimonial2/100/100",
        avatarHint: "happy woman farmer"
    }
]

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
      >
        <div className="container flex h-14 items-center">
          <Link href="/home" className="flex items-center gap-2 font-semibold text-lg">
            <Leaf className="w-7 h-7 text-primary" />
            <span>Krishi Sakhi</span>
          </Link>
          <nav className="ml-auto flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link href="/login">Log In</Link>
            </Button>
            <Button asChild className="shadow-md shadow-primary/20">
              <Link href="/signup">Get Started <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </nav>
        </div>
      </motion.header>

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
                <motion.div 
                    initial="initial"
                    animate="animate"
                    variants={staggerContainer}
                    className="bg-black/50 p-8 rounded-xl backdrop-blur-sm inline-block"
                >
                    <motion.h1 variants={fadeIn} transition={{ duration: 0.5, delay: 0.2 }} className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-white">
                        Your AI Companion for Smart Farming
                    </motion.h1>
                    <motion.p variants={fadeIn} transition={{ duration: 0.5, delay: 0.4 }} className="mt-4 max-w-2xl mx-auto text-lg text-gray-200 md:text-xl">
                        Krishi Sakhi empowers farmers with data-driven insights, disease detection, and personalized advice to boost productivity and secure harvests.
                    </motion.p>
                    <motion.div variants={fadeIn} transition={{ duration: 0.5, delay: 0.6 }} className="mt-8 flex justify-center">
                        <Button size="lg" asChild className="shadow-xl shadow-primary/20">
                        <Link href="/signup">
                            Get Started for Free
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                        </Button>
                    </motion.div>
                </motion.div>
            </div>
        </section>

        {/* Features Section */}
        <section id="features" className="container py-12 md:py-24 lg:py-32">
          <motion.div 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.5 }}
            variants={staggerContainer}
            className="mx-auto max-w-3xl text-center"
          >
            <motion.h2 variants={fadeIn} className="text-3xl font-bold tracking-tight sm:text-4xl">Everything You Need for a Better Harvest</motion.h2>
            <motion.p variants={fadeIn} className="mt-4 text-lg text-muted-foreground">
              From intelligent advice to activity logging, Krishi Sakhi is the all-in-one tool for the modern farmer.
            </motion.p>
          </motion.div>

          <div className="mt-12 space-y-20">
            {features.map((feature, index) => (
              <motion.div 
                key={feature.title} 
                initial="initial"
                whileInView="animate"
                viewport={{ once: true, amount: 0.3 }}
                variants={staggerContainer}
                className={`grid gap-12 md:grid-cols-2 items-center ${index % 2 === 1 ? 'md:grid-flow-col-dense' : ''}`}
              >
                <motion.div variants={fadeIn} className={`space-y-4 ${index % 2 === 1 ? 'md:col-start-2' : ''}`}>
                    <div className="inline-block rounded-lg bg-secondary p-3">
                        {feature.icon}
                    </div>
                    <h3 className="text-2xl font-bold">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                </motion.div>
                <motion.div 
                    variants={fadeIn}
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className={`relative aspect-video rounded-xl overflow-hidden shadow-2xl ${index % 2 === 1 ? 'md:col-start-1' : ''}`}
                >
                    <Image 
                        src={feature.image} 
                        alt={feature.title} 
                        fill
                        className="object-cover"
                        data-ai-hint={feature.imageHint}
                    />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* How It Works Section */}
        <section className="bg-secondary/50 py-12 md:py-24 lg:py-32">
            <div className="container">
                <motion.div 
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true, amount: 0.5 }}
                    variants={staggerContainer}
                    className="mx-auto max-w-3xl text-center"
                >
                    <motion.h2 variants={fadeIn} className="text-3xl font-bold tracking-tight sm:text-4xl">Get Started in 3 Simple Steps</motion.h2>
                    <motion.p variants={fadeIn} className="mt-4 text-lg text-muted-foreground">
                        Transform your farming experience with ease and confidence.
                    </motion.p>
                </motion.div>
                <motion.div 
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={staggerContainer}
                    className="mt-12 grid gap-8 md:grid-cols-3"
                >
                    {howItWorksSteps.map((step, index) => (
                        <motion.div key={index} variants={fadeIn} className="text-center">
                             <div className="flex justify-center mb-4">
                                <div className="rounded-full bg-background p-4 shadow-md">
                                    {step.icon}
                                </div>
                            </div>
                            <h3 className="text-xl font-bold">{step.title}</h3>
                            <p className="mt-2 text-muted-foreground">{step.description}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>

        {/* Testimonials Section */}
        <section className="container py-12 md:py-24 lg:py-32">
            <motion.div 
                initial="initial"
                whileInView="animate"
                viewport={{ once: true, amount: 0.5 }}
                variants={staggerContainer}
                className="mx-auto max-w-3xl text-center"
            >
                <motion.h2 variants={fadeIn} className="text-3xl font-bold tracking-tight sm:text-4xl">From Our Farmers</motion.h2>
                <motion.p variants={fadeIn} className="mt-4 text-lg text-muted-foreground">
                    Don't just take our word for it. Hear what farmers across India are saying about Krishi Sakhi.
                </motion.p>
            </motion.div>
            <motion.div 
                initial="initial"
                whileInView="animate"
                viewport={{ once: true, amount: 0.2 }}
                variants={staggerContainer}
                className="mt-12 grid gap-8 md:grid-cols-2"
            >
                {testimonials.map((testimonial) => (
                    <motion.div key={testimonial.name} variants={fadeIn}>
                        <Card className="h-full bg-gradient-to-br from-card to-secondary/20">
                            <CardContent className="pt-6">
                                <p className="italic">"{testimonial.quote}"</p>
                                <div className="mt-4 flex items-center gap-4">
                                    <Avatar>
                                        <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint={testimonial.avatarHint} />
                                        <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="font-semibold">{testimonial.name}</p>
                                        <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </motion.div>
        </section>
        
        {/* Call to Action Section */}
        <section className="bg-secondary/50">
            <motion.div 
                initial="initial"
                whileInView="animate"
                viewport={{ once: true, amount: 0.5 }}
                variants={staggerContainer}
                className="container py-20 text-center"
            >
                 <motion.h2 variants={fadeIn} className="text-3xl font-bold tracking-tight sm:text-4xl">Ready to Transform Your Farm?</motion.h2>
                 <motion.p variants={fadeIn} className="mt-4 text-lg text-muted-foreground">
                    Join thousands of farmers who are using Krishi Sakhi to make smarter decisions.
                </motion.p>
                <motion.div variants={fadeIn} className="mt-8">
                    <Button size="lg" asChild className="shadow-md shadow-primary/20">
                        <Link href="/signup">Start Your Journey Today</Link>
                    </Button>
                </motion.div>
            </motion.div>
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
