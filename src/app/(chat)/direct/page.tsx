"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Search,
  MoreHorizontal,
  Video,
  Phone,
  Info,
  Image as ImageIcon,
  Smile,
  Paperclip,
  Mic,
  Send,
  Heart,
  Check,
  CheckCheck,
  Plus,
  Copy,
  RotateCcw,
} from "lucide-react";
import { EmojiIcon } from "@/components/icons";

// --- Mock Data ---
const mockThreads = [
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

const initialMessages = [
  {
    id: "m1",
    from: "peer",
    text: "Hey! Did you see the latest mockups?",
    time: "10:02",
    seen: true,
  },
  {
    id: "m2",
    from: "me",
    text: "Yup, looks clean. I love the new header.",
    time: "10:03",
    seen: true,
  },
  {
    id: "m3",
    from: "peer",
    text: "Cool. Can you review spacing on mobile?",
    time: "10:05",
    seen: false,
  },
];

// --- Components ---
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

function ChatBubble({
  text,
  time,
  isOwn,
  seen,
}: {
  text: string;
  time: string;
  isOwn?: boolean;
  seen?: boolean;
}) {
  return (
    <div className={`flex ${isOwn ? "justify-end" : "justify-start"}`}>
      <div
        className={`flex max-w-[75%] flex-col gap-1 ${isOwn ? "items-end" : "items-start"}`}
      >
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 rounded-full opacity-0 transition-opacity group-hover:opacity-100"
              >
                <MoreHorizontal className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align={isOwn ? "end" : "start"}>
              <DropdownMenuItem onClick={() => alert("Reply")}>
                Reply
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => alert("Delete")}>
                Delete
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuLabel>Quick Reactions</DropdownMenuLabel>
              <div className="grid grid-cols-5 gap-1 p-2">
                {chatEmojis.map((item, index) => (
                  <button
                    key={index}
                    className="hover:bg-muted/60 rounded-md p-1 text-sm transition-colors"
                    onClick={() => alert(`Reacted with ${item.emoji}`)}
                  >
                    {item.emoji}
                  </button>
                ))}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className={`group ${
              isOwn ? "bg-primary text-primary-foreground" : "bg-muted"
            } rounded-2xl px-4 py-2 text-sm leading-relaxed shadow-sm`}
          >
            {text}
          </motion.div>
        </div>
        <div className="text-muted-foreground flex items-center gap-1 text-[10px]">
          <span>{time}</span>
          {isOwn && (
            <>
              <span>•</span>
              {seen ? (
                <span className="inline-flex items-center gap-0.5">
                  <CheckCheck className="h-3 w-3" /> Seen
                </span>
              ) : (
                <span className="inline-flex items-center gap-0.5">
                  <Check className="h-3 w-3" /> Sent
                </span>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function TypingDots() {
  return (
    <div className="bg-muted text-muted-foreground inline-flex items-center gap-1 rounded-full px-3 py-2">
      <span className="sr-only">typing…</span>
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.2s]"></span>
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current"></span>
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:0.2s]"></span>
    </div>
  );
}

const emojis = [
  { emoji: "😀", label: "grinning" },
  { emoji: "😃", label: "smiley" },
  { emoji: "😄", label: "smile" },
  { emoji: "😁", label: "grin" },
  { emoji: "😆", label: "laughing" },
  { emoji: "🤣", label: "rofl" },
  { emoji: "😂", label: "joy" },
  { emoji: "🙂", label: "slightly_smiling_face" },
  { emoji: "🙃", label: "upside_down_face" },
  { emoji: "😉", label: "wink" },
  { emoji: "😍", label: "heart_eyes" },
  { emoji: "😘", label: "kissing_heart" },
  { emoji: "🤔", label: "thinking" },
  { emoji: "😎", label: "sunglasses" },
  { emoji: "😭", label: "sob" },
  { emoji: "😠", label: "angry" },
  { emoji: "💀", label: "skull" },
  { emoji: "💩", label: "poop" },
  { emoji: "👻", label: "ghost" },
  { emoji: "👽", label: "alien" },
  { emoji: "🤖", label: "robot" },
  { emoji: "😺", label: "smiley_cat" },
  { emoji: "😻", label: "heart_eyes_cat" },
  { emoji: "😿", label: "crying_cat_face" },
];

const chatEmojis = [
  { emoji: "👍" },
  { emoji: "❤️" },
  { emoji: "😂" },
  { emoji: "🎉" },
  { emoji: "😢" },
  { emoji: "😡" },
  { emoji: "🙏" },
  { emoji: "💯" },
  { emoji: "🤯" },
  { emoji: "🚀" },
  { emoji: "👍", label: "thumbs_up" },
  { emoji: "👎", label: "thumbs_down" },
];

export default function InstagramDMUI() {
  const [threads, setThreads] = useState(mockThreads);
  const [activeId, setActiveId] = useState("t1");
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [query, setQuery] = useState("");
  const [isEmojiPickerOpen, setIsEmojiPickerOpen] = useState(false);
  const [reactionPickerOpen, setReactionPickerOpen] = useState<string | null>(
    null,
  );
  const [messageReactions, setMessageReactions] = useState<
    Record<string, string>
  >({});

  const activeThread = useMemo(
    () => threads.find((t) => t.id === activeId)!,
    [threads, activeId],
  );
  const viewportRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // auto-scroll to bottom on new message
    viewportRef.current?.scrollTo({
      top: viewportRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isTyping]);

  function sendMessage() {
    const content = draft.trim();
    if (!content) return;
    const newMsg = {
      id: `m${Date.now()}`,
      from: "me" as const,
      text: content,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      seen: false,
    };
    setMessages((prev) => [...prev, newMsg]);
    setDraft("");
    // Fake peer typing & reply
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `m${Date.now() + 1}`,
          from: "peer" as const,
          text: "Got it! I'll check.",
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          seen: true,
        },
      ]);
    }, 1000);
  }

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return threads.filter(
      (t) =>
        t.name.toLowerCase().includes(q) || t.handle.toLowerCase().includes(q),
    );
  }, [threads, query]);

  const Sidebar = (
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

  const MobileSidebar = (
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

  return (
    <div className="grid h-[100dvh] w-full grid-rows-[auto_1fr_auto] md:grid-cols-[360px_1fr] md:grid-rows-[1fr]">
      {/* Sidebar (desktop) */}
      {Sidebar}

      {/* Chat Area */}
      <div className="flex h-full flex-col">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b px-4 py-3">
          <div className="flex items-center gap-3">
            {MobileSidebar}
            <Avatar className="h-9 w-9">
              <AvatarImage src={activeThread.avatar} />
              <AvatarFallback>{activeThread.name.at(0)}</AvatarFallback>
            </Avatar>
            <div className="leading-tight">
              <div className="text-sm font-semibold">{activeThread.name}</div>
              <div className="text-muted-foreground text-[11px]">
                Active now
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="rounded-full">
              <Phone className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Video className="h-5 w-5" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Info className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => alert("Mute")}>
                  Mute
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => alert("Block")}>
                  Block
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => alert("Delete chat")}>
                  Delete chat
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Messages */}
        <div className="relative flex-1 overflow-hidden">
          <ScrollArea className="h-full" viewportRef={viewportRef}>
            <div className="flex flex-col gap-4 p-4 md:p-6">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`group relative ${m.from === "me" ? "self-end" : "self-start"}`}
                >
                  {m.from === "me" && (
                    <div className="absolute top-0 right-full z-10 mr-2 flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button className="text-muted-foreground hover:text-foreground rounded p-1 transition-colors">
                            ⋯
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                          <div className="text-muted-foreground border-b px-2 py-1 text-xs">
                            {new Date().toLocaleString("ko-KR", {
                              year: "numeric",
                              month: "numeric",
                              day: "numeric",
                              hour: "numeric",
                              minute: "numeric",
                              hour12: true,
                            })}
                          </div>
                          <DropdownMenuItem onClick={() => alert("전달")}>
                            <Send className="mr-2 h-4 w-4" />
                            전달
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => alert("복사")}>
                            <Copy className="mr-2 h-4 w-4" />
                            복사
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => alert("전송 취소")}
                            className="text-red-600 focus:text-red-600"
                          >
                            <RotateCcw className="mr-2 h-4 w-4" />
                            전송 취소
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                      <button
                        className="text-muted-foreground hover:text-foreground rounded p-1 transition-colors"
                        onClick={() => alert("답장하기")}
                      >
                        ↶
                      </button>
                      <div className="relative">
                        <button
                          className="text-muted-foreground hover:text-foreground rounded p-1 transition-colors"
                          onClick={() =>
                            setReactionPickerOpen(
                              reactionPickerOpen === m.id ? null : m.id,
                            )
                          }
                        >
                          {messageReactions[m.id]
                            ? messageReactions[m.id]
                            : "😊+"}
                        </button>
                        {reactionPickerOpen === m.id && (
                          <div className="bg-background absolute bottom-full left-0 z-20 mb-2 min-w-[200px] rounded-lg border p-2 shadow-lg">
                            <div className="grid grid-cols-5 gap-1">
                              {chatEmojis.map((item, index) => (
                                <button
                                  key={index}
                                  className="hover:bg-muted/60 rounded-md p-1 text-sm transition-colors"
                                  onClick={() => {
                                    setMessageReactions((prev) => ({
                                      ...prev,
                                      [m.id]: item.emoji,
                                    }));
                                    setReactionPickerOpen(null);
                                  }}
                                >
                                  {item.emoji}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                  <ChatBubble
                    text={m.text}
                    time={m.time}
                    isOwn={m.from === "me"}
                    seen={m.seen}
                  />
                  {messageReactions[m.id] && (
                    <div
                      className={`mt-1 flex items-center gap-1 ${m.from === "me" ? "self-end" : "self-start"}`}
                    >
                      <span className="bg-muted/60 rounded-full px-2 py-1 text-xs">
                        {messageReactions[m.id]}
                      </span>
                    </div>
                  )}
                </div>
              ))}

              {/* Typing indicator */}
              <AnimatePresence>
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="px-4"
                  >
                    <TypingDots />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </ScrollArea>
        </div>

        {/* Composer */}
        <div className="border-t p-3 md:p-4">
          <div className="mx-auto flex max-w-3xl items-end gap-2">
            <div className="relative flex-1">
              <Textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Message…"
                className="bg-muted max-h-32 min-h-[44px] resize-none rounded-2xl pr-12 focus-visible:ring-0 focus-visible:ring-offset-0"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
              />
              <div className="absolute top-1/2 right-2 -translate-y-1/2">
                <div className="relative">
                  {/* Trigger Button */}
                  <button
                    className="hover:bg-muted/60 dark:hover:bg-muted/40 rounded-full p-2 transition"
                    onClick={() => setIsEmojiPickerOpen(!isEmojiPickerOpen)}
                  >
                    <Smile className="text-muted-foreground h-5 w-5" />
                  </button>

                  {isEmojiPickerOpen && (
                    <div className="bg-background dark:bg-background/95 dark:border-border absolute right-0 bottom-full mb-2 w-64 rounded-2xl border p-3 shadow-xl dark:shadow-2xl">
                      {/* Header */}
                      <div className="border-border mb-2 flex items-center justify-between border-b pb-2">
                        <span className="text-muted-foreground text-sm font-medium">
                          Emoji
                        </span>
                        <button
                          onClick={() => setIsEmojiPickerOpen(false)}
                          className="text-muted-foreground hover:bg-muted/60 dark:hover:bg-muted/40 rounded-md px-2 py-1 text-xs transition-colors"
                        >
                          ✕
                        </button>
                      </div>

                      {/* Emoji Grid */}
                      <div className="grid max-h-48 grid-cols-6 gap-2">
                        {emojis.map((item, index) => (
                          <button
                            key={index}
                            role="button"
                            aria-label={item.label}
                            className="hover:bg-muted/60 dark:hover:bg-muted/40 focus:ring-ring flex h-10 w-10 items-center justify-center rounded-lg text-xl transition-all duration-200 hover:scale-110 focus:ring-2 focus:outline-none"
                            onClick={() => {
                              setDraft((prev) => prev + item.emoji);
                            }}
                          >
                            {item.emoji}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <Button variant="ghost" onClick={sendMessage}>
              Send
            </Button>
          </div>
          <div className="text-muted-foreground mx-auto flex max-w-3xl items-center justify-between px-1 pt-2 text-[11px]">
            <div className="flex items-center gap-2">
              <Heart className="h-3.5 w-3.5" /> Quick reactions • Press Enter to
              send
            </div>
            <div>End-to-end encrypted</div>
          </div>
        </div>
      </div>
    </div>
  );
}
