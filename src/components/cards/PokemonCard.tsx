import { useQuery } from "@tanstack/react-query";
import { getPokemonDetails } from "../../api";
import type { Pokemon } from "../../schemas/pokemonListSchemas";
import Card from "./Card";

type Props = {
  pokemon: Pokemon;
};

export default function PokemonCard({ pokemon }: Props) {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["pokemon", pokemon.url],
    queryFn: () => getPokemonDetails(pokemon.url),
  });

  return (
    <a
      href={`/pokemon/${encodeURIComponent(pokemon.name)}`}
      className="block rounded-xl hover:ring-2 hover:ring-violet-400 motion-safe:transition motion-safe:hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
    >
      <Card title={pokemon.name}>
        {isPending && <p>Loading image...</p>}
        {isError && <p>Could not load image: {error.message}</p>}
        {data &&
          (data.sprites.front_default ? (
            <img
              className="mx-auto h-36 w-36"
              src={data.sprites.front_default}
              alt={pokemon.name}
            />
          ) : (
            <p>No image available.</p>
          ))}
      </Card>
    </a>
  );
}
