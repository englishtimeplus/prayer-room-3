"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Toggle } from "@/components/ui/toggle";
import {
  Bold,
  Italic,
  Strikethrough,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Link as LinkIcon,
  Quote,
  Code,
  Image as ImageIcon,
} from "lucide-react";

type Props = {
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
};

export default function MarkdownEditor({
  value,
  onChange,
  placeholder,
}: Props) {
  const textAreaRef = useRef<HTMLTextAreaElement>(null);
  const [internal, setInternal] = useState(value ?? "");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    setInternal(value ?? "");
  }, [value]);

  const applyWrap = useCallback(
    (prefix: string, suffix?: string) => {
      const textarea = textAreaRef.current;
      if (!textarea) return;
      const start = textarea.selectionStart ?? 0;
      const end = textarea.selectionEnd ?? 0;
      const before = internal.slice(0, start);
      const selected = internal.slice(start, end);
      const after = internal.slice(end);
      const close = suffix ?? prefix;
      const next = `${before}${prefix}${selected}${close}${after}`;
      setInternal(next);
      onChange(next);
      // restore selection roughly inside wrapped text
      const cursor = start + prefix.length + selected.length + close.length;
      requestAnimationFrame(() => {
        textarea.focus();
        textarea.setSelectionRange(cursor, cursor);
      });
    },
    [internal, onChange],
  );

  const insertLinePrefix = useCallback(
    (marker: string) => {
      const textarea = textAreaRef.current;
      if (!textarea) return;
      const start = textarea.selectionStart ?? 0;
      const end = textarea.selectionEnd ?? 0;
      const before = internal.slice(0, start);
      const selected = internal.slice(start, end);
      const after = internal.slice(end);
      const lines = selected.split(/\n/);
      const transformed = lines
        .map((l) => (l.length ? `${marker} ${l}` : marker))
        .join("\n");
      const next = `${before}${transformed}${after}`;
      setInternal(next);
      onChange(next);
      const cursor = start + transformed.length;
      requestAnimationFrame(() => {
        textarea.focus();
        textarea.setSelectionRange(cursor, cursor);
      });
    },
    [internal, onChange],
  );

  const insertLink = useCallback(() => {
    const url = window.prompt("URL", "https://");
    if (!url) return;
    applyWrap("[", `](${url})`);
  }, [applyWrap]);

  const onFileChange = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        setUploading(true);
        const formData = new FormData();
        formData.append("file", file);
        const res = await fetch("/api/blog/upload", {
          method: "POST",
          body: formData,
        });
        type UploadResponse = {
          imageUrl?: string;
          success?: boolean;
          error?: string;
          details?: string;
        };
        const json: unknown = await res.json();
        const data = json as UploadResponse;
        if (!res.ok || !data?.imageUrl) {
          throw new Error(data?.error ?? "Upload failed");
        }
        applyWrap("![", `](${data.imageUrl})`);
      } catch (err) {
        console.error(err);
        window.alert("Image upload failed. Please try again.");
      } finally {
        setUploading(false);
        if (fileInputRef.current) fileInputRef.current.value = "";
      }
    },
    [applyWrap],
  );

  const onInput = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setInternal(e.target.value);
      onChange(e.target.value);
    },
    [onChange],
  );

  const toolbar = useMemo(
    () => (
      <div className="flex flex-wrap items-center gap-1 border-b p-2">
        <Toggle size="sm" onPressedChange={() => applyWrap("**")}>
          <Bold className="h-4 w-4" />
        </Toggle>
        <Toggle size="sm" onPressedChange={() => applyWrap("*")}>
          <Italic className="h-4 w-4" />
        </Toggle>
        <Toggle size="sm" onPressedChange={() => applyWrap("~~")}>
          <Strikethrough className="h-4 w-4" />
        </Toggle>

        <Separator
          orientation="vertical"
          className="h-8 bg-gray-300 dark:bg-gray-600"
        />

        <Button variant="ghost" size="icon" onClick={() => applyWrap("# ", "")}>
          <Heading1 className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => applyWrap("## ", "")}
        >
          <Heading2 className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => applyWrap("### ", "")}
        >
          <Heading3 className="h-4 w-4" />
        </Button>

        <Separator
          orientation="vertical"
          className="h-8 bg-gray-300 dark:bg-gray-600"
        />

        <Button
          variant="ghost"
          size="icon"
          onClick={() => insertLinePrefix("-")}
        >
          <List className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => insertLinePrefix("1.")}
        >
          <ListOrdered className="h-4 w-4" />
        </Button>

        <Separator
          orientation="vertical"
          className="h-8 bg-gray-300 dark:bg-gray-600"
        />

        <Button
          variant="ghost"
          size="icon"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
        >
          <ImageIcon className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" onClick={insertLink}>
          <LinkIcon className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" onClick={() => applyWrap("> ", "")}>
          <Quote className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" onClick={() => applyWrap("`", "`")}>
          <Code className="h-4 w-4" />
        </Button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={onFileChange}
        />
      </div>
    ),
    [applyWrap, insertLinePrefix, insertLink, onFileChange, uploading],
  );

  return (
    <div className="rounded-md">
      {toolbar}
      <textarea
        ref={textAreaRef}
        className="min-h-[300px] w-full resize-y rounded-b-md border-0 p-4 outline-none"
        placeholder={placeholder}
        value={internal}
        onChange={onInput}
      />
    </div>
  );
}
