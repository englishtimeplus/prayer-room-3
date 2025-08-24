import Timeline from "@/components/timeline";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Profile } from "@/components/profile";

export default function ProfilePage() {
  return (
    <div className="container mx-auto">
      <div className="flex flex-col items-center gap-2">
        <Profile />
        <div className="my-8"></div>
        <Tabs defaultValue="editor" className="w-full">
          <TabsList className="mb-6 grid w-full grid-cols-2">
            <TabsTrigger value="editor">Write Prayer</TabsTrigger>
            <TabsTrigger value="audio">Record Audio</TabsTrigger>
          </TabsList>
          <TabsContent value="editor"></TabsContent>
          <TabsContent value="audio"></TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
