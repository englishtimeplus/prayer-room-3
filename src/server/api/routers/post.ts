import { z } from "zod";

import {
  createTRPCRouter,
  protectedProcedure,
  publicProcedure,
} from "@/server/api/trpc";
import { posts, postImages } from "@/server/db/schema";

export const postRouter = createTRPCRouter({
  hello: publicProcedure
    .input(z.object({ text: z.string() }))
    .query(({ input }) => {
      return {
        greeting: `Hello ${input.text}`,
      };
    }),

  create: protectedProcedure
    .input(z.object({ name: z.string().min(1) }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.insert(posts).values({
        name: input.name,
        createdById: ctx.session.user.id,
      });
    }),

  getLatest: protectedProcedure.query(async ({ ctx }) => {
    const post = await ctx.db.query.posts.findFirst({
      orderBy: (posts, { desc }) => [desc(posts.createdAt)],
    });

    return post ?? null;
  }),

  getAll: publicProcedure.query(async ({ ctx }) => {
    const allPosts = await ctx.db.query.posts.findMany({
      orderBy: (posts, { desc }) => [desc(posts.createdAt)],
      with: {
        createdBy: {
          columns: {
            name: true,
            image: true,
          },
        },
      },
    });

    return allPosts;
  }),

  getPostsWithDetails: publicProcedure.query(async ({ ctx }) => {
    const allPosts = await ctx.db.query.posts.findMany({
      orderBy: (posts, { desc }) => [desc(posts.createdAt)],
      with: {
        createdBy: {
          columns: {
            name: true,
            image: true,
          },
        },
      },
    });

    // Get images for each post
    const postsWithImages = await Promise.all(
      allPosts.map(async (post) => {
        const images = await ctx.db.query.postImages.findMany({
          where: (postImages, { eq }) => eq(postImages.postId, post.id),
          orderBy: (postImages, { asc }) => [asc(postImages.sortOrder)],
        });

        return {
          ...post,
          images: images.map((img) => img.url),
        };
      }),
    );

    return postsWithImages;
  }),

  getSecretMessage: protectedProcedure.query(() => {
    return "you can now see this secret message!";
  }),
});
