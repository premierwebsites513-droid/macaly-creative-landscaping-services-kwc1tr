import { v } from "convex/values"

import { internalMutation, internalQuery, mutation } from "./_generated/server"

const MAX_NAME = 120
const MAX_PHONE = 40
const MAX_EMAIL = 160
const MAX_SERVICE = 80
const MAX_DETAILS = 4000
const MAX_PAGE = 120

function clean(value: string | undefined, max: number): string | undefined {
  if (value === undefined) return undefined
  const trimmed = value.trim().slice(0, max)
  return trimmed.length > 0 ? trimmed : undefined
}

export const submit = mutation({
  args: {
    name: v.string(),
    phone: v.string(),
    email: v.optional(v.string()),
    service: v.optional(v.string()),
    details: v.string(),
    sourcePage: v.optional(v.string()),
  },
  returns: v.id("estimateRequests"),
  handler: async (ctx, args) => {
    const name = clean(args.name, MAX_NAME)
    const phone = clean(args.phone, MAX_PHONE)
    const details = clean(args.details, MAX_DETAILS)

    if (!name) throw new Error("Name is required")
    if (!phone || phone.replace(/\D/g, "").length < 10) {
      throw new Error("A 10-digit phone number is required")
    }
    if (!details) throw new Error("Project details are required")

    const email = clean(args.email, MAX_EMAIL)
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      throw new Error("That email address does not look valid")
    }

    return ctx.db.insert("estimateRequests", {
      name,
      phone,
      email,
      service: clean(args.service, MAX_SERVICE),
      details,
      sourcePage: clean(args.sourcePage, MAX_PAGE),
    })
  },
})

export const countAll = internalQuery({
  args: {},
  returns: v.number(),
  handler: async (ctx) => {
    const rows = await ctx.db.query("estimateRequests").take(1000)
    return rows.length
  },
})

export const remove = internalMutation({
  args: { id: v.id("estimateRequests") },
  returns: v.null(),
  handler: async (ctx, { id }) => {
    await ctx.db.delete("estimateRequests", id)
    return null
  },
})
