import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Smart Temple Schema
export const temples = pgTable("temples", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  location: text("location").notNull(),
  totalCapacity: integer("total_capacity").notNull(),
  description: text("description"),
  imageUrl: text("image_url"),
});

export const slots = pgTable("slots", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  templeId: varchar("temple_id").notNull().references(() => temples.id),
  date: text("date").notNull(), // YYYY-MM-DD format
  time: text("time").notNull(), // HH:MM format
  capacity: integer("capacity").notNull(),
  currentBookings: integer("current_bookings").notNull().default(0),
  isActive: boolean("is_active").notNull().default(true),
});

export const bookings = pgTable("bookings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: text("user_id").notNull(),
  slotId: varchar("slot_id").notNull().references(() => slots.id),
  qrCodeData: text("qr_code_data").notNull(),
  status: text("status").notNull().default("active"), // active, used, cancelled
  bookingTime: timestamp("booking_time").notNull().defaultNow(),
  devoteeName: text("devotee_name").notNull(),
  phoneNumber: text("phone_number").notNull(),
});

export const liveMetrics = pgTable("live_metrics", {
  id: varchar("id").primaryKey().default("doc_1"),
  liveDevoteeCount: integer("live_devotee_count").notNull().default(0),
  zoneDensities: json("zone_densities").$type<Record<string, number>>().notNull().default({}),
  lastUpdated: timestamp("last_updated").notNull().defaultNow(),
});

export const queueStatus = pgTable("queue_status", {
  id: varchar("id").primaryKey().default("doc_1"),
  currentToken: integer("current_token").notNull().default(1),
  displayMessage: text("display_message").notNull().default("Welcome to Smart Temple"),
  lastUpdated: timestamp("last_updated").notNull().defaultNow(),
});

export const notifications = pgTable("notifications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  message: text("message").notNull(),
  type: text("type").notNull().default("info"), // info, warning, success, error
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Insert schemas
export const insertTempleSchema = createInsertSchema(temples).omit({ id: true });
export const insertSlotSchema = createInsertSchema(slots).omit({ id: true, currentBookings: true });
export const insertBookingSchema = createInsertSchema(bookings).omit({ id: true, qrCodeData: true, bookingTime: true });
export const insertLiveMetricsSchema = createInsertSchema(liveMetrics);
export const insertQueueStatusSchema = createInsertSchema(queueStatus);
export const insertNotificationSchema = createInsertSchema(notifications).omit({ id: true, createdAt: true });

// Types
export type Temple = typeof temples.$inferSelect;
export type InsertTemple = z.infer<typeof insertTempleSchema>;

export type Slot = typeof slots.$inferSelect;
export type InsertSlot = z.infer<typeof insertSlotSchema>;

export type Booking = typeof bookings.$inferSelect;
export type InsertBooking = z.infer<typeof insertBookingSchema>;

export type LiveMetrics = typeof liveMetrics.$inferSelect;
export type InsertLiveMetrics = z.infer<typeof insertLiveMetricsSchema>;

export type QueueStatus = typeof queueStatus.$inferSelect;
export type InsertQueueStatus = z.infer<typeof insertQueueStatusSchema>;

export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = z.infer<typeof insertNotificationSchema>;
