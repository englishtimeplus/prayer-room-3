"use client";

import { ArrowLeft, MoreHorizontal, Flag } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";

function StoryRing({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="bg-background mx-6 flex items-center gap-2 rounded-full p-[2px]">
      <div>
        <Avatar className="h-12 w-12">
          <AvatarImage src={src} alt={alt} />
          <AvatarFallback>IG</AvatarFallback>
        </Avatar>
      </div>
      <div className="flex flex-col">
        <div>Tonu Kim</div>
        <div className="text-muted-foreground max-w-14 truncate text-[10px]">
          @mynameisjason
        </div>
      </div>
    </div>
  );
}
export function ChatHeader() {
  return (
    <header className="bg-background/95 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full border-b backdrop-blur">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ArrowLeft className="h-5 w-5" />
            <StoryRing src="https://github.com/shadcn.png" alt="shadcn" />
          </div>
          <div className="flex items-center gap-2">
            <Flag className="h-5 w-5" />
            <Link href="/direct/design/setting">
              <MoreHorizontal className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
