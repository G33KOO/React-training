import { useQuery } from "@tanstack/react-query";
import { getPokemons } from "../api";
import PokemonCard from "./cards/PokemonCard";

export default function PokemonList() {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["pokemons"],
    queryFn: () => getPokemons({ limit: 100, offset: 0 }),
  });

  if (isPending) return <p>Loading Pokemon...</p>;
  if (isError) return <p>Could not load Pokemon: {error.message}</p>;

  return (
    <div className="flex flex-col gap-8">
      {data.map((pokemon) => (
        <PokemonCard key={pokemon.url} pokemon={pokemon} />
      ))}
    </div>
  );
}
