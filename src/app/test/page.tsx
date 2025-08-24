"use client";

import { AppSidebar } from "@/components/sidebar/app-sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { useState, useEffect } from "react";
import Content from "@/markdown/welcome.mdx";

export default function GettingStartedPage() {
  const [currentContent, setCurrentContent] = useState<"welcome" | "contact">(
    "welcome",
  );

  useEffect(() => {
    const handleContentChange = (event: CustomEvent<"welcome" | "contact">) => {
      setCurrentContent(event.detail);
    };

    window.addEventListener(
      "changeContent",
      handleContentChange as EventListener,
    );

    return () => {
      window.removeEventListener(
        "changeContent",
        handleContentChange as EventListener,
      );
    };
  }, []);

  const renderContent = () => {
    switch (currentContent) {
      case "welcome":
        return <Content />;
      case "contact":
        return (
          <div className="prose prose-slate">
            <h1>문의하기</h1>
            <p>문의사항이 있으시면 연락해 주세요.</p>
            <button
              className="rounded bg-gray-500 px-4 py-2 font-bold text-white hover:bg-gray-700"
              onClick={() => setCurrentContent("welcome")}
            >
              돌아가기
            </button>
          </div>
        );
      default:
        return <Content />;
    }
  };

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mr-2 data-[orientation=vertical]:h-4"
            />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/faq">도움말</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>시작하기</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <div className="prose prose-slate max-w-4xl">{renderContent()}</div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
