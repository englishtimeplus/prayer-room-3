import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { MoreHorizontal } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import type { Thread } from "./page";

function StoryRing({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="rounded-full bg-gradient-to-tr from-pink-500 via-purple-500 to-yellow-400 p-[2px]">
      <div className="bg-background rounded-full p-[2px]">
        <Avatar className="h-12 w-12">
          <AvatarImage src={src} alt={alt} />
          <AvatarFallback>IG</AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
}
export default function ChatSidebar({
  threads,
  activeId,
  setActiveId,
  query,
  setQuery,
  filtered,
}: {
  threads: Thread[];
  activeId: string;
  setActiveId: (id: string) => void;
  query: string;
  setQuery: (query: string) => void;
  filtered: Thread[];
}) {
  return (
    <div className="bg-background/60 supports-[backdrop-filter]:bg-background/60 hidden shrink-0 border-r backdrop-blur md:flex md:w-[360px]">
      <div className="flex h-full w-full flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4">
          <div className="text-lg font-semibold">Direct</div>
          <div className="text-muted-foreground text-sm">
            2025년 7월 17일 09:05
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full">
                <MoreHorizontal className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => alert("New message")}>
                New message
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => alert("Create group")}>
                Create group
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => alert("Settings")}>
                Settings
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        {/* Stories */}
        <div className="px-4 pb-2">
          <div className="no-scrollbar flex items-center gap-4 overflow-x-auto py-2">
            {threads.map((t) => (
              <button
                key={`story-${t.id}`}
                className="flex flex-col items-center gap-1 focus:outline-none"
                onClick={() => setActiveId(t.id)}
              >
                {t.story ? (
                  <StoryRing src={t.avatar} alt={t.name} />
                ) : (
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={t.avatar} />
                    <AvatarFallback>{t.name.at(0)}</AvatarFallback>
                  </Avatar>
                )}
                <span className="text-muted-foreground max-w-14 truncate text-[10px]">
                  {t.name}
                </span>
              </button>
            ))}
          </div>
        </div>
        <Separator />
        {/* Search */}
        <div className="p-3">
          <div className="relative">
            <Search className="text-muted-foreground absolute top-1/2 left-2 h-4 w-4 -translate-y-1/2" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              className="pl-8"
            />
          </div>
        </div>
        {/* Thread list */}
        <ScrollArea className="flex-1">
          <div className="p-2">
            {filtered.map((t) => (
              <button
                key={t.id}
                className={`hover:bg-muted/60 flex w-full items-center gap-3 rounded-2xl p-3 transition ${
                  activeId === t.id ? "bg-muted" : ""
                }`}
                onClick={() => setActiveId(t.id)}
              >
                <Avatar className="h-10 w-10">
                  <AvatarImage src={t.avatar} />
                  <AvatarFallback>{t.name.at(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-2">
                    <span className="max-w-[150px] truncate text-sm font-medium">
                      {t.name}
                    </span>
                    {t.unread > 0 && (
                      <Badge className="h-5 rounded-full px-2 py-0">
                        {t.unread}
                      </Badge>
                    )}
                    <span className="text-muted-foreground ml-auto text-xs">
                      {t.time}
                    </span>
                  </div>
                  <div className="text-muted-foreground max-w-[200px] truncate text-xs">
                    {t.last}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
