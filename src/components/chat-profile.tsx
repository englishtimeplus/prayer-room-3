"use client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { Switch } from "@/components/ui/switch";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Ban, BellOff, Flag } from "lucide-react";
import { useState } from "react";

function StoryRing({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="bg-background flex flex-col items-center gap-2 rounded-full p-[2px]">
      <div>
        <Avatar className="h-12 w-12">
          <AvatarImage src={src} alt={alt} />
          <AvatarFallback>IG</AvatarFallback>
        </Avatar>
      </div>
      <div className="flex flex-col">
        <div>Tonu Kim</div>
        <div className="text-muted-foreground max-w-14 truncate text-[10px]">
          @mynameisjason
        </div>
      </div>
    </div>
  );
}
const BlockDrawer = ({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}) => {
  return (
    <Drawer open={isOpen} onOpenChange={setIsOpen}>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Are you absolutely sure?</DrawerTitle>
          <DrawerDescription>This action cannot be undone.</DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <Button onClick={() => setIsOpen(false)}>Submit</Button>
          <DrawerClose asChild>
            <Button variant="outline">Cancel</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
};
const ReportDrawer = ({
  isOpen,
  setIsReportOpen,
}: {
  isOpen: boolean;
  setIsReportOpen: (isOpen: boolean) => void;
}) => {
  return (
    <AlertDialog open={isOpen} onOpenChange={setIsReportOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>신고하기</AlertDialogTitle>
          <AlertDialogDescription>
            이 사용자를 신고하시겠습니까? 신고 사유를 선택해주세요.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>취소</AlertDialogCancel>
          <AlertDialogAction onClick={() => setIsReportOpen(false)}>
            신고하기
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
export function ChatProfile() {
  const userId = "123";
  const [isOpen, setIsOpen] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);
  return (
    <div className="bg-background flex flex-col items-center gap-2 rounded-full p-[2px]">
      <StoryRing src="https://github.com/shadcn.png" alt="shadcn" />
      <Link
        href={`/${userId}`}
        className="text-sm text-blue-700 dark:text-blue-100"
      >
        프로필 보기
      </Link>
      <div className="w-full px-4">
        <ul className="bg-background divide-y rounded-xl border shadow-sm">
          <li className="flex items-center justify-between px-6 py-4 hover:bg-gray-100 hover:dark:bg-gray-700">
            <div className="flex items-center gap-3">
              <BellOff className="h-5 w-5 text-gray-500" />
              <span className="text-sm font-medium">알람 음소거</span>
            </div>
            <Switch />
          </li>
        </ul>
      </div>
      <div className="w-full px-4">
        <ul className="bg-background divide-y rounded-xl border shadow-sm">
          <li
            className="flex cursor-pointer items-center gap-3 px-6 py-4 hover:bg-gray-100 hover:dark:bg-gray-700"
            onClick={() => setIsOpen(true)}
          >
            <Ban className="h-5 w-5 text-red-500" />
            <span>차단</span>
          </li>
          <li
            className="flex cursor-pointer items-center gap-3 px-6 py-4 hover:bg-gray-100 hover:dark:bg-gray-700"
            onClick={() => setIsReportOpen(true)}
          >
            <Flag className="h-5 w-5 text-red-500" />
            <span>신고</span>
          </li>
        </ul>
      </div>
      <BlockDrawer isOpen={isOpen} setIsOpen={setIsOpen} />
      <ReportDrawer isOpen={isReportOpen} setIsReportOpen={setIsReportOpen} />
    </div>
  );
}
