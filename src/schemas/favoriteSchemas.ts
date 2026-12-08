import { z } from "zod";

export const FavoriteSchema = z.object({
  name: z.string(),
  note: z.string(),
});
export type Favorite = z.infer<typeof FavoriteSchema>;
