"use client";

import { Button } from "@/components/ui/button";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Share2,
  Heart,
  MessageSquare,
  Save,
  EyeOff,
  Flag,
  MoreHorizontal,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { api } from "@/trpc/react";
import { formatDistanceToNow } from "date-fns";
import type { RouterOutputs } from "@/trpc/react";
import Link from "next/link";

type PostWithDetails = RouterOutputs["post"]["getPostsWithDetails"][0];

export default function TestPage() {
  const { data: posts, isLoading } = api.post.getPostsWithDetails.useQuery();

  if (isLoading) {
    return (
      <div className="mx-4 mt-8 md:mr-8 md:ml-30">
        <div className="animate-pulse">
          {[1, 2, 3].map((i) => (
            <div key={i} className="mb-8">
              <div className="mb-4 h-20 rounded bg-gray-200"></div>
              <div className="mb-2 h-4 rounded bg-gray-200"></div>
              <div className="h-4 w-3/4 rounded bg-gray-200"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!posts || posts.length === 0) {
    return (
      <div className="mx-4 mt-8 md:mr-8 md:ml-30">
        <p className="text-gray-500 dark:text-gray-400">No posts found.</p>
      </div>
    );
  }

  return (
    <div className="mx-4 mt-8 md:mr-8 md:ml-30">
      {posts.map((post: PostWithDetails) => (
        <div key={post.id}>
          {/* Header */}
          <div className="flex items-start justify-between">
            <div>
              <div className="mb-1 flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
                <span className="font-medium">
                  {post.createdBy?.name ?? "Anonymous"}
                </span>
                <span>•</span>
                <span>
                  {formatDistanceToNow(new Date(post.createdAt), {
                    addSuffix: true,
                  })}
                </span>
              </div>
              <h2 className="text-base font-semibold text-gray-900 md:text-lg dark:text-gray-100">
                <Link href={`/post/${post.id}/view`}>
                  {post.name ?? "Untitled Post"}
                </Link>
              </h2>
              {post.content && (
                <Link
                  href={`/post/${post.id}/view`}
                  className="mt-2 line-clamp-3 text-sm text-gray-600 dark:text-gray-300"
                >
                  {post.content}
                </Link>
              )}
            </div>
            {post.images && post.images.length > 0 && (
              <div className="ml-4">
                {post.images.length === 1 ? (
                  <div className="h-16 w-24 rounded-lg">
                    <AspectRatio ratio={16 / 9}>
                      <Image
                        src={post.images[0]}
                        alt="Post image"
                        className="rounded-lg object-cover"
                        fill
                      />
                    </AspectRatio>
                  </div>
                ) : (
                  <ScrollArea className="w-96 rounded-md border whitespace-nowrap">
                    <div className="flex space-x-2 p-2">
                      {post.images
                        .filter((img): img is string => Boolean(img))
                        .map((image, index) => (
                          <div
                            key={index}
                            className="h-16 w-24 flex-shrink-0 rounded-lg"
                          >
                            <AspectRatio ratio={16 / 9}>
                              <Image
                                src={image}
                                alt={`Post image ${index + 1}`}
                                className="rounded-lg object-cover"
                                fill
                              />
                            </AspectRatio>
                          </div>
                        ))}
                    </div>
                  </ScrollArea>
                )}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-300">
            <ActionButton
              icon={<Heart className="h-4 w-4" />}
              label={post.likesCount.toString()}
            />
            <ActionButton
              icon={<MessageSquare className="h-4 w-4" />}
              label={post.commentsCount.toString()}
            />
            <ActionButton
              icon={<Share2 className="h-4 w-4" />}
              label={post.shareCount.toString()}
            />
            <ActionButton icon={<Save className="h-4 w-4" />} label="0" />
            <ActionButton icon={<EyeOff className="h-4 w-4" />} label="0" />
            <ActionButton icon={<Flag className="h-4 w-4" />} label="0" />

            {/* More Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="ml-auto rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <MoreHorizontal className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Billing</DropdownMenuItem>
                <DropdownMenuItem>Team</DropdownMenuItem>
                <DropdownMenuItem>Subscription</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <Separator className="my-4" />
        </div>
      ))}
    </div>
  );
}

function ActionButton({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button className="flex items-center gap-1 rounded-md px-2 py-1 text-gray-600 transition hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-gray-100">
      {icon}
      <span>{label}</span>
    </button>
  );
}
