/* eslint-disable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-return */
import { z } from "zod";

import {
  adminProcedure,
  createTRPCRouter,
  protectedProcedure,
  publicProcedure,
} from "@/server/api/trpc";
import { blogPosts } from "@/server/db/schema";
import { and, asc, desc, eq, ilike, or } from "drizzle-orm";
import { TRPCError } from "@trpc/server";

const blogInput = z.object({
  title: z.string().min(1).max(256),
  slug: z
    .string()
    .min(1)
    .max(256)
    .regex(/^[a-z0-9-]+$/, "lowercase letters, numbers, hyphens only"),
  content: z.string().default(""),
  coverImageUrl: z.string().url().optional().or(z.literal("")),
  keywords: z.string().max(512).optional().or(z.literal("")),
  status: z.enum(["draft", "published"]).default("draft"),
});

type BlogPost = typeof blogPosts.$inferSelect;

export const blogRouter = createTRPCRouter({
  list: publicProcedure
    .input(
      z
        .object({
          q: z.string().optional(),
          status: z.enum(["draft", "published"]).optional(),
          limit: z.number().int().min(1).max(100).default(20),
          cursor: z.number().int().min(0).optional(),
          sort: z.enum(["new", "old"]).default("new"),
        })
        .optional(),
    )
    .query(
      async ({
        ctx,
        input,
      }): Promise<{
        items: BlogPost[];
        nextCursor?: number;
        hasMore: boolean;
      }> => {
        const q = input?.q?.trim();
        const status = input?.status;
        const limit = input?.limit ?? 20;
        const cursor = input?.cursor;
        const sort = input?.sort ?? "new";

        const whereClause =
          q && status
            ? and(
                eq(blogPosts.status, status),
                or(
                  ilike(blogPosts.title, `%${q}%`),
                  ilike(blogPosts.keywords, `%${q}%`),
                ),
              )
            : status
              ? eq(blogPosts.status, status)
              : q
                ? or(
                    ilike(blogPosts.title, `%${q}%`),
                    ilike(blogPosts.keywords, `%${q}%`),
                  )
                : undefined;

        const rows = await ctx.db.query.blogPosts.findMany({
          where: whereClause,
          limit: limit + 1,
          offset: cursor ?? 0,
          orderBy: [
            sort === "new"
              ? desc(blogPosts.createdAt)
              : asc(blogPosts.createdAt),
          ],
        });

        const hasMore = rows.length > limit;
        const items = rows.slice(0, limit);
        const nextCursor = hasMore ? (cursor ?? 0) + limit : undefined;
        return { items, nextCursor, hasMore };
      },
    ),

  byId: publicProcedure
    .input(z.object({ id: z.number().int().positive() }))
    .query(async ({ ctx, input }) => {
      const rows: BlogPost[] = await ctx.db
        .select()
        .from(blogPosts)
        .where(eq(blogPosts.id, input.id))
        .limit(1);
      return rows[0] ?? null;
    }),

  bySlug: publicProcedure
    .input(z.object({ slug: z.string().min(1) }))
    .query(async ({ ctx, input }) => {
      const rows: BlogPost[] = await ctx.db
        .select()
        .from(blogPosts)
        .where(eq(blogPosts.slug, input.slug))
        .limit(1);
      return rows[0] ?? null;
    }),

  create: adminProcedure
    .input(blogInput)
    .mutation(async ({ ctx, input }): Promise<BlogPost> => {
      const [row] = await ctx.db
        .insert(blogPosts)
        .values({
          title: input.title,
          slug: input.slug,
          content: input.content ?? "",
          coverImageUrl: input.coverImageUrl ?? null,
          keywords: input.keywords ?? null,
          status: input.status ?? "draft",
          createdById: ctx.session.user.id,
        })
        .returning();
      if (!row)
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to create",
        });
      return row;
    }),

  update: adminProcedure
    .input(blogInput.extend({ id: z.number().int().positive() }))
    .mutation(async ({ ctx, input }): Promise<BlogPost> => {
      const { id, ...data } = input;
      const [row] = await ctx.db
        .update(blogPosts)
        .set({
          title: data.title,
          slug: data.slug,
          content: data.content ?? "",
          coverImageUrl: data.coverImageUrl ?? null,
          keywords: data.keywords ?? null,
          status: data.status ?? "draft",
        })
        .where(eq(blogPosts.id, id))
        .returning();
      if (!row) throw new TRPCError({ code: "NOT_FOUND" });
      return row;
    }),

  delete: adminProcedure
    .input(z.object({ id: z.number().int().positive() }))
    .mutation(async ({ ctx, input }): Promise<BlogPost> => {
      const [row] = await ctx.db
        .delete(blogPosts)
        .where(eq(blogPosts.id, input.id))
        .returning();
      if (!row) throw new TRPCError({ code: "NOT_FOUND" });
      return row;
    }),

  assist: protectedProcedure
    .input(
      z.object({
        title: z.string().min(1).max(256),
        keywords: z.string().max(512).optional().or(z.literal("")),
      }),
    )
    .mutation(async ({ input }): Promise<{ content: string }> => {
      const apiKey = process.env.OPENAI_API_KEY;
      const prompt = `Draft a concise blog post outline and intro based on the title and keywords. Title: ${input.title}. Keywords: ${input.keywords ?? ""}.`;

      if (!apiKey) {
        // Deterministic stub
        const firstKeyword = (input.keywords ?? "")
          .split(",")
          .map((k) => k.trim())
          .find((k) => k.length > 0);
        return {
          content: `# ${input.title}\n\nIntro paragraph about ${input.title}.\n\n## Key Points\n- ${firstKeyword ?? "First point"}\n- Second point\n- Third point\n\n## Conclusion\nWrap up with a call to action.`,
        };
      }

      type ChatChoice = { message?: { content?: string } };
      type ChatResponse = { choices?: ChatChoice[] };
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content:
                "You are a helpful writing assistant. Produce concise, markdown content suitable for a tech blog.",
            },
            { role: "user", content: prompt },
          ],
          temperature: 0.5,
        }),
      });
      const json = (await res.json()) as ChatResponse;
      const content = json.choices?.[0]?.message?.content ?? "";
      return { content };
    }),
});
