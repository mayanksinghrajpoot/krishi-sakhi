'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Sun, Droplets, Wind, Leaf, NotebookText, HeartPulse, Bot, Cloud, Zap, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { weatherData, diaryEntries } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { useLanguage } from '@/context/language-context';

const getWeatherIcon = (condition, size = "w-10 h-10") => {
    switch (condition) {
        case 'Sunny': return <Sun className={`${size} text-yellow-400`} />;
        case 'Cloudy': return <Cloud className={`${size} text-gray-400`} />;
        case 'Rainy': return <Droplets className={`${size} text-blue-400`} />;
        case 'Stormy': return <Zap className={`${size} text-purple-400`} />;
        default: return <Sun className={`${size} text-gray-400`} />;
    }
};

const quickActions = [
    { title: "New Diary Entry", icon: NotebookText, href: "/diary", description: "Record your daily activities." },
    { title: "Scan for Disease", icon: HeartPulse, href: "/disease-detection", description: "Use AI to check crop health." },
    { title: "Get Advice", icon: Bot, href: "/advisory", description: "Ask for personalized guidance." },
    { title: "View Calendar", icon: Calendar, href: "#", description: "Plan your farming schedule." },
]

export default function DashboardPage() {
    const today = new Date();
    const formattedDate = today.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    const { t } = useLanguage();

    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                 <div>
                    <h1 className="text-3xl font-bold tracking-tight">{t('Welcome back, Farmer!')}</h1>
                    <p className="text-muted-foreground">{formattedDate}</p>
                </div>
                 <Button asChild className="shadow-md shadow-primary/20">
                    <Link href="/advisory">Get Daily Advisory <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
            </div>
           
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card className="lg:col-span-2 bg-gradient-to-br from-card to-secondary/30 transition-transform hover:scale-[1.02] hover:shadow-xl">
                    <CardHeader>
                        <CardTitle>Weather Overview</CardTitle>
                        <CardDescription>{weatherData.location}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col sm:flex-row gap-6">
                            <div className="flex items-center gap-4">
                                {getWeatherIcon(weatherData.current.condition, "w-16 h-16")}
                                <div>
                                    <div className="text-5xl font-bold">{weatherData.current.temp}°C</div>
                                    <div className="text-muted-foreground">{weatherData.current.condition}</div>
                                </div>
                            </div>
                            <Separator orientation="vertical" className="h-auto hidden sm:block" />
                            <div className="grid grid-cols-2 gap-4 text-sm flex-1">
                                <div className="flex items-center gap-2"><Droplets className="w-4 h-4 text-muted-foreground" /> <span>Humidity: {weatherData.current.humidity}%</span></div>
                                <div className="flex items-center gap-2"><Wind className="w-4 h-4 text-muted-foreground" /> <span>Wind: {weatherData.current.windSpeed} km/h</span></div>
                            </div>
                        </div>
                        <Separator className="my-4" />
                        <div className="flex justify-between gap-2 overflow-x-auto pb-2">
                           {weatherData.forecast.slice(0, 5).map(day => (
                               <div key={day.date} className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-secondary/50 flex-1 min-w-[60px]">
                                   <div className="font-semibold text-sm">{day.day}</div>
                                   {getWeatherIcon(day.condition, "w-8 h-8")}
                                   <div className="text-sm font-medium">{day.temp}°C</div>
                               </div>
                           ))} 
                        </div>
                    </CardContent>
                </Card>

                <Card className="lg:col-span-2 bg-gradient-to-br from-card to-secondary/30 transition-transform hover:scale-[1.02] hover:shadow-xl">
                    <CardHeader>
                         <CardTitle>Recent Diary Entries</CardTitle>
                         <CardDescription>A look at your recent farm activities.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {diaryEntries.slice(0, 3).map(entry => (
                                <Link href="/diary" key={entry.id} className="flex items-center gap-4 p-2 rounded-lg -m-2 hover:bg-secondary/50">
                                    <Avatar>
                                        <AvatarImage src={entry.author.avatar} alt={entry.author.name} data-ai-hint={entry.author.avatarHint} />
                                        <AvatarFallback>{entry.author.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1">
                                        <p className="font-semibold text-sm">{entry.title}</p>
                                        <p className="text-xs text-muted-foreground">{entry.date}</p>
                                    </div>
                                    <ArrowRight className="w-4 h-4 text-muted-foreground" />
                                </Link>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
            
             <div>
                <h2 className="text-2xl font-bold tracking-tight mb-4">Quick Actions</h2>
                 <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {quickActions.map(action => (
                        <Link href={action.href} key={action.title}>
                            <Card className="h-full transition-transform hover:scale-105 hover:shadow-xl bg-card hover:bg-secondary/20">
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-base font-medium">{action.title}</CardTitle>
                                    <action.icon className="h-5 w-5 text-muted-foreground" />
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-muted-foreground">{action.description}</p>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                 </div>
            </div>
        </div>
    );
}
