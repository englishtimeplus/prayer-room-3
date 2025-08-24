"use client"; // react-markdown과 같은 라이브러리는 클라이언트 측에서 렌더링되어야 합니다.

import React, { useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github.css";

export default function HomePage() {
  // 예제 마크다운 (코드 블록, 테이블 등 추가)
  const markdownText = `
# 제목 1
## 제목 2
- 리스트 1
- 리스트 2

**굵게**

![Sample Image](https://picsum.photos/id/237/500/300)

---

### 코드 블록 예제

\`\`\`javascript
import React from 'react';

function Greeting({ name }) {
  return <h1>Hello, {name}!</h1>;
}

export default Greeting;
\`\`\`

### 테이블 예제

| Framework | Language   | Website          |
|-----------|------------|------------------|
| Next.js   | TypeScript | nextjs.org       |
| SvelteKit | TypeScript | svelte.dev       |
| Nuxt      | TypeScript | nuxt.com         |

> 이것은 인용구입니다. Tailwind Typography 플러그인이 자동으로 스타일을 적용해줍니다.
`;

  return (
    <main className="ml-0 min-h-screen bg-gray-100 p-4 sm:p-8 md:ml-24">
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
    </main>
  );
}
