// components/MarkdownButton.tsx
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export function MarkdownLinkButton({
  children,
  href = "/faq",
}: {
  children: React.ReactNode;
  href?: string;
}) {
  return (
    <Button asChild className="mt-2">
      <Link href={href}>{children}</Link>
    </Button>
  );
}
