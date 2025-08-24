import PostView from "@/components/post-view";
import { PostDetail } from "@/components/post-view";
import PostViewComment from "@/components/post-view-comment";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { api } from "@/trpc/server";

async function getPost(id: string): Promise<PostDetail | null> {
  try {
    const post = await api.post.getById.query({ id });
    return post ?? null;
  } catch {
    return null;
  }
}
export default async function PostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!id) {
    notFound();
  }

  const data = await getPost(id);

  if (!data) {
    return <div>게시물을 찾을 수 없습니다.</div>;
  }

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <div className="mx-auto max-w-2xl p-6">
        <PostView data={data} />
        <PostViewComment postId={id} />
      </div>
    </Suspense>
  );
}
