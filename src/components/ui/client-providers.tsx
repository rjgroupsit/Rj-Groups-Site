"use client";

import { ScrollToTop } from "@/components/ui/scroll-to-top";
import { NotificationProvider } from "@/components/ui/notification";
import WhatsAppFloatingButton from "@/components/ui/WhatsAppFloatingButton";

export function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <NotificationProvider>
      {children}
      <ScrollToTop />
      <WhatsAppFloatingButton />
    </NotificationProvider>
  );
}