"use client";

import { ChatHeader } from "@/components/header-chat";
import { useIsMobile } from "@/hooks/use-mobile";

export function MobileHeaderWrapper() {
  const isMobile = useIsMobile();

  if (!isMobile) return null;

  return <ChatHeader />;
}
