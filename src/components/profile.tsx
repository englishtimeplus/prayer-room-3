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
import { Ban, BellOff, Flag, Settings } from "lucide-react";
import { useState } from "react";
import { ShareIcon } from "./icons";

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
export function Profile() {
  const userId = "123";
  return (
    <div className="bg-background flex items-center justify-between rounded-lg p-4">
      <div className="flex items-center gap-4">
        <Avatar className="h-16 w-16">
          <AvatarImage src="https://github.com/shadcn.png" alt="Profile" />
          <AvatarFallback>NM</AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <h2 className="text-xl font-bold">Nicole McCall</h2>
          <p className="text-muted-foreground">nicolemccall329</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline">
          <Settings className="h-4 w-4" />
        </Button>
        <Button variant="outline">
          <ShareIcon width="24" height="24" />
        </Button>
        <Button variant="secondary">메시지 보내기</Button>
      </div>
    </div>
  );
}
