import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Breadcrumb,
  BreadcrumbLink,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { ChevronRight } from "lucide-react";

const notificationsGubun = [
  { id: 1, name: "내 작성글 응답" },
  { id: 2, name: "내 작성글 댓글" },
  { id: 3, name: "메시지 보내기" },
  { id: 4, name: "성경 말씀 묵상 업데이트" },
  { id: 5, name: "기본 안내" },
  { id: 6, name: "기본 시스템 알림" },
];

export default function NotificationPage() {
  return (
    <div className="min-h-screen bg-white p-6 dark:bg-gray-900">
      <div className="mx-auto max-w-4xl">
        {/* Breadcrumb Navigation */}
        <Breadcrumb className="mb-6">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink
                href="/"
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
              >
                홈
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="text-gray-900 dark:text-white">
                알림
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Search Header */}
        <h1 className="mb-8 text-3xl font-bold text-black dark:text-white">
          알림
        </h1>
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <div className="flex flex-col gap-1">
              <p className="font-semibold">내 작성글에 응답이 달렸습니다.</p>
              <p className="text-sm text-gray-500">2025-08-22</p>
            </div>
          </div>
          <div>
            <ChevronRight className="h-8 w-8 text-gray-500 dark:text-gray-400" />
          </div>
        </div>
      </div>
    </div>
  );
}
