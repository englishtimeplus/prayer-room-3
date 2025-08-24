"use client";

import { useState } from "react";
import { api } from "@/trpc/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function ContactPage() {
  const [sentMsg, setSentMsg] = useState(false);
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const submitContact = api.help.submitContact.useMutation({
    onSuccess: () => {
      toast.success("문의가 성공적으로 전송되었습니다.");
      setFormData({ name: "", email: "", subject: "", message: "" });
      setSentMsg(true);
    },
    onError: (error: { message: string }) => {
      toast.error("문의 전송에 실패했습니다: " + error.message);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitContact.mutate(formData);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="container mx-auto max-w-2xl px-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle>문의하기</CardTitle>
          <CardDescription>
            궁금한 점이나 도움이 필요한 사항이 있으시면 언제든지 문의해 주세요.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">이름 *</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="이름을 입력하세요"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">이메일 *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="이메일을 입력하세요"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="subject">제목 *</Label>
              <Input
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="문의 제목을 입력하세요"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">문의 내용 *</Label>
              <Textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                placeholder="문의 내용을 자세히 입력하세요"
              />
            </div>
            {sentMsg ? (
              <div className="flex items-center justify-center gap-2">
                <p>문의가 성공적으로 전송되었습니다.</p>
                <Button onClick={() => router.push("/faq")}>확인</Button>
              </div>
            ) : (
              <Button
                type="submit"
                className="w-full"
                disabled={submitContact.isPending}
              >
                {submitContact.isPending ? "전송 중..." : "문의하기"}
              </Button>
            )}
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
