import type { MDXComponents } from "mdx/types";
import Image, { type ImageProps } from "next/image";
import { MarkdownThumb } from "@/components/markdown/markdown-thumb";
import { MarkdownLinkButton } from "@/components/markdown/markdown-link-button";

// 공통 Tailwind 스타일 (필요에 따라 커스터마이징)
const baseHeading = "mt-6 mb-2 font-bold tracking-tight";
const baseText = "leading-relaxed text-gray-800";
const baseList = "list-disc list-inside space-y-1";
const baseCode =
  "rounded bg-gray-100 px-2 py-1 font-mono text-sm text-gray-800";
const basePre = "overflow-x-auto rounded-lg bg-black p-4 text-sm text-gray-100";

// Markdown → MDX 변환 태그 매핑
const components: MDXComponents = {
  h1: ({ children }) => (
    <h1 className={`${baseHeading} text-4xl`}>{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className={`${baseHeading} text-3xl`}>{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className={`${baseHeading} text-2xl`}>{children}</h3>
  ),
  h4: ({ children }) => (
    <h4 className={`${baseHeading} text-xl`}>{children}</h4>
  ),
  h5: ({ children }) => (
    <h5 className={`${baseHeading} text-lg`}>{children}</h5>
  ),
  h6: ({ children }) => (
    <h6 className={`${baseHeading} text-base`}>{children}</h6>
  ),
  p: ({ children }) => <p className={`${baseText} my-3`}>{children}</p>,
  a: ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a
      href={href}
      className="text-blue-600 underline underline-offset-2 hover:text-blue-800"
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  ),
  ul: ({ children }) => <ul className={`${baseList} pl-6`}>{children}</ul>,
  ol: ({ children }) => (
    <ol className="list-inside list-decimal space-y-1 pl-6">{children}</ol>
  ),
  li: ({ children }) => <li className="leading-snug">{children}</li>,
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-gray-400 pl-4 text-gray-600 italic">
      {children}
    </blockquote>
  ),
  code: ({ children }) => <code className={baseCode}>{children}</code>,
  pre: ({ children }) => <pre className={basePre}>{children}</pre>,
  inlineCode: ({ children }) => (
    <code className="rounded bg-gray-200 px-1 py-0.5 font-mono text-sm">
      {children}
    </code>
  ),
  hr: () => <hr className="my-6 border-gray-300" />,
  table: ({ children }) => (
    <div className="my-4 overflow-x-auto">
      <table className="w-full border-collapse border border-gray-300 text-sm">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => <thead className="bg-gray-100">{children}</thead>,
  tbody: ({ children }) => <tbody>{children}</tbody>,
  tr: ({ children }) => <tr className="border-b">{children}</tr>,
  th: ({ children }) => (
    <th className="border border-gray-300 px-3 py-2 text-left font-semibold">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="border border-gray-300 px-3 py-2">{children}</td>
  ),
  strong: ({ children }) => <strong className="font-bold">{children}</strong>,
  em: ({ children }) => <em className="italic">{children}</em>,
  img: (props) => (
    <Image
      sizes="100vw"
      style={{ width: "100%", height: "auto" }}
      {...(props as ImageProps)}
      alt={(props as ImageProps).alt || ""}
    />
  ),
  MarkdownThumb,
  MarkdownLinkButton,
} satisfies MDXComponents;

// Export → MDX provider에서 사용
export function useMDXComponents(): MDXComponents {
  return components;
}
