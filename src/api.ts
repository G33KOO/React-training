import { PokemonListSchema } from "./schemas/pokemonListSchemas";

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
