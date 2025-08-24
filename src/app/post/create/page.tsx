"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { api } from "@/trpc/react";
import TiptapEditor from "@/components/tiptap-editor";
import AudioUploader from "@/components/audio-uploader";
import { SheetAudience } from "@/components/sheet-audience";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function CreatePostPage() {
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (!session) {
      router.push("/login");
    }
  }, [session, router]);

  const [title, setTitle] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [content, setContent] = useState("");
  const [audience, setAudience] = useState<"public" | "follower" | "only-me">(
    "follower",
  );

  const createPost = api.post.create.useMutation();

  const handleSubmit = useCallback(async () => {
    setStatus("idle");
    try {
      await createPost.mutateAsync({ name: title.trim() });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }, [createPost, title]);

  const handleAudienceChange = (newAudience: string) => {
    setAudience(newAudience as "public" | "follower" | "only-me");
  };

  return (
    <div className="mx-4 mt-8 md:mr-8 md:ml-30">
      <div className="mb-6">
        <h1 className="mb-2 text-2xl font-bold text-gray-900 dark:text-gray-100">
          Create Prayer
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Share your prayers through text and voice
        </p>
      </div>

      <Tabs defaultValue="editor" className="w-full">
        <TabsList className="mb-6 grid w-full grid-cols-2">
          <TabsTrigger value="editor">Write Prayer</TabsTrigger>
          <TabsTrigger value="audio">Record Audio</TabsTrigger>
        </TabsList>

        <TabsContent value="editor">
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="mb-3">
                  <SheetAudience
                    audience={audience}
                    setAudience={handleAudienceChange}
                  />
                </div>
                <Input
                  placeholder="Prayer title..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="text-base font-semibold"
                />
              </div>
            </div>

            <div className="mb-4">
              <div className="mb-2 text-sm text-gray-600 dark:text-gray-400">
                Who can see your prayer?
              </div>
              <div className="mb-3 text-xs text-gray-500 dark:text-gray-500">
                Your prayer will appear in Feed, on your profile and in search
                results.
              </div>
            </div>

            <div className="space-y-4">
              <TiptapEditor
                content={content}
                onUpdate={(html) => setContent(html)}
              />

              {content && (
                <div className="overflow-x-auto rounded border bg-gray-50 p-3 text-sm whitespace-pre-wrap dark:bg-gray-800">
                  <div className="mb-2 text-xs text-gray-500 dark:text-gray-400">
                    Preview:
                  </div>
                  <div dangerouslySetInnerHTML={{ __html: content }} />
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-4">
              <div className="flex items-center gap-2">
                {status === "success" && (
                  <span className="text-sm text-green-600 dark:text-green-400">
                    Published successfully
                  </span>
                )}
                {status === "error" && (
                  <span className="text-sm text-red-600 dark:text-red-400">
                    Failed to publish
                  </span>
                )}
              </div>
              <Button
                onClick={handleSubmit}
                disabled={createPost.isPending || !title.trim()}
                className="min-w-[100px]"
              >
                {createPost.isPending ? "Publishing..." : "Publish Prayer"}
              </Button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="audio">
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h2 className="mb-2 text-lg font-semibold text-gray-900 dark:text-gray-100">
                  Record Audio Prayer
                </h2>
                <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
                  Record or upload an audio prayer to share with others
                </p>
              </div>
            </div>

            <AudioUploader />
          </div>
        </TabsContent>
      </Tabs>

      <Separator className="my-8" />
    </div>
  );
}
