'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bot, HeartPulse, LayoutDashboard, Leaf, NotebookText, Settings } from 'lucide-react';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  useSidebar,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { useLanguage } from '@/context/language-context';

const links = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/diary', label: "Farmer's Diary", icon: NotebookText },
  { href: '/disease-detection', label: 'Disease Detection', icon: HeartPulse },
  { href: '/advisory', label: 'Personalized Advisory', icon: Bot },
];

export default function AppSidebar() {
  const pathname = usePathname();
  const { state } = useSidebar();
  const { t } = useLanguage();

  return (
    <Sidebar
      collapsible="icon"
      className="border-r"
    >
      <SidebarHeader className="p-2 h-14 lg:h-[60px] flex items-center">
        <Link href="/dashboard" className="flex items-center gap-2 font-semibold text-lg"
          title="Krishi Sakhi"
        >
          <Leaf className="w-7 h-7" />
          <span className={state === 'collapsed' ? 'hidden' : 'inline'}>Krishi Sakhi</span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {links.map((link) => (
            <SidebarMenuItem key={link.href}>
              <Link href={link.href}>
                <SidebarMenuButton
                  isActive={pathname.startsWith(link.href)}
                  tooltip={t(link.label)}
                >
                  <link.icon className="w-5 h-5" />
                  <span>{t(link.label)}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2">
        <div className="w-full justify-start gap-2 p-2 h-auto flex">
            <Avatar className="h-8 w-8">
                <AvatarImage src="https://picsum.photos/seed/farmer/40/40" alt="Farmer" data-ai-hint="farmer portrait" />
                <AvatarFallback>S</AvatarFallback>
            </Avatar>
            <div className={`flex flex-col items-start ${state === 'collapsed' ? 'hidden' : 'inline'}`}>
                <span className="font-medium text-sm">Sunita Sharma</span>
                <span className="text-xs opacity-70">Farmer</span>
            </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
