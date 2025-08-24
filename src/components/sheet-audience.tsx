import React, { useState } from "react";
import { Button } from "@/components/ui/button"
 
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { ChevronDown, Lock, User, Users } from "lucide-react";

const audienceOptions = [
  { value: "public", label: "Public", description: "Everyone can see this post", icon: Users },
  { value: "follower", label: "Followers", description: "Only your followers can see this post", icon: User },
  { value: "only-me", label: "Only Me", description: "Only you can see this post", icon: Lock },
];


export function SheetAudience({ audience, setAudience }: { audience: string, setAudience: (audience: string) => void }) {
  const getAudienceLabel = (audience: string) => {
    const option = audienceOptions.find(opt => opt.value === audience);
    return option ? option.label : "";
  };
  
  const getAudienceIcon = (audience: string) => {
    const option = audienceOptions.find(opt => opt.value === audience);
    return option ? option.icon : Users;
  };
 
  
  return (
    <Sheet>
      <SheetTrigger asChild>
      <Button variant="outline" className="w-full justify-between">
            <div className="flex items-center gap-2">
              {React.createElement(getAudienceIcon(audience), { size: 16 })}
              <span>{getAudienceLabel(audience)}</span>
            </div>
            <ChevronDown size={16} />
          </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Edit profile</SheetTitle>
          <SheetDescription>
            Make changes to your profile here. Click save when you&apos;re done.
          </SheetDescription>
        </SheetHeader>
        <div className="mt-6 space-y-3">
          {audienceOptions.map((option) => {
            const Icon = option.icon;
            return (
              <Button
                key={option.value}
                variant={audience === option.value ? "default" : "ghost"}
                className="w-full justify-start gap-3 h-auto p-4"
                onClick={() => setAudience(option.value)}
              >
                <Icon size={20} />
                <div className="text-left">
                  <div className="font-medium">{option.label}</div>
                  <div className="text-sm text-gray-500">{option.description}</div>
                </div>
              </Button>
            );
          })}
        </div>
        <SheetFooter>
          
          <SheetClose asChild>
            <Button variant="outline">Close</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
