import { useQuery } from "@tanstack/react-query";
import { Link, useLocation } from "react-router";
import { getPokemonDetails } from "../api";

type Props = {
  name: string;
};

export default function PokemonDetails({ name }: Props) {
  const url = `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(name)}`;
  const { search } = useLocation();
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["pokemon", url],
    queryFn: () => getPokemonDetails(url),
  });

  return (
    <main className="mx-auto flex h-dvh w-full max-w-xl flex-col p-4 text-left">
      <Link to={`/pokedex${search}`} className="self-start rounded bg-zinc-800 px-4 py-2 text-white">
        Return to Pokédex
      </Link>
      {isPending && <p className="mt-4">Loading Pokemon details...</p>}
      {isError && <p className="mt-4">Could not load Pokemon: {error.message}</p>}
      {data && (
        <div className="mt-4 min-h-0 rounded-xl bg-zinc-900 p-4 text-white">
          <h1 className="text-3xl font-semibold capitalize">{data.name}</h1>
          {data.sprites.front_default ? (
            <img
              className="h-[min(12rem,20dvh)] w-[min(12rem,20dvh)] object-contain"
              src={data.sprites.front_default}
              alt={data.name}
            />
          ) : (
            <p>No image available.</p>
          )}
          <p>Number: {data.id}</p>
          <p>Height: {data.height / 10} m</p>
          <p>Weight: {data.weight / 10} kg</p>
          <p>Types: {data.types.map(({ type }) => type.name).join(", ")}</p>
          <p>Abilities: {data.abilities.map(({ ability }) => ability.name).join(", ")}</p>
        </div>
      )}
    </main>
  );
}
