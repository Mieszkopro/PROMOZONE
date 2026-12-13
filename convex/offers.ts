import { query } from "./_generated/server";
import { v } from "convex/values";

export const listActive = query({
  args: {
    category: v.optional(v.string()),
    search: v.optional(v.string()),
  },
  returns: v.array(v.object({
    _id: v.id("offers"),
    _creationTime: v.number(),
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
  })),
  handler: async (ctx, args) => {
    const rows = args.category
      ? await ctx.db.query("offers")
          .withIndex("by_status_and_category", (q) =>
            q.eq("status", "active").eq("category", args.category!),
          )
          .order("desc")
          .take(40)
      : await ctx.db.query("offers")
          .withIndex("by_status_and_verifiedAt", (q) => q.eq("status", "active"))
          .order("desc")
          .take(40);

    if (!args.search?.trim()) return rows;
    const term = args.search.trim().toLocaleLowerCase("pl");
    return rows.filter((offer) =>
      [offer.title, offer.description, offer.store, offer.category]
        .some((value) => value.toLocaleLowerCase("pl").includes(term)),
    );
  },
});
