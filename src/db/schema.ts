import { pgTable, serial, text, varchar, timestamp, integer, jsonb, boolean } from "drizzle-orm/pg-core";

export const siteContent = pgTable("site_content", {
  id: serial("id").primaryKey(),
  content: jsonb("content").notNull(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const settings = pgTable("settings", {
  id: serial("id").primaryKey(),
  whatsappNumber: varchar("whatsapp_number", { length: 50 }).notNull().default("8801639193531"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  address: text("address").notNull(),
  phone: varchar("phone", { length: 50 }).notNull(),
  shippingArea: varchar("shipping_area", { length: 50 }).notNull(),
  quantity: integer("quantity").notNull().default(1),
  subtotal: integer("subtotal").notNull(),
  shippingFee: integer("shipping_fee").notNull(),
  total: integer("total").notNull(),
  status: varchar("status", { length: 50 }).notNull().default("pending"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const offerBanners = pgTable("offer_banners", {
  id: serial("id").primaryKey(),
  isActive: boolean("is_active").default(true).notNull(),

  // Text fields
  badgeText: text("badge_text").default("🔥 সীমিত সময়ের অফার").notNull(),
  title: text("title")
    .default("মুর্দা মশারী সংগ্রহ করে পেতে পারেন বিনা খরচে পবিত্র উমরাহ্ পালনের সুযোগ")
    .notNull(),
  subtitle: text("subtitle")
    .default("৫ জন সৌভাগ্যবান পাবেন মহান এই সুযোগ ইন শা আল্লাহ্.....")
    .notNull(),
  timerLabel: text("timer_label").default("অফার শেষ হবে:").notNull(),
  ctaText: text("cta_text").default("অর্ডার করতে ক্লিক করুন").notNull(),
  ctaHref: text("cta_href").default("#order-form").notNull(),

  // Timer settings (hours + minutes + seconds fallback loop)
  durationHours: integer("duration_hours").default(2).notNull(),
  durationMinutes: integer("duration_minutes").default(44).notNull(),
  durationSeconds: integer("duration_seconds").default(45).notNull(),
  targetDate: timestamp("target_date"), // ঐচ্ছিক: নির্দিষ্ট তারিখ/সময় দিলে সেটি ব্যবহার হবে

  // Background & accent colors (all customizable from Admin)
  outerBgColor: text("outer_bg_color").default("#e5ede9").notNull(),
  topBgColor: text("top_bg_color").default("#046c56").notNull(),
  midBgColor: text("mid_bg_color").default("#b8580e").notNull(),
  bottomBgColor: text("bottom_bg_color").default("#ffffff").notNull(),
  timerBoxBgColor: text("timer_box_bg_color").default("#8c4209").notNull(),
  buttonBgColor: text("button_bg_color").default("#046c56").notNull(),
  buttonTextColor: text("button_text_color").default("#ffffff").notNull(),
  textColor: text("text_color").default("#ffffff").notNull(),

  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type OfferBannerConfig = typeof offerBanners.$inferSelect;