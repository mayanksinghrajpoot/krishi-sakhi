'use client';
import { Search, Bell } from 'lucide-react';
import {
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import LanguageSwitcher from './language-switcher';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useLanguage } from '@/context/language-context';


const pageTitles = {
  '/dashboard': 'Dashboard',
  '/diary': "Farmer's Diary",
  '/disease-detection': 'Disease Detection',
  '/advisory': 'Personalized Advisory',
}

export default function AppHeader() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const title = pageTitles[pathname] ? t(pageTitles[pathname]) : 'Krishi Sakhi';

  return (
    <header className="flex h-14 items-center gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6 sticky top-0 z-30">
      <SidebarTrigger className="shrink-0 md:hidden" />
      <div className="w-full flex items-center gap-4">
        <h1 className="text-lg font-semibold md:text-xl hidden md:block">{title}</h1>
        <div className="ml-auto flex items-center gap-2 md:gap-4">
          <form className="relative flex-initial">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                  type="search"
                  placeholder="Search..."
                  className="pl-8 sm:w-[300px] md:w-[200px] lg:w-[300px] bg-background"
              />
          </form>
          <LanguageSwitcher />
          <Button variant="ghost" size="icon" className="rounded-full">
              <Bell className="h-5 w-5" />
              <span className="sr-only">Toggle notifications</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
