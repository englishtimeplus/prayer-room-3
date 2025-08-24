"use client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChevronRight } from "lucide-react";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
const reportSchema = z.object({
  selectedItem: z.number({ required_error: "신고 사유를 선택해주세요." }),
  description: z.string().max(200, "설명은 200자 이내여야 합니다.").optional(),
});
const reportItems = [
  {
    id: 1,
    title: "마음에 들지 않습니다",
  },
  {
    id: 2,
    title: "원치 않는 연락이 와요",
  },
  {
    id: 3,
    title: "자살, 자해 및 성적 장애",
  },
  {
    id: 4,
    title: "폭력, 혐오 또는 학대",
  },
  {
    id: 5,
    title: "규제 품목을 판매하거나 홍보함",
  },
  {
    id: 6,
    title: "나체 이미지 또는 성적 행위",
  },
  {
    id: 7,
    title: "스팸, 사기 또는 스팸",
  },
  {
    id: 8,
    title: "저작권 침해",
  },
  {
    id: 9,
    title: "기타",
  },
];
export default function ReportPage() {
  const [selectedItem, setSelectedItem] = useState<number | null>(null);
  const [description, setDescription] = useState<string>("");
  const [textCount, setTextCount] = useState<number>(0);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = () => {
    console.log(selectedItem, description);
    const result = reportSchema.safeParse({
      selectedItem: selectedItem ?? undefined, // ✅ null을 undefined로 변환
      description: description.trim() || undefined,
    });

    if (!result.success) {
      console.log(result.error);
      setErrors(
        Object.fromEntries(
          Object.entries(result.error.flatten().fieldErrors).map(
            ([key, val]) => [key, val?.[0] ?? ""],
          ),
        ),
      );
      return;
    }
    setErrors({});
    setSelectedItem(null);
    setDescription("");
    // 성공 시 처리
    toast.success("신고가 전송되었습니다.");
  };

  return (
    <div className="container mx-auto mb-10 max-w-2xl pb-10">
      <Card>
        <CardHeader>
          <CardTitle>Report</CardTitle>
          <CardDescription>
            이 게시물을 신고하는 이유를 알려주세요. 신고는 익명으로 처리됩니다.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="divide-y rounded-md border">
            {reportItems.map((item) => (
              <li
                key={item.id}
                onClick={() =>
                  setSelectedItem(selectedItem === item.id ? null : item.id)
                }
              >
                <div
                  className={`flex h-12 items-center justify-between px-4 transition-colors ${
                    selectedItem === item.id ? "bg-accent" : "hover:bg-muted/50"
                  } cursor-pointer`}
                >
                  <span className="text-foreground text-sm">{item.title}</span>
                  <ChevronRight className="text-muted-foreground h-4 w-4" />
                </div>
              </li>
            ))}
          </ul>
          {errors.selectedItem && ( // ✅ 선택 안 했을 때 메시지 표시
            <p className="mt-2 text-sm text-red-500">{errors.selectedItem}</p>
          )}
          <div className="mt-6">
            <Textarea
              placeholder="신고 이유를 입력해주세요."
              rows={1}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              onInput={(e) => setTextCount(e.currentTarget.value.length)}
            />
            <p className="text-muted-foreground text-sm">{textCount}/300</p>
          </div>
        </CardContent>

        <CardFooter className="justify-end">
          {errors.description && (
            <p className="mt-2 text-sm text-red-500">{errors.description}</p>
          )}
          <Button onClick={handleSubmit}>신고</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
