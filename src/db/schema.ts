import { integer, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const bookings = pgTable("bookings", {
  id: uuid("id").defaultRandom().primaryKey(),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  destination: text("destination").notNull(),
  travelDate: text("travel_date"),
  travelers: integer("travelers").notNull().default(2),
  budget: text("budget"),
  message: text("message"),
  status: text("status").notNull().default("new"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const newsletterSignups = pgTable("newsletter_signups", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: text("email").notNull(),
  source: text("source").notNull().default("website"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});
