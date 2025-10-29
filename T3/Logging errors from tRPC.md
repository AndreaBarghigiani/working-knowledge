Seems silly and probably this folder is not the right place to do it, but when you are inside a router and need to `console.log` something for debugging you can use a `try - catch` block to see which errors are thrown:
```js
import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "../trpc";

export const guestbookRouter = createTRPCRouter({
  postMessage: publicProcedure
    .input(
      z.object({
        name: z.string(),
        message: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
		// Try your Prisma stuff
		await ctx.prisma.guestbook.create({
			data: {
				name: input.name,
				message: input.message,
			},
        });
      } catch (error) {
		// Show error
        console.log(error);
      }
    }),
});
```