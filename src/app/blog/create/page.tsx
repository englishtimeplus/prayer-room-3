/* eslint-disable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access */
"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { api } from "@/trpc/react";
import { Input } from "@/components/ui/input";
import MarkdownEditor2 from "@/components/markdown-editor2";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useDebounce } from "use-debounce";
import { customAlphabet } from "nanoid";

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const formSchema = z.object({
  title: z.string().min(1),
  slug: z
    .string()
    .min(1)
    .regex(/^[a-z0-9-]+$/, "lowercase letters, numbers, hyphens only"),
  keywords: z.string().optional(),
  coverImageUrl: z.string().url().optional().or(z.literal("")),
  content: z.string().optional(),
  status: z.enum(["draft", "published"]).default("draft"),
});

type FormState = z.infer<typeof formSchema>;

export default function BlogCreatePage() {
  const { data: session } = useSession();
  const router = useRouter();

  const [form, setForm] = useState<FormState>({
    title: "",
    slug: "",
    keywords: "",
    coverImageUrl: "",
    content: "",
    status: "draft",
  });
  const [debouncedTitle] = useDebounce(form.title, 500);
  // title이 변경될 때 slug 자동 생성
  useEffect(() => {
    if (debouncedTitle) {
      setForm((prev) =>
        prev.slug
          ? prev
          : {
              ...prev,
              slug: slugify(debouncedTitle),
            },
      );
    }
  }, [debouncedTitle]);

  const [error, setError] = useState<string | null>(null);

  const utils = api.useUtils();
  const createMutation = api.blog.create.useMutation({
    onSuccess: async (row) => {
      await utils.blog.list.invalidate();
      router.push(`/blog/${row.id}/view`);
    },
    onError: (e: unknown) => {
      const message =
        e &&
        typeof e === "object" &&
        "message" in e &&
        typeof (e as { message?: unknown }).message === "string"
          ? (e as { message: string }).message
          : "Error";
      setError(message);
    },
  });
  const assistMutation = api.blog.assist.useMutation();

  if (session?.user?.role !== "ADMIN") {
    return (
      <div className="container mx-auto px-4 py-6">
        <p>You are not authorized to create posts.</p>
      </div>
    );
  }

  const handleSubmit = async () => {
    setError(null);
    const slugBase = slugify(form.slug || form.title);
    const nano = customAlphabet("abcdefghijklmnopqrstuvwxyz0123456789", 10);
    const slug = `${slugBase}-${nano()}`;
    const parsed = formSchema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid input");
      return;
    }
    await createMutation.mutateAsync({
      ...parsed.data,
      slug: slug,
      content: parsed.data.content ?? "",
    });
  };

  const assist = async () => {
    const res = await assistMutation.mutateAsync({
      title: form.title,
      keywords: form.keywords ?? "",
    });
    setForm((f) => ({ ...f, content: res.content }));
  };

  return (
    <div className="container mx-auto max-w-3xl space-y-4 px-4 py-6">
      <h1 className="text-2xl font-semibold">Create Blog Post</h1>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <div className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="slug">Slug</Label>
          <Input
            id="slug"
            value={form.slug}
            onChange={(e) =>
              setForm({ ...form, slug: slugify(e.target.value) })
            }
          />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="keywords">Keywords (comma separated)</Label>
          <Input
            id="keywords"
            value={form.keywords}
            onChange={(e) => setForm({ ...form, keywords: e.target.value })}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="cover">Cover Image URL</Label>
          <Input
            id="cover"
            value={form.coverImageUrl}
            onChange={(e) =>
              setForm({ ...form, coverImageUrl: e.target.value })
            }
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="status">Status</Label>
          <select
            id="status"
            className="bg-background h-9 rounded-md border px-3 text-sm"
            value={form.status}
            onChange={(e) =>
              setForm({
                ...form,
                status: e.target.value === "published" ? "published" : "draft",
              })
            }
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="content">Content (Markdown)</Label>
          <MarkdownEditor2
            value={form.content ?? ""}
            onChange={(e) => setForm({ ...form, content: e })}
          />
        </div>
      </div>
      <div className="flex gap-2">
        <Button
          type="button"
          variant="secondary"
          onClick={assist}
          disabled={assistMutation.isPending}
        >
          {assistMutation.isPending ? "Drafting..." : "AI Assist"}
        </Button>
        <Button
          type="button"
          onClick={handleSubmit}
          disabled={createMutation.isPending}
        >
          {createMutation.isPending ? "Creating..." : "Create"}
        </Button>
      </div>
    </div>
  );
}
