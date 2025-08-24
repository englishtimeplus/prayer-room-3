"use client";

import { useIsMobile } from "@/hooks/use-mobile";
import { useRouter } from "next/navigation";
import { HomeIcon } from "./icons";
import { History, Send } from "lucide-react";

export default function LeftSidebar() {
  const isMobile = useIsMobile();
  const router = useRouter();

  if (isMobile) return null;

  return (
    <>
      <aside className="fixed top-1/2 left-0 z-40 flex w-20 -translate-y-1/2 flex-col items-center space-y-6 py-8">
        <button
          className="hover:bg-accent group rounded-xl p-3 transition-colors"
          onClick={() => router.push("/")}
        >
          <HomeIcon width="24" height="24" />
        </button>
        <button
          className="hover:bg-accent group rounded-xl p-3 transition-colors"
          onClick={() => router.push("/search")}
        >
          <svg
            className="text-muted-foreground group-hover:text-foreground h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </button>
        <button
          className="hover:bg-accent group rounded-xl p-3 transition-colors"
          onClick={() => router.push("/post/create")}
        >
          <svg
            className="text-muted-foreground group-hover:text-foreground h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
            />
          </svg>
        </button>
        <button
          className="hover:bg-accent group rounded-xl p-3 transition-colors"
          onClick={() => router.push("/direct")}
        >
          <Send width="24" height="24" />
        </button>
        <button
          className="hover:bg-accent group rounded-xl p-3 transition-colors"
          onClick={() => router.push("/activity")}
        >
          <svg
            className="text-muted-foreground group-hover:text-foreground h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>
        <button
          className="hover:bg-accent group rounded-xl p-3 transition-colors"
          onClick={() => router.push("/pray")}
        >
          <History width="24" height="24" />
        </button>
        <button
          className="hover:bg-accent group rounded-xl p-3 transition-colors"
          onClick={() => router.push("/profile")}
        >
          <svg
            className="text-muted-foreground group-hover:text-foreground h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
        </button>
      </aside>
    </>
  );
}
