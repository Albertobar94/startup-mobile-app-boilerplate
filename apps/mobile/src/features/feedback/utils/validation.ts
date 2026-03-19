import { z } from "zod";

export const feedbackSchema = z.object({
  type: z.enum(["bug", "feature", "general"]),
  message: z.string().min(10, "Message must be at least 10 characters").max(1000),
  contactEmail: z.string().email().optional().or(z.literal("")),
});
