"use client";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Textarea } from "@/components/ui/textarea";

import {
  Ellipsis,
  CornerUpLeft,
  Smile,
  Send,
  Copy,
  RotateCcw,
  CheckCheck,
  Check,
  MoreHorizontal,
  ArrowLeft,
  X,
  Reply,
  Search,
  Video,
  Phone,
  Info,
  Image as ImageIcon,
  Paperclip,
  Mic,
  Heart,
  Plus,
} from "lucide-react";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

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

function ChatBubble({
  text,
  time,
  isOwn,
  seen,
  messageId,
  messageReactions,
  setReplyIsShown,
  setReplyMessage,
  setMessageReactions,
  handleReply,
  handleDelete,
}: {
  text: string;
  time: string;
  isOwn?: boolean;
  seen?: boolean;
  messageId: string;
  messageReactions: Record<string, string>;
  setReplyIsShown: React.Dispatch<React.SetStateAction<boolean>>;
  setReplyMessage: React.Dispatch<
    React.SetStateAction<{ from: string; text: string } | null>
  >;
  setMessageReactions: React.Dispatch<
    React.SetStateAction<Record<string, string>>
  >;
  handleReply: (message: { from: string; text: string }) => void;
  handleDelete: (messageId: string) => void;
}) {
  return (
    <div className={`flex ${isOwn ? "justify-end" : "justify-start"}`}>
      <div className={`flex max-w-[75%] flex-col items-end gap-1`}>
        <div className="flex items-center gap-2">
          {isOwn && (
            <DropdownMenu>
              <DropdownMenuTrigger>
                {" "}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 rounded-full opacity-0 transition-opacity group-hover:opacity-100"
                >
                  <MoreHorizontal className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => handleDelete(messageId)}>
                  Delete
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuLabel>Quick Reactions</DropdownMenuLabel>
                <div className="grid grid-cols-5 gap-1 p-2">
                  {chatEmojis.map((item, index) => (
                    <button
                      key={index}
                      className="hover:bg-muted/60 rounded-md p-1 text-sm transition-colors"
                      onClick={() => {
                        setMessageReactions((prev) => ({
                          ...prev,
                          [messageId]: item.emoji,
                        }));
                      }}
                    >
                      {item.emoji}
                    </button>
                  ))}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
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
          {!isOwn && (
            <DropdownMenu>
              <DropdownMenuTrigger>
                {" "}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 rounded-full opacity-0 transition-opacity group-hover:opacity-100"
                >
                  <MoreHorizontal className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem
                  onClick={() => handleReply({ from: "me", text: text })}
                >
                  <Reply className="h-3 w-3" />
                  Reply
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuLabel>Quick Reactions</DropdownMenuLabel>
                <div className="grid grid-cols-5 gap-1 p-2">
                  {chatEmojis.map((item, index) => (
                    <button
                      key={index}
                      className="hover:bg-muted/60 rounded-md p-1 text-sm transition-colors"
                      onClick={() => {
                        setMessageReactions((prev) => ({
                          ...prev,
                          [messageId]: item.emoji,
                        }));
                      }}
                    >
                      {item.emoji}
                    </button>
                  ))}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
        <div
          className={`text-muted-foreground flex items-center gap-1 text-[10px] ${
            isOwn ? "self-end" : "self-start"
          }`}
        >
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
          {messageReactions[messageId] && (
            <div className={`mt-1 flex items-center gap-1 self-start`}>
              <span className="bg-muted/60 rounded-full px-2 py-1 text-xs">
                {messageReactions[messageId]}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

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

export default function ChatBody() {
  const [threads, setThreads] = useState(mockThreads);
  const [activeId, setActiveId] = useState("t1");
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState(initialMessages);
  const [isTyping, setIsTyping] = useState(false);
  const [replyIsShown, setReplyIsShown] = useState(false);
  const [replyMessage, setReplyMessage] = useState<{
    from: string;
    text: string;
  } | null>(null);
  const [reactionPickerOpen, setReactionPickerOpen] = useState<string | null>(
    null,
  );
  const [messageReactions, setMessageReactions] = useState<
    Record<string, string>
  >({});
  const [draft, setDraft] = useState("");
  const [isEmojiPickerOpen, setIsEmojiPickerOpen] = useState(false);

  const viewportRef = useRef<HTMLDivElement | null>(null);

  const activeThread = useMemo(
    () => threads.find((t) => t.id === activeId)!,
    [threads, activeId],
  );
  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return threads.filter(
      (t) =>
        t.name.toLowerCase().includes(q) || t.handle.toLowerCase().includes(q),
    );
  }, [threads, query]);

  useEffect(() => {
    // auto-scroll to bottom on new message
    viewportRef.current?.scrollTo({
      top: viewportRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isTyping]);

  const handleReply = (message: { from: string; text: string }) => {
    setReplyIsShown(true);
    setReplyMessage(message);
  };
  const handleDelete = (messageId: string) => {
    setMessages((prev) => prev.filter((m) => m.id !== messageId));
  };

  const sendMessage = () => {
    console.log("sendMessage");
  };

  return (
    <>
      {/* Messages */}
      <div className="relative flex-1 overflow-hidden">
        <ScrollArea className="h-full" viewportRef={viewportRef}>
          <div className="flex flex-col gap-4 p-4 md:p-6">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`group relative ${m.from === "me" ? "self-end" : "self-start"}`}
              >
                <ChatBubble
                  text={m.text}
                  time={m.time}
                  isOwn={m.from === "me"}
                  seen={m.seen}
                  messageId={m.id}
                  messageReactions={messageReactions}
                  setMessageReactions={setMessageReactions}
                  setReplyIsShown={setReplyIsShown}
                  setReplyMessage={setReplyMessage}
                  handleReply={handleReply}
                  handleDelete={handleDelete}
                />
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

      <footer className="justify-cente flex flex-col p-4">
        {replyIsShown && (
          <Alert variant="default">
            <AlertDescription className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm">
                {replyMessage?.from === "me" ? "You" : "Peer"} :{" "}
                {replyMessage?.text}
              </div>
              <div
                className="cursor-pointer"
                onClick={() => {
                  setReplyIsShown(false);
                  setReplyMessage(null);
                }}
              >
                <X className="h-4 w-4" />
              </div>
            </AlertDescription>
          </Alert>
        )}
        {/* Composer */}
        <div className="bg-background p-3 md:p-4">
          <div className="mx-auto flex items-end gap-2">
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
      </footer>
    </>
  );
}
