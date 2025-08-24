"use client";

import { useIsMobile } from "@/hooks/use-mobile";
import LeftSidebar from "@/components/left-sidebar";
import Footer from "@/components/footer";
import { Header } from "@/components/header";
import { ChatHeader } from "@/components/header-chat";
import { usePathname } from "next/navigation";

export default function LayoutWrapper() {
  const isMobile = useIsMobile();
  const pathname = usePathname();
  const isDirect = pathname.startsWith("/direct");
  const isFaq = pathname.startsWith("/faq");

  if (isDirect) {
    return <>{isMobile ? <ChatHeader /> : <Header />}</>;
  } else if (isFaq) {
    return <>{isMobile ? <ChatHeader /> : <></>}</>;
  } else {
    return (
      <>
        {isMobile ? <Footer /> : <LeftSidebar />}
        <Header />
      </>
    );
  }
}
