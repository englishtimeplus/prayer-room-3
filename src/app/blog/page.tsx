"use client";

import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { api } from "@/trpc/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import Image from "next/image";
import MarkdownIt from "markdown-it";

export default function BlogPage() {
  const md = new MarkdownIt({ html: false, linkify: true, breaks: true });
  const { data: session } = useSession();

  const searchParams = useSearchParams();
  const router = useRouter();
  const view = (searchParams.get("view") ?? "list") as "list" | "album";
  const { data } = api.blog.list.useQuery({
    limit: 50,
    sort: "new",
    status: session?.user?.role === "ADMIN" ? undefined : "published",
  });

  const setView = (next: "list" | "album") => {
    const sp = new URLSearchParams(searchParams.toString());
    sp.set("view", next);
    router.push(`/blog?${sp.toString()}`);
  };

  return (
    <div className="container mx-auto space-y-8 px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Blog</h1>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant={view === "list" ? "default" : "secondary"}
            onClick={() => setView("list")}
          >
            List
          </Button>
          <Button
            size="sm"
            variant={view === "album" ? "default" : "secondary"}
            onClick={() => setView("album")}
          >
            Album
          </Button>
          {session?.user?.role === "ADMIN" && (
            <Link href="/blog/create">
              <Button size="sm">+ Create</Button>
            </Link>
          )}
        </div>
      </div>

      {/* List View */}
      {view === "list" ? (
        <div className="space-y-6">
          {data?.items.map((p) => (
            <Card
              key={p.id}
              className="overflow-hidden border transition hover:shadow-md"
            >
              <div className="flex gap-4 p-4">
                {p.coverImageUrl && (
                  <Image
                    src={p.coverImageUrl}
                    alt={p.title}
                    width={160}
                    height={100}
                    className="h-28 w-40 flex-shrink-0 rounded-lg object-cover"
                  />
                )}
                <div className="flex flex-1 flex-col justify-between">
                  <CardHeader className="p-0">
                    <div className="flex items-center gap-2">
                      <CardTitle className="line-clamp-2 text-lg font-semibold">
                        <Link
                          href={`/blog/${p.id}/view`}
                          className="hover:underline"
                        >
                          {p.title}
                        </Link>
                      </CardTitle>
                      {session?.user?.role === "ADMIN" &&
                        p.status === "draft" && (
                          <span className="inline-flex items-center rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-medium text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300">
                            Draft
                          </span>
                        )}
                    </div>
                  </CardHeader>
                  <CardContent className="p-0 pt-2">
                    <article
                      className="prose prose-sm dark:prose-invert text-muted-foreground line-clamp-3 max-w-none"
                      dangerouslySetInnerHTML={{
                        __html: md.render(p.content ?? ""),
                      }}
                    />
                  </CardContent>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        /* Album View */
        <div
          className={cn(
            "grid gap-6",
            "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
          )}
        >
          {data?.items.map((p) => (
            <Link key={p.id} href={`/blog/${p.id}/view`}>
              <Card className="group overflow-hidden transition hover:shadow-lg">
                {p.coverImageUrl ? (
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <Image
                      src={p.coverImageUrl}
                      alt={p.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <div className="bg-muted aspect-[16/9] w-full" />
                )}
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <CardTitle className="line-clamp-2 text-base font-semibold">
                      {p.title}
                    </CardTitle>
                    {session?.user?.role === "ADMIN" &&
                      p.status === "draft" && (
                        <span className="inline-flex items-center rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-medium text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300">
                          Draft
                        </span>
                      )}
                  </div>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
