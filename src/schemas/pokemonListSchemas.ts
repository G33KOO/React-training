import { z } from "zod";

export const PokemonSchema = z.object({
  name: z.string(),
  url: z.string(),
});
export const PokemonListSchema = z.array(PokemonSchema);
export type Pokemon = z.infer<typeof PokemonSchema>;

export const PokemonListResponseSchema = z.object({
  count: z.number().int().nonnegative(),
  results: PokemonListSchema,
});

export const PokemonDetailsSchema = z.object({
  id: z.number(),
  name: z.string(),
  height: z.number(),
  weight: z.number(),
  types: z.array(z.object({ type: z.object({ name: z.string() }) })),
  abilities: z.array(z.object({ ability: z.object({ name: z.string() }) })),
  sprites: z.object({
    front_default: z.string().nullable(),
  }),
});
