import { paymentsRouter } from "./routers/payments";
import { userRouter } from "./routers/user";
import { router } from "./trpc";

export const appRouter = router({
  user: userRouter,
  payments: paymentsRouter,
});

export type AppRouter = typeof appRouter;
