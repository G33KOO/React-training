import { useQuery } from "@tanstack/react-query";
import { getPokemonDetails } from "../api";
import FavoriteControls from "./FavoriteControls";

type Props = {
  name?: string;
};

const PLACEHOLDER = "—";

export default function PokemonDetails({ name }: Props) {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["pokemon", name],
    queryFn: () => getPokemonDetails(name!),
    enabled: Boolean(name),
  });

  const image = data?.sprites.front_default;
  const rows = [
    ["Number", data?.id],
    ["Height", data && `${data.height / 10} m`],
    ["Weight", data && `${data.weight / 10} kg`],
    ["Types", data?.types.map(({ type }) => type.name).join(", ")],
    ["Abilities", data?.abilities.map(({ ability }) => ability.name).join(", ")],
  ];

  return (
    <aside aria-label="Pokémon details" className="shrink-0 p-2 sm:h-full sm:w-1/2 sm:overflow-y-auto sm:p-4">
      <div className="rounded-xl bg-zinc-900 p-4 sm:h-full">
        <h2 className="text-3xl font-semibold capitalize">
          {data?.name ?? PLACEHOLDER}
        </h2>
        {image ? (
          <img className="h-20 w-20 object-contain sm:h-64 sm:w-64" src={image} alt={data.name} />
        ) : (
          <div className="h-20 w-20 sm:h-64 sm:w-64" role="img" aria-label="No image available" />
        )}
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
          {rows.map(([label, value]) => (
            <div key={label} className="contents">
              <dt className="text-zinc-400">{label}</dt>
              <dd className="capitalize">{value ?? PLACEHOLDER}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-2 text-sm" aria-live="polite">
          {name && isPending && "Loading Pokemon details..."}
          {isError && `Could not load Pokemon: ${error.message}`}
        </p>
        {data && <FavoriteControls key={data.name} name={data.name} />}
      </div>
    </aside>
  );
}
