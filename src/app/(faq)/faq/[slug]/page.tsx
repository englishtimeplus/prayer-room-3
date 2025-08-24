import { AppSidebar } from "@/components/sidebar/app-sidebar";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { notFound } from "next/navigation";
import React from "react";

// Import markdown files directly
import GettingStartedIndex from "@/markdown/getting-started/index.mdx";
import CreatingAccount from "@/markdown/getting-started/creating-an-account/index.mdx";
import SettingUpProfileIndex from "@/markdown/getting-started/setting-up-your-profile/index.mdx";
import AddingProfilePhoto from "@/markdown/getting-started/setting-up-your-profile/adding-a-profile-photo-or-video.mdx";
import ChangingNickname from "@/markdown/getting-started/setting-up-your-profile/changing-your-nickname.mdx";

// Markdown component mapping
const markdownMap: Record<string, React.ComponentType> = {
  "getting-started": GettingStartedIndex,
  "getting-started/creating-an-account": CreatingAccount,
  "getting-started/setting-up-your-profile": SettingUpProfileIndex,
  "getting-started/setting-up-your-profile/adding-a-profile-photo-or-video":
    AddingProfilePhoto,
  "getting-started/setting-up-your-profile/changing-your-nickname":
    ChangingNickname,
};

// Fallback content for when MDX fails to load
const fallbackContent: Record<
  string,
  { title: string; content: React.ReactNode }
> = {
  "getting-started": {
    title: "Getting Started",
    content: (
      <div>
        <h1 className="mb-4 text-3xl font-bold">Getting Started</h1>
        <p className="text-gray-600">
          Welcome to our platform! This guide will help you get started.
        </p>
      </div>
    ),
  },
  "getting-started/creating-an-account": {
    title: "Creating an Account",
    content: (
      <div>
        <h1 className="mb-4 text-3xl font-bold">Creating an Account</h1>
        <p className="text-gray-600">
          Learn how to create your account and get started.
        </p>
      </div>
    ),
  },
  "getting-started/setting-up-your-profile": {
    title: "Setting up your Profile",
    content: (
      <div>
        <h1 className="mb-4 text-3xl font-bold">Setting up your Profile</h1>
        <p className="text-gray-600">
          Customize your profile to make it your own.
        </p>
      </div>
    ),
  },
  "getting-started/setting-up-your-profile/adding-a-profile-photo-or-video": {
    title: "Adding a Profile Photo",
    content: (
      <div>
        <h1 className="mb-4 text-3xl font-bold">Adding a Profile Photo</h1>
        <p className="text-gray-600">
          Learn how to add a profile photo or video to your account.
        </p>
      </div>
    ),
  },
  "getting-started/setting-up-your-profile/changing-your-nickname": {
    title: "Changing your Nickname",
    content: (
      <div>
        <h1 className="mb-4 text-3xl font-bold">Changing your Nickname</h1>
        <p className="text-gray-600">
          Learn how to change your nickname on your account.
        </p>
        <div className="mt-4 rounded bg-gray-100 p-4">
          <p className="text-sm text-gray-700">
            Your account contains both a nickname and username. A nickname is
            the name on your account that appears to others.
          </p>
        </div>
      </div>
    ),
  },
};

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const MarkdownComponent = markdownMap[slug];
  const fallback = fallbackContent[slug];

  if (!MarkdownComponent && !fallback) {
    console.log(`Content not found for slug: ${slug}`);
    notFound();
  }

  // Generate breadcrumb items
  const segments = slug.split("/");
  const breadcrumbItems = segments.map((segment, index) => {
    const url = segments.slice(0, index + 1).join("/");
    const title = segment
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

    return { title, url: `/faq/${url}` };
  });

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
                <BreadcrumbItem className="hidden md:block">
                  <BreadcrumbLink href="/faq">FAQ</BreadcrumbLink>
                </BreadcrumbItem>
                {breadcrumbItems.slice(0, -1).map((item, index) => (
                  <React.Fragment key={index}>
                    <BreadcrumbSeparator className="hidden md:block" />
                    <BreadcrumbItem>
                      <BreadcrumbLink href={item.url}>
                        {item.title}
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                  </React.Fragment>
                ))}
                {breadcrumbItems.length > 0 && (
                  <>
                    <BreadcrumbSeparator className="hidden md:block" />
                    <BreadcrumbItem>
                      <BreadcrumbPage>
                        {breadcrumbItems[breadcrumbItems.length - 1]?.title ??
                          "Page"}
                      </BreadcrumbPage>
                    </BreadcrumbItem>
                  </>
                )}
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          {MarkdownComponent ? <MarkdownComponent /> : fallback?.content}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
