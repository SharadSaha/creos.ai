import { z } from "zod";

export const DealStatusSchema = z.enum([
  "new",
  "needs_reply",
  "negotiating",
  "confirmed",
  "completed",
  "archived",
]);

export const CreateDealSchema = z.object({
  brandName: z.string().min(1),
  status: DealStatusSchema.optional(),
  budget: z.number().int().nonnegative().optional(),
  confidenceScore: z.number().min(0).max(1).optional(),
});
