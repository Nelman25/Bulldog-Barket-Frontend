import { z } from "zod";

export const listingQuerySchema = z.object({
  page: z
    .string()
    .optional()
    .transform((v) => (v ? Number(v) : 1))
    .pipe(z.number().int().min(1)),
  limit: z
    .string()
    .optional()
    .transform((v) => (v ? Number(v) : 20))
    .pipe(z.number().int().min(20).max(50)),
  sort: z
    .string()
    .optional()
    .transform((v) => v ?? "recent")
    .pipe(z.enum(["recent", "popular"])),
});

export type ListingQuery = z.infer<typeof listingQuerySchema>;

export const toggleFavoriteSchema = z.object({
  listingId: z.string().min(1),
});

export type ToggleFavoriteInput = z.infer<typeof toggleFavoriteSchema>;
