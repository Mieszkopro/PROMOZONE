import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  offers: defineTable({
    title: v.string(),
    description: v.string(),
    store: v.string(),
    category: v.string(),
    offerUrl: v.string(),
    sourceName: v.string(),
    verifiedAt: v.number(),
    expiresAt: v.optional(v.number()),
    priceNow: v.optional(v.number()),
    priceBefore: v.optional(v.number()),
    discountPercent: v.optional(v.number()),
    couponCode: v.optional(v.string()),
    status: v.union(v.literal("pending"), v.literal("active"), v.literal("expired")),
    isFeatured: v.boolean(),
  })
    .index("by_status_and_verifiedAt", ["status", "verifiedAt"])
    .index("by_status_and_category", ["status", "category"]),
});
