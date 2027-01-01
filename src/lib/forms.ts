import { z } from "zod";
import { SITE, SLUGS, type Slug } from "@/config/businesses";

const optionalNumber = z.preprocess((v) => (v === "" || v == null ? undefined : Number(v)), z.number().positive("Enter a price above zero").max(10_000_000).optional());
const opt = (max: number) => z.string().trim().max(max).optional().or(z.literal(""));

// The website form asks only for product, pieces, email and WhatsApp number.
export const quoteSchema = z.object({
  business: z.enum(SLUGS as [Slug, ...Slug[]]).default(SITE),
  name: z.string().trim().max(100).default(""),
  company: opt(140),
  email: z.string().trim().toLowerCase().email("Enter a valid email").max(160),
  phone: z.string().trim().max(40).refine((v) => v.replace(/\D/g, "").length >= 7, "Enter your WhatsApp number"),
  country: opt(80),
  companyWebsite: opt(200).refine((v) => !v || /^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(v), "Enter a web address, for example brand.com"),
  category: z.string().trim().min(2, "Enter the product name").max(80),
  quantity: z.coerce.number().int().min(1, "Enter a quantity").max(10_000_000),
  targetPrice: optionalNumber,
  details: z.string().trim().max(4000).default(""),
  utm: z.string().max(2000).optional(),
  referrer: z.string().max(500).optional(),
  fax: z.string().max(200).optional(), // honeypot
}).transform((q) => ({ ...q, name: q.name || q.email }));
export type QuoteInput = z.infer<typeof quoteSchema>;
