import { z } from "zod";

export const donationTrendSchema = z.object({
  year: z.number(),
  amount: z.number(),
});

export const expenseBreakdownSchema = z.object({
  shipping: z.number(),
  intermediary: z.number(),
  advertising: z.number(),
});

export const municipalitySchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(1, "Municipality name is required"),
  prefecture: z.string().min(1, "Prefecture is required"),
  donationTrends: z.array(donationTrendSchema).optional(),
  portalCount: z.number().int().positive().optional(),
  returnGiftCount: z.number().int().positive().optional(),
  majorReturnGifts: z.array(z.string()).optional(),
  listedBusinessCount: z.number().int().positive().optional(),
  localBusinessCount: z.number().int().positive().optional(),
  returnGiftRatio: z.string().optional(),
  shippingCostInfo: z.string().optional(),
  expenseBreakdown: expenseBreakdownSchema.optional(),
});

export const meetingPreparationSchema = z.object({
  municipalityId: z.string().uuid(),
  title: z.string().min(1, "Meeting title is required"),
  scheduledAt: z.string().datetime().optional(),
  goals: z.array(z.string()).optional(),
  agenda: z.array(z.string()).optional(),
  preMeetingNotes: z.string().optional(),
});

export type MunicipalityInput = z.infer<typeof municipalitySchema>;
export type MeetingPreparationInput = z.infer<typeof meetingPreparationSchema>;
