"use client";
import ChatBody from "./chat-body";
import ChatSidebar from "./chat-sidebar";
import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import ChatSidebarMobile from "./chat-sidebar-mobile";
import { useIsMobile } from "@/hooks/use-mobile";

export interface Thread {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  last: string;
  unread: number;
  time: string;
  story: boolean;
}
const mockThreads: Thread[] = [
  {
    id: "t1",
    name: "Jenny Kim",
    handle: "@jenny.k",
    avatar: "https://i.pravatar.cc/100?img=1",
    last: "Let's meet at 5?",
    unread: 2,
    time: "2m",
    story: true,
  },
  {
    id: "t2",
    name: "Design Squad",
    handle: "@design-squad",
    avatar: "https://i.pravatar.cc/100?img=12",
    last: "Pushed the new PR",
    unread: 0,
    time: "1h",
    story: false,
  },
  {
    id: "t3",
    name: "Leo Park",
    handle: "@leopark",
    avatar: "https://i.pravatar.cc/100?img=5",
    last: "🔥",
    unread: 0,
    time: "Yesterday",
    story: true,
  },
];

export default function ChatPage() {
  const [threads, setThreads] = useState(mockThreads);
  const [activeId, setActiveId] = useState("t1");
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState(threads);
  const isMobile = useIsMobile();

  return (
    <div className="flex h-screen">
      {isMobile ? (
        <ChatSidebarMobile
          threads={mockThreads}
          activeId={activeId}
          setActiveId={setActiveId}
          query={query}
          setQuery={setQuery}
          filtered={filtered}
        />
      ) : (
        <ChatSidebar
          threads={mockThreads}
          activeId={activeId}
          setActiveId={setActiveId}
          query={query}
          setQuery={setQuery}
          filtered={filtered}
        />
      )}
      <ChatBody />
    </div>
  );
}
