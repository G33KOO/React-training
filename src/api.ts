import {
  PokemonDetailsSchema,
  PokemonListSchema,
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

  const data = await result.json();
  return PokemonListSchema.parse(data.results);
}

export async function getPokemonDetails(url: string) {
  const result = await fetch(url);
  if (!result.ok) {
    throw new Error(`Failed to load Pokemon details (${result.status})`);
  }

  return PokemonDetailsSchema.parse(await result.json());
}
