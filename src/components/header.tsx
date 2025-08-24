"use client";

import { useState } from "react";
import {
  Search,
  Bell,
  Plus,
  Menu,
  CircleQuestionMark,
  Rss,
  MessageCircleMore,
  User,
  Settings,
  LogOut,
  Moon,
  Sun,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "next-themes";
import { signOut, useSession } from "next-auth/react";
import { HomeIcon, SearchIcon } from "./icons";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Header() {
  const [searchQuery, setSearchQuery] = useState("");
  const { data: session } = useSession();
  const { theme, setTheme } = useTheme();

  const handleLogout = async () => {
    await signOut({ callbackUrl: "/" });
  };

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <header className="bg-background/95 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full border-b backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Left side - Hamburger menu and search */}
        <div className="flex items-center gap-4">
          <Sheet>
            <SheetTrigger asChild>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
                <Image src="/logo.png" alt="logo" width={35} height={35} />
              </div>
            </SheetTrigger>
            <SheetContent side="left" className="w-80">
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <div className="mx-8 mt-16 flex h-full flex-col">
                <ul className="flex flex-col gap-6">
                  <li>
                    <Link
                      href="/"
                      className="flex items-center gap-4 text-2xl font-semibold"
                    >
                      <HomeIcon width="24" height="24" />
                      <span>Home</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/search"
                      className="flex items-center gap-4 text-2xl font-semibold"
                    >
                      <SearchIcon width="24" height="24" />
                      <span>Explore</span>
                    </Link>
                  </li>
                  <li className="border-b border-gray-200"></li>
                  <li>
                    <Link
                      href="/post/create"
                      className="flex items-center gap-4 text-2xl font-semibold"
                    >
                      <Plus width="24" height="24" />
                      <span>Create Post</span>
                    </Link>
                  </li>
                </ul>
                <div className="mt-auto mb-8">
                  <ul className="flex flex-col gap-6">
                    <li>
                      <Link
                        href="/help"
                        className="flex items-center gap-4 text-2xl font-semibold"
                      >
                        <CircleQuestionMark width="24" height="24" />
                        <span>Help</span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/blog"
                        className="flex items-center gap-4 text-2xl font-semibold"
                      >
                        <Rss width="24" height="24" />
                        <span>Blog</span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/about"
                        className="flex items-center gap-4 text-2xl font-semibold"
                      >
                        약관 및 정책
                        <ul>
                          <li>
                            <Link href="/help">help center</Link>
                          </li>
                          <li>
                            <Link href="/terms">Privacy</Link>
                          </li>
                          <li>
                            <Link href="/privacy">Terms</Link>
                          </li>
                          <li>
                            <Link href="/help/contact">Cookies</Link>
                          </li>
                          <li>
                            <Link href="/help/feedback"> </Link>
                          </li>
                        </ul>
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </SheetContent>
          </Sheet>

          <div className="relative hidden md:block">
            <Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
            <Input
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-64 pl-10"
            />
          </div>
        </div>

        {/* Right side - Actions and avatar */}
        <div className="flex items-center">
          <Button variant="ghost" className="mr-4 rounded-full">
            <Plus className="h-14 w-14" />
            <span className="text-lg font-normal md:font-semibold">Create</span>
          </Button>

          <Bell className="mr-4 h-6 w-6 font-semibold" />
          <MessageCircleMore className="mr-4 h-6 w-6 font-semibold" />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="relative h-10 w-10 rounded-full"
              >
                <Avatar>
                  <AvatarImage
                    src={
                      session?.user?.image ?? "https://github.com/shadcn.png"
                    }
                    alt={session?.user?.name ?? "User"}
                  />
                  <AvatarFallback>
                    {session?.user?.name?.charAt(0).toUpperCase() ?? "U"}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm leading-none font-medium">
                    {session?.user?.name ?? "User"}
                  </p>
                  <p className="text-muted-foreground text-xs leading-none">
                    {session?.user?.email ?? "user@example.com"}
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/profile" className="flex items-center">
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/settings" className="flex items-center">
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="flex items-center justify-between">
                <div className="flex items-center">
                  {theme === "dark" ? (
                    <Moon className="mr-2 h-4 w-4" />
                  ) : (
                    <Sun className="mr-2 h-4 w-4" />
                  )}
                  <span>Dark mode</span>
                </div>
                <Switch
                  checked={theme === "dark"}
                  onCheckedChange={toggleTheme}
                />
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
