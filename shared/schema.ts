import { sql } from "drizzle-orm";
import { pgTable, text, varchar, boolean, integer, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const demoRequests = pgTable("demo_requests", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  businessName: text("business_name").notNull(),
  sector: text("sector").notNull(),
  businessBio: text("business_bio").notNull(),
  website: text("website"),
  contactName: text("contact_name"),
  contactEmail: text("contact_email").notNull(),
  phone: text("phone"),
  status: text("status").default("pending").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const pricingInquiries = pgTable("pricing_inquiries", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  businessType: text("business_type"),
  pagesNeeded: text("pages_needed"),
  needsBooking: boolean("needs_booking").default(false),
  addOns: jsonb("add_ons"),
  notes: text("notes"),
  estimateMin: integer("estimate_min"),
  estimateMax: integer("estimate_max"),
  status: text("status").default("pending").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertDemoRequestSchema = createInsertSchema(demoRequests).omit({
  id: true,
  status: true,
  createdAt: true,
});

export const insertPricingInquirySchema = createInsertSchema(pricingInquiries).omit({
  id: true,
  status: true,
  createdAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertDemoRequest = z.infer<typeof insertDemoRequestSchema>;
export type DemoRequest = typeof demoRequests.$inferSelect;

export type InsertPricingInquiry = z.infer<typeof insertPricingInquirySchema>;
export type PricingInquiry = typeof pricingInquiries.$inferSelect;
