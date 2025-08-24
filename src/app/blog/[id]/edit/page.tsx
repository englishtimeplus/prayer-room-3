/* eslint-disable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access */
"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useParams, useRouter } from "next/navigation";
import { z } from "zod";
import { api } from "@/trpc/react";
import { Input } from "@/components/ui/input";
import MarkdownEditor from "@/components/markdown-editor";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

const formSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  keywords: z.string().optional(),
  coverImageUrl: z.string().url().optional().or(z.literal("")),
  content: z.string().optional(),
  status: z.enum(["draft", "published"]).default("draft"),
});

type FormState = z.infer<typeof formSchema>;

export default function BlogEditPage() {
  const params = useParams<{ id: string }>();
  const id = Number(params.id);
  const { data: session } = useSession();
  const router = useRouter();

  const { data: post } = api.blog.byId.useQuery(
    { id },
    { enabled: Number.isFinite(id) },
  );
  const utils = api.useUtils();

  const [form, setForm] = useState<FormState>({
    title: "",
    slug: "",
    keywords: "",
    coverImageUrl: "",
    content: "",
    status: "draft",
  });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (post) {
      setForm({
        title: post.title,
        slug: post.slug,
        keywords: post.keywords ?? "",
        coverImageUrl: post.coverImageUrl ?? "",
        content: post.content,
        status: (post.status as "draft" | "published") ?? "draft",
      });
    }
  }, [post]);

  const updateMutation = api.blog.update.useMutation({
    onSuccess: async (row) => {
      await utils.blog.byId.invalidate({ id: row.id });
      await utils.blog.list.invalidate();
      router.push(`/blog/${row.id}/view`);
    },
    onError: (e: unknown) =>
      setError((e as { message?: string } | null)?.message ?? "Error"),
  });
  const deleteMutation = api.blog.delete.useMutation({
    onSuccess: async () => {
      await utils.blog.list.invalidate();
      router.push(`/blog`);
    },
    onError: (e: unknown) =>
      setError((e as { message?: string } | null)?.message ?? "Error"),
  });

  if (session?.user?.role !== "ADMIN") {
    return (
      <div className="container mx-auto px-4 py-6">
        <p>You are not authorized to edit posts.</p>
      </div>
    );
  }

  const handleSubmit = async () => {
    setError(null);
    const parsed = formSchema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid input");
      return;
    }
    await updateMutation.mutateAsync({
      id,
      ...parsed.data,
      content: parsed.data.content ?? "",
    });
  };

  const handleDelete = async () => {
    await deleteMutation.mutateAsync({ id });
  };

  return (
    <div className="container mx-auto max-w-3xl space-y-4 px-4 py-6">
      <h1 className="text-2xl font-semibold">Edit Blog Post</h1>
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
            onChange={(e) => setForm({ ...form, slug: e.target.value })}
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
          <MarkdownEditor
            value={form.content ?? ""}
            onChange={(v) => setForm({ ...form, content: v })}
            placeholder="Write your post in Markdown..."
          />
        </div>
      </div>
      <div className="flex gap-2">
        <Button
          type="button"
          onClick={handleSubmit}
          disabled={updateMutation.isPending}
        >
          {updateMutation.isPending ? "Saving..." : "Save"}
        </Button>
        <Button
          type="button"
          variant="destructive"
          onClick={handleDelete}
          disabled={deleteMutation.isPending}
        >
          {deleteMutation.isPending ? "Deleting..." : "Delete"}
        </Button>
      </div>
    </div>
  );
}
