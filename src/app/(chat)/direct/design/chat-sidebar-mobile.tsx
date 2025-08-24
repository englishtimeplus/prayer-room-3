import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import type { Thread } from "./page";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export default function ChatSidebarMobile({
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
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Plus className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[360px] max-w-[85vw] p-0">
        <SheetHeader className="p-4">
          <SheetTitle>Direct</SheetTitle>
        </SheetHeader>
        <Separator />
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
        <ScrollArea className="h-[70vh]">
          <div className="p-2">
            {filtered.map((t) => (
              <button
                key={`m-${t.id}`}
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
      </SheetContent>
    </Sheet>
  );
}
