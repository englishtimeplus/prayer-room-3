"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github.css";
import {
  Save,
  Upload,
  Download,
  Bold,
  Italic,
  Strikethrough,
  Heading1,
  Heading2,
  Quote,
  List,
  ListOrdered,
  Link as LinkIcon,
  Image as ImageIcon,
  Code,
  Table,
  SplitSquareHorizontal,
  Eye,
  Trash2,
  Undo2,
  Redo2,
  Search,
  Copy,
  Heading3,
} from "lucide-react";

// Tailwind + minimal, shadcn-friendly styles
// Drop this file into, e.g., app/(editor)/editor/page.tsx or any client component
// No server actions required

export default function MarkdownEditor2({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const STORAGE_KEY = "markdown-editor-autosave";
  // const [value, setValue] = useState<string>(
  //   "# Hello! Start typing **Markdown** on the left. ✅ - Supports GFM (tables, task lists) - Live preview - Import/Export .md files - Toolbar & shortcuts (Ctrl/Cmd + B/I) - No head-of-line blocking: Unlike TCP where one lost packet blocks all subsequent packets ```javascript // Code blocks are highlighted const example = 'Hello World'; console.log(example); ```",
  // );
  const [split, setSplit] = useState<boolean>(true);
  const [showPreviewOnly, setShowPreviewOnly] = useState<boolean>(false);
  const [search, setSearch] = useState<string>("");
  const [, setHistory] = useState<string[]>([]);
  const [, setRedoStack] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Load autosave
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setValueMarkdown(saved);
  }, []);

  // Autosave (debounced)
  useEffect(() => {
    const t = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, value);
    }, 300);
    return () => clearTimeout(t);
  }, [value]);

  const setValueMarkdown = (next: string) => {
    setHistory((h) => [...h, next].slice(-100));
    setRedoStack([]);
    onChange(next);
  };

  const undo = () => {
    setHistory((h) => {
      if (!h.length) return h;
      const prev = h[h.length - 1]!;
      setRedoStack((rs) => [value, ...rs].slice(0, 100));
      setValueMarkdown(prev);
      return h.slice(0, -1);
    });
  };

  const redo = () => {
    setRedoStack((rs) => {
      if (!rs.length) return rs;
      const next = rs[0]!;
      setHistory((h) => [...h, value].slice(-100));
      setValueMarkdown(next);
      return rs.slice(1);
    });
  };

  // Helpers to modify selection
  const applyWrap = (left: string, right = left) => {
    const ta = textareaRef.current;
    if (!ta) return;
    const start = ta.selectionStart ?? 0;
    const end = ta.selectionEnd ?? 0;
    const before = value.slice(0, start);
    const sel = value.slice(start, end) || "text";
    const after = value.slice(end);
    onChange(before + left + sel + right + after);
    setImmediateCursor(start + left.length, start + left.length + sel.length);
  };

  const insertAtLineStart = (prefix: string) => {
    const ta = textareaRef.current;
    if (!ta) return;
    const start = ta.selectionStart ?? 0;
    const end = ta.selectionEnd ?? 0;
    const before = value.slice(0, start);
    const sel = value.slice(start, end) || "Heading";
    const after = value.slice(end);
    const lineStart = before.lastIndexOf("\n") + 1;
    const newBefore =
      before.slice(0, lineStart) + prefix + before.slice(lineStart);
    onChange(newBefore + sel + after);
    setImmediateCursor(
      lineStart + prefix.length,
      lineStart + prefix.length + sel.length,
    );
  };

  const setImmediateCursor = (s: number, e: number) => {
    requestAnimationFrame(() => {
      const ta = textareaRef.current;
      if (!ta) return;
      ta.focus();
      ta.setSelectionRange(s, e);
    });
  };

  const insertLink = () => {
    const url = prompt("Link URL?") ?? "https://";
    applyWrap("[", `](${url})`);
  };

  const insertImage = async () => {
    const url = prompt("Image URL (or paste a Data URL)?") ?? "https://";
    const alt = prompt("Alt text?") ?? "image";
    const ta = textareaRef.current;
    if (!ta) return;
    const start = ta.selectionStart ?? 0;
    const before = value.slice(0, start);
    const after = value.slice(start);
    onChange(`${before}![${alt}](${url})${after}`);
  };

  const insertTable = () => {
    const table = `\n| Column A | Column B |\n| --- | --- |\n| a | b |\n`;
    onChange(value + table);
  };

  const clearAll = () => {
    if (confirm("Clear the editor?")) {
      setHistory((h) => [...h, value]);
      setValueMarkdown("");
    }
  };

  const triggerImport = () => fileInputRef.current?.click();
  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    onChange(text);
    e.currentTarget.value = "";
  };

  const exportFile = () => {
    const blob = new Blob([value], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `document-${new Date().toISOString().slice(0, 10)}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyAll = async () => {
    await navigator.clipboard.writeText(value);
  };

  // Highlight search in preview (simple)
  const highlighted = useMemo(() => {
    if (!search) return value;
    const esc = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return value.replace(new RegExp(esc, "gi"), (m) => `==${m}==`);
  }, [value, search]);

  return (
    <div className="mx-auto max-w-6xl p-4">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1 rounded-2xl border bg-white p-1 shadow-sm">
          <IconButton title="Import (.md)" onClick={triggerImport}>
            <Upload className="h-4 w-4" />
          </IconButton>
          <input
            ref={fileInputRef}
            type="file"
            accept=".md,.markdown,text/plain"
            onChange={handleImport}
            className="hidden"
          />
          <IconButton title="Export (.md)" onClick={exportFile}>
            <Download className="h-4 w-4" />
          </IconButton>
          <IconButton
            title="Save (local)"
            onClick={() => localStorage.setItem(STORAGE_KEY, value)}
          >
            <Save className="h-4 w-4" />
          </IconButton>
          <div className="mx-2 h-6 w-px bg-gray-200" />
          <IconButton title="Undo" onClick={undo}>
            <Undo2 className="h-4 w-4" />
          </IconButton>
          <IconButton title="Redo" onClick={redo}>
            <Redo2 className="h-4 w-4" />
          </IconButton>
          <div className="mx-2 h-6 w-px bg-gray-200" />
          <IconButton title="Bold (Ctrl/Cmd+B)" onClick={() => applyWrap("**")}>
            <Bold className="h-4 w-4" />
          </IconButton>
          <IconButton
            title="Italic (Ctrl/Cmd+I)"
            onClick={() => applyWrap("*")}
          >
            <Italic className="h-4 w-4" />
          </IconButton>
          <IconButton title="Strike" onClick={() => applyWrap("~~")}>
            <Strikethrough className="h-4 w-4" />
          </IconButton>
          <IconButton title="H1" onClick={() => insertAtLineStart("# ")}>
            <Heading1 className="h-4 w-4" />
          </IconButton>
          <IconButton title="H2" onClick={() => insertAtLineStart("## ")}>
            <Heading2 className="h-4 w-4" />
          </IconButton>
          <IconButton title="H3" onClick={() => insertAtLineStart("### ")}>
            <Heading3 className="h-4 w-4" />
          </IconButton>
          <IconButton title="Quote" onClick={() => insertAtLineStart("> ")}>
            <Quote className="h-4 w-4" />
          </IconButton>
          <IconButton
            title="Bullet List"
            onClick={() => insertAtLineStart("- ")}
          >
            <List className="h-4 w-4" />
          </IconButton>
          <IconButton
            title="Numbered List"
            onClick={() => insertAtLineStart("1. ")}
          >
            <ListOrdered className="h-4 w-4" />
          </IconButton>
          <IconButton title="Inline Code" onClick={() => applyWrap("`")}>
            <Code className="h-4 w-4" />
          </IconButton>
          <IconButton title="Link" onClick={insertLink}>
            <LinkIcon className="h-4 w-4" />
          </IconButton>
          <IconButton title="Image" onClick={insertImage}>
            <ImageIcon className="h-4 w-4" />
          </IconButton>
          <IconButton title="Table" onClick={insertTable}>
            <Table className="h-4 w-4" />
          </IconButton>
          <IconButton title="Copy All" onClick={copyAll}>
            <Copy className="h-4 w-4" />
          </IconButton>
          <div className="mx-2 h-6 w-px bg-gray-200" />
          <IconButton title="Split View" onClick={() => setSplit((s) => !s)}>
            <SplitSquareHorizontal className="h-4 w-4" />
          </IconButton>
          <IconButton
            title="Preview Only"
            onClick={() => setShowPreviewOnly((s) => !s)}
          >
            <Eye className="h-4 w-4" />
          </IconButton>
          <div className="mx-2 h-6 w-px bg-gray-200" />
          <IconButton title="Clear" onClick={clearAll}>
            <Trash2 className="h-4 w-4" />
          </IconButton>
        </div>
      </div>

      <div
        className={`grid gap-4 ${showPreviewOnly ? "grid-cols-1" : split ? "md:grid-cols-2" : "grid-cols-1"} w-full`}
      >
        {!showPreviewOnly && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="overflow-hidden rounded-2xl border bg-white shadow-sm"
          >
            <div className="border-b bg-gray-50 px-4 py-2 text-xs text-gray-500">
              Editor
            </div>
            <textarea
              ref={textareaRef}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              className="min-h-[60vh] w-full resize-none overflow-x-auto bg-white p-4 font-mono text-sm whitespace-nowrap outline-none"
              placeholder="Write your markdown here..."
              onKeyDown={(e) => {
                if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "b") {
                  e.preventDefault();
                  applyWrap("**");
                }
                if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "i") {
                  e.preventDefault();
                  applyWrap("*");
                }
                if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
                  e.preventDefault();
                  if (e.shiftKey) redo();
                  else undo();
                }
              }}
            />
          </motion.div>
        )}

        {!split && !showPreviewOnly ? null : (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="overflow-hidden rounded-2xl border bg-white shadow-sm"
          >
            <div className="border-b bg-gray-50 px-4 py-2 text-xs text-gray-500">
              Preview
            </div>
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
                  li: ({ children, ...props }) => (
                    <li {...props}>{children}</li>
                  ),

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
                {highlighted}
              </ReactMarkdown>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

// // Utility: render children replacing ==...== with <mark>
// function markSearch(children: ReactNode) {
//   if (typeof children !== "string") return children;
//   const parts = children.split(/(==[^=]+==)/g);
//   return parts.map((part, index) =>
//     part.startsWith("==") && part.endsWith("==") ? (
//       <mark key={index}>{part.slice(2, -2)}</mark>
//     ) : (
//       <span key={index}>{part}</span>
//     ),
//   );
// }

function IconButton({
  children,
  onClick,
  title,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  title?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className="inline-flex items-center justify-center rounded-2xl px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-50 active:scale-[.98]"
    >
      {children}
    </button>
  );
}
