import {
  PokemonDetailsSchema,
  PokemonListResponseSchema,
} from "./schemas/pokemonListSchemas";

export async function getPokemons({
  limit,
  offset,
}: {
  limit: number;
  offset: number;
}) {
  const result = await fetch(
    `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`,
  );
  if (!result.ok) {
    throw new Error(`Failed to load Pokemon list (${result.status})`);
  }

  const data = await result.json();
  return PokemonListResponseSchema.parse(data);
}

export async function getPokemonDetails(name: string) {
  const result = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(name)}`,
  );
  if (!result.ok) {
    throw new Error(`Failed to load Pokemon details (${result.status})`);
  }

  return PokemonDetailsSchema.parse(await result.json());
}
