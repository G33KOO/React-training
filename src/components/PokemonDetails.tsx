import { useQuery } from "@tanstack/react-query";
import { getPokemonDetails } from "../api";

type Props = {
  name: string;
};

export default function PokemonDetails({ name }: Props) {
  const url = `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(name)}`;
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["pokemon", url],
    queryFn: () => getPokemonDetails(url),
  });

  return (
    <main className="mx-auto w-full max-w-xl p-4 text-left">
      <a href="/" className="inline-block rounded bg-zinc-800 px-4 py-2 text-white">
        Return to Pokédex
      </a>
      {isPending && <p className="mt-4">Loading Pokemon details...</p>}
      {isError && <p className="mt-4">Could not load Pokemon: {error.message}</p>}
      {data && (
        <div className="mt-4 rounded-xl bg-zinc-900 p-4 text-white">
          <h1 className="text-3xl font-semibold capitalize">{data.name}</h1>
          {data.sprites.front_default ? (
            <img
              className="h-48 w-48"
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
