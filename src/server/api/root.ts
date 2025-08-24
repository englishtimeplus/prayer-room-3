import { postRouter } from "@/server/api/routers/post";
import { blogRouter } from "@/server/api/routers/blog";
import { userRouter } from "@/server/api/routers/user";
import { helpRouter } from "@/server/api/routers/help";
import { createCallerFactory, createTRPCRouter } from "@/server/api/trpc";

/**
 * This is the primary router for your server.
 *
 * All routers added in /api/routers should be manually added here.
 */
export const appRouter = createTRPCRouter({
  post: postRouter,
  blog: blogRouter,
  user: userRouter,
  help: helpRouter,
});

// export type definition of API
export type AppRouter = typeof appRouter;

/**
 * Create a server-side caller for the tRPC API.
 * @example
 * const trpc = createCaller(createContext);
 * const res = await trpc.post.all();
 *       ^? Post[]
 */
export const createCaller = createCallerFactory(appRouter);
