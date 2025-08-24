"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ThumbsUp, ThumbsDown } from "lucide-react";
import { api } from "@/trpc/react";
import { toast } from "sonner";

interface MarkdownThumbProps {
  docName: string;
}

export function MarkdownThumb({ docName }: MarkdownThumbProps) {
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [isHelpful, setIsHelpful] = useState<boolean | null>(null);

  const submitFeedback = api.help.submitDocumentFeedback.useMutation({
    onSuccess: () => {
      setFeedbackSubmitted(true);
      toast.success("피드백이 성공적으로 제출되었습니다");
    },
    onError: (error) => {
      toast.error(
        "피드백 제출에 실패했습니다: " + (error.message ?? "알 수 없는 오류"),
      );
    },
  });

  const handleFeedback = (helpful: boolean) => {
    setIsHelpful(helpful);
    submitFeedback.mutate({
      docName,
      isHelpful: helpful,
    });
  };

  if (feedbackSubmitted) {
    return (
      <div className="mt-6 rounded-lg border border-green-200 bg-green-50 p-4">
        <p className="text-center text-sm text-green-800">
          피드백을 제출해주셔서 감사합니다!
        </p>
      </div>
    );
  }

  return (
    <div className="mt-6 rounded-lg border border-gray-200 bg-gray-50 p-4">
      <p className="mb-3 text-center text-sm text-gray-700">
        이 자료가 도움이 되었나요?
      </p>
      <div className="flex justify-center gap-3">
        <Button
          variant="outline"
          size="sm"
          onClick={() => handleFeedback(true)}
          disabled={submitFeedback.isPending}
          className="flex items-center gap-2"
        >
          <ThumbsUp className="h-4 w-4" />예
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => handleFeedback(false)}
          disabled={submitFeedback.isPending}
          className="flex items-center gap-2"
        >
          <ThumbsDown className="h-4 w-4" />
          아니오
        </Button>
      </div>
    </div>
  );
}
