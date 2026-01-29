import { pgTable, text, timestamp, uuid, integer, jsonb } from "drizzle-orm/pg-core";

// Municipality table - stores local government information
export const municipalities = pgTable("municipalities", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  prefecture: text("prefecture").notNull(),
  // Donation data
  donationTrends: jsonb("donation_trends").$type<{
    year: number;
    amount: number;
  }[]>(),
  // Portal information
  portalCount: integer("portal_count"),
  returnGiftCount: integer("return_gift_count"),
  majorReturnGifts: text("major_return_gifts").array(),
  listedBusinessCount: integer("listed_business_count"),
  localBusinessCount: integer("local_business_count"),
  // Strategy info
  returnGiftRatio: text("return_gift_ratio"),
  shippingCostInfo: text("shipping_cost_info"),
  expenseBreakdown: jsonb("expense_breakdown").$type<{
    shipping: number;
    intermediary: number;
    advertising: number;
  }>(),
  // Metadata
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

// Meeting table - stores meeting preparation data
export const meetings = pgTable("meetings", {
  id: uuid("id").primaryKey().defaultRandom(),
  municipalityId: uuid("municipality_id").references(() => municipalities.id),
  title: text("title").notNull(),
  scheduledAt: timestamp("scheduled_at", { withTimezone: true }),
  // Meeting preparation data
  goals: jsonb("goals").$type<string[]>(),
  agenda: jsonb("agenda").$type<string[]>(),
  preMeetingNotes: text("pre_meeting_notes"),
  aiInsights: text("ai_insights"),
  // Status
  status: text("status").notNull().default("draft"),
  // Metadata
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

// Types
export type Municipality = typeof municipalities.$inferSelect;
export type InsertMunicipality = typeof municipalities.$inferInsert;
export type Meeting = typeof meetings.$inferSelect;
export type InsertMeeting = typeof meetings.$inferInsert;
