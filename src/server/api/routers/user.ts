import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { db } from "@/server/db";
import { users } from "@/server/db/schema";
import { eq } from "drizzle-orm";
import * as bcrypt from "bcryptjs";

const registerInput = z.object({
  name: z.string().min(1).max(255),
  email: z.string().email().max(255),
  password: z.string().min(8).max(255),
});

export const userRouter = createTRPCRouter({
  register: publicProcedure.input(registerInput).mutation(async ({ input }) => {
    const email = input.email.toLowerCase();

    const existing = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);
    if (existing.length > 0) {
      return { ok: false as const, error: "Email already registered" };
    }

    const passwordHash = await bcrypt.hash(input.password, 10);

    const [row] = await db
      .insert(users)
      .values({
        name: input.name,
        email,
        passwordHash,
        role: "USER",
      })
      .returning({ id: users.id, name: users.name, email: users.email });

    return { ok: true as const, user: row };
  }),
});
