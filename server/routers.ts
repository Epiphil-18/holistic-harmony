import { z } from "zod";
import { COOKIE_NAME } from "../shared/const.js";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { analyzeFengShuiRoom } from "./feng-shui-service";

export const appRouter = router({
  // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  fengShui: router({
    analyzeRoom: publicProcedure
      .input(
        z.object({
          imageUrl: z.string().url(),
          roomType: z.enum(["living", "bedroom", "kitchen", "office", "other"]),
          intention: z.enum(["calm", "focus", "abundance", "connection"]),
        })
      )
      .mutation(async ({ input }) => {
        return analyzeFengShuiRoom(input.imageUrl, input.roomType, input.intention);
      }),
  }),
});

export type AppRouter = typeof appRouter;
