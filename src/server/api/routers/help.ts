import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

const feedbackSchema = z.object({
  satisfaction: z.enum([
    "very-satisfied",
    "slightly-satisfied",
    "neutral",
    "slightly-dissatisfied",
    "very-dissatisfied",
  ]),
  feedback: z.string().optional(),
});

const contactSchema = z.object({
  name: z.string().min(1, "이름을 입력해주세요"),
  email: z.string().email("올바른 이메일 형식을 입력해주세요"),
  subject: z.string().min(1, "제목을 입력해주세요"),
  message: z.string().min(1, "문의 내용을 입력해주세요"),
});

const documentFeedbackSchema = z.object({
  docName: z.string().min(1, "문서 이름이 필요합니다"),
  isHelpful: z.boolean(),
});

export const helpRouter = createTRPCRouter({
  submitFeedback: publicProcedure
    .input(feedbackSchema)
    .mutation(async ({ input }) => {
      // Here you would typically save to database
      // For now, just log and return success
      console.log("Feedback received:", input);

      return {
        success: true,
        message: "Feedback submitted successfully",
        data: input,
      };
    }),

  submitContact: publicProcedure
    .input(contactSchema)
    .mutation(async ({ input }) => {
      // Here you would typically save to database
      // For now, just log and return success
      console.log("Contact received:", input);

      return {
        success: true,
        message: "문의가 성공적으로 전송되었습니다",
        data: input,
      };
    }),

  submitDocumentFeedback: publicProcedure
    .input(documentFeedbackSchema)
    .mutation(async ({ input }) => {
      // Here you would typically save to database
      // For now, just log and return success
      console.log("Document feedback received:", input);

      return {
        success: true,
        message: "문서 피드백이 성공적으로 저장되었습니다",
        data: input,
      };
    }),
});
