"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Star, Send, CheckCircle } from "lucide-react";
import { api } from "@/trpc/react";
import { toast } from "sonner";

type SatisfactionLevel =
  | "very-satisfied"
  | "slightly-satisfied"
  | "neutral"
  | "slightly-dissatisfied"
  | "very-dissatisfied";

export default function ContactPage() {
  const [satisfaction, setSatisfaction] = useState<SatisfactionLevel | "">("");
  const [feedback, setFeedback] = useState<string>("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const submitFeedback = api.help.submitFeedback.useMutation({
    onSuccess: () => {
      setIsSubmitted(true);
      toast.success("Feedback submitted successfully!");
    },
    onError: (error) => {
      toast.error(
        "Failed to submit feedback: " + (error.message ?? "Unknown error"),
      );
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!satisfaction) {
      toast.error("Please select a satisfaction level");
      return;
    }

    submitFeedback.mutate({
      satisfaction,
      feedback: feedback || undefined,
    });
  };

  const satisfactionOptions = [
    {
      value: "very-satisfied" as const,
      label: "Very satisfied",
      icon: "⭐⭐⭐⭐⭐",
    },
    {
      value: "slightly-satisfied" as const,
      label: "Slightly satisfied",
      icon: "⭐⭐⭐⭐",
    },
    { value: "neutral" as const, label: "Neutral", icon: "⭐⭐⭐" },
    {
      value: "slightly-dissatisfied" as const,
      label: "Slightly dissatisfied",
      icon: "⭐⭐",
    },
    {
      value: "very-dissatisfied" as const,
      label: "Very dissatisfied",
      icon: "⭐",
    },
  ];

  if (isSubmitted) {
    return (
      <div className="container mx-auto max-w-2xl px-4 py-8">
        <div className="text-center">
          <CheckCircle className="mx-auto mb-4 h-16 w-16 text-green-500" />
          <h1 className="mb-2 text-3xl font-bold">
            Thank you for your feedback!
          </h1>
          <p className="text-muted-foreground mb-6">
            Your feedback helps us improve our support services.
          </p>
          <Button
            onClick={() => {
              setIsSubmitted(false);
              setSatisfaction("");
              setFeedback("");
            }}
            variant="outline"
          >
            Submit Another Feedback
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-2xl px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="mb-2 text-3xl font-bold">
          We&apos;d love your feedback
        </h1>
        <p className="text-muted-foreground">
          Help us improve by sharing your experience with our support team
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-500" />
            Feedback Form
          </CardTitle>
          <CardDescription>
            This form is for feedback only and you won&apos;t receive a reply.
            Please don&apos;t include personal information about you or someone
            else.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-3">
              <Label className="text-base font-medium">
                How satisfied or dissatisfied are you with the help provided for
                your issue?
              </Label>
              <div className="space-y-3">
                {satisfactionOptions.map((option) => (
                  <div
                    key={option.value}
                    className="flex items-center space-x-3"
                  >
                    <input
                      type="radio"
                      id={option.value}
                      name="satisfaction"
                      value={option.value}
                      checked={satisfaction === option.value}
                      onChange={(e) =>
                        setSatisfaction(e.target.value as SatisfactionLevel)
                      }
                      className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <Label
                      htmlFor={option.value}
                      className="flex cursor-pointer items-center gap-2"
                    >
                      <span className="text-lg">{option.icon}</span>
                      <span>{option.label}</span>
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <Label htmlFor="feedback" className="text-base font-medium">
                Why are you satisfied or dissatisfied with the help provided for
                your issue? Please be as descriptive as possible. (Optional)
              </Label>
              <Textarea
                id="feedback"
                placeholder="Share your thoughts about the help you received..."
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                className="min-h-[120px] resize-none"
              />
              <p className="text-muted-foreground text-sm">
                Learn more about how to report content on prayer-room.
              </p>
            </div>

            <Button
              type="submit"
              className="w-full"
              size="lg"
              disabled={submitFeedback.isPending}
            >
              <Send className="mr-2 h-4 w-4" />
              {submitFeedback.isPending ? "Submitting..." : "Submit Feedback"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
