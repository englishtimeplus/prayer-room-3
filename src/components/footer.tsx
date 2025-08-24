"use client";

import { useIsMobile } from "@/hooks/use-mobile";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const isMobile = useIsMobile();
  const pathname = usePathname();

  if (!isMobile) return null;

  return (
    <footer className="bg-background border-border fixed right-0 bottom-0 left-0 z-50 border-t">
      <div className="flex items-center justify-around px-4 py-3">
        {/* Home Icon */}
        <Link
          href="/"
          className={`flex flex-col items-center space-y-1 transition-colors ${
            pathname === "/" ? "text-foreground" : "text-muted-foreground"
          }`}
        >
          <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
          </svg>
          <span className="text-xs">Home</span>
        </Link>

        {/* Search Icon */}
        <Link
          href="/search"
          className={`flex flex-col items-center space-y-1 transition-colors ${
            pathname === "/search" ? "text-foreground" : "text-muted-foreground"
          }`}
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <span className="text-xs">Search</span>
        </Link>

        {/* Add/Plus Icon */}
        <Link
          href="/post/create"
          className="bg-primary text-primary-foreground flex flex-col items-center space-y-1 rounded-lg px-4 py-2 transition-colors"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
          <span className="text-xs">Create</span>
        </Link>

        {/* Heart Icon */}
        <Link
          href="/activity"
          className={`flex flex-col items-center space-y-1 transition-colors ${
            pathname === "/activity"
              ? "text-foreground"
              : "text-muted-foreground"
          }`}
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
          <span className="text-xs">Activity</span>
        </Link>

        {/* Profile Icon */}
        <Link
          href="/profile"
          className={`flex flex-col items-center space-y-1 transition-colors ${
            pathname === "/profile"
              ? "text-foreground"
              : "text-muted-foreground"
          }`}
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
          <span className="text-xs">Profile</span>
        </Link>
      </div>
    </footer>
  );
}
