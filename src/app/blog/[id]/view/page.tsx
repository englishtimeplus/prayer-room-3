import { notFound } from "next/navigation";
import Link from "next/link";
import { api } from "@/trpc/server";
import { Button } from "@/components/ui/button";
import MarkdownIt from "markdown-it";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github.css";
import type { ReactNode } from "react";
import { auth } from "@/server/auth";

export default async function BlogViewPage({
  params,
}: {
  params: { id: string };
}) {
  const id = Number(params.id);
  if (!Number.isFinite(id)) notFound();
  const post = await api.blog.byId({ id });
  if (!post) notFound();

  const session = await auth();

  // const md = new MarkdownIt();
  // const htmlContent = md.render(post.content ?? "");
  const markdownText = post.content ?? "";

  return (
    <div className="container mx-auto max-w-3xl space-y-6 px-4 py-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">{post.title}</h1>
        {session?.user?.role === "ADMIN" && (
          <Link href={`/blog/${post.id}/edit`}>
            <Button variant="secondary">Edit</Button>
          </Link>
        )}
      </div>
      {post.coverImageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={post.coverImageUrl}
          alt={post.title}
          className="w-full rounded-lg"
        />
      ) : null}
      <div className="prose prose-zinc max-w-none p-4 [&>*]:mb-4 [&>*:last-child]:mb-0">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[
            rehypeRaw,
            [rehypeHighlight, { ignoreMissing: true }],
          ]}
          components={{
            // Highlight simple ==text== as <mark>
            p: ({
              _node,
              children,
              ...props
            }: {
              _node?: unknown;
              children?: ReactNode;
            }) => <p {...props}>{children}</p>,
            // Ensure proper heading rendering
            h1: ({ children, ...props }) => (
              <h1 {...props} className="mb-4 text-3xl font-bold">
                {children}
              </h1>
            ),
            h2: ({ children, ...props }) => (
              <h2 {...props} className="mb-3 text-2xl font-bold">
                {children}
              </h2>
            ),
            h3: ({ children, ...props }) => (
              <h3 {...props} className="mb-2 text-xl font-bold">
                {children}
              </h3>
            ),
            // Ensure proper blockquote rendering
            blockquote: ({ children, ...props }) => (
              <blockquote
                {...props}
                className="my-4 border-l-4 border-gray-300 pl-4 italic"
              >
                {children}
              </blockquote>
            ),
            // Ensure proper list rendering
            ul: ({ children, ...props }) => (
              <ul
                {...props}
                className="my-2 ml-6 list-outside list-disc space-x-4"
              >
                {children}
              </ul>
            ),
            ol: ({ children, ...props }) => (
              <ol {...props} className="my-2 flex list-decimal space-x-4">
                {children}
              </ol>
            ),
            // Ensure proper list item rendering
            li: ({ children, ...props }) => <li {...props}>{children}</li>,

            // Ensure proper table rendering
            table: ({ children, ...props }) => (
              <table
                {...props}
                className="my-4 w-full border-collapse border border-gray-300"
              >
                {children}
              </table>
            ),
            th: ({ children, ...props }) => (
              <th
                {...props}
                className="border border-gray-300 bg-gray-100 px-4 py-2 font-semibold"
              >
                {children}
              </th>
            ),
            td: ({ children, ...props }) => (
              <td {...props} className="border border-gray-300 px-4 py-2">
                {children}
              </td>
            ),
            // Ensure proper code block rendering
            code: ({
              inline,
              className,
              children,
              ...props
            }: {
              inline?: boolean;
              className?: string;
              children?: ReactNode;
            } & React.HTMLAttributes<HTMLElement>) => {
              const match = /language-(\w+)/.exec(className ?? "");
              return !inline && match ? (
                <pre className="overflow-x-auto rounded-lg bg-gray-900 p-4">
                  <code className={`language-${match[1]}`} {...props}>
                    {children}
                  </code>
                </pre>
              ) : (
                <code
                  className="rounded bg-gray-100 px-1 py-0.5 font-mono text-sm"
                  {...props}
                >
                  {children}
                </code>
              );
            },
          }}
        >
          {markdownText}
        </ReactMarkdown>
      </div>
    </div>
  );
}
