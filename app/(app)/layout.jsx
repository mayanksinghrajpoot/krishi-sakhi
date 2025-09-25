import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import AppSidebar from '@/components/app-sidebar';
import AppHeader from '@/components/app-header';
import { LanguageProvider } from '@/context/language-context';

export default function AppLayout({
  children,
}) {
  return (
    <LanguageProvider>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset className="bg-background !p-0">
          <AppHeader />
          <main className="p-4 sm:p-6 lg:p-8">{children}</main>
        </SidebarInset>
      </SidebarProvider>
    </LanguageProvider>
  );
}
