import { useInfiniteQuery } from "@tanstack/react-query";
import { getPokemons } from "../api";
import { useOnVisible } from "../hooks/useOnVisible";
import PokemonListRow from "./PokemonListRow";

const PAGE_SIZE = 20;

export default function PokemonList() {
  const {
    data,
    isPending,
    isError,
    error,
    hasNextPage,
    isFetching,
    fetchNextPage,
  } = useInfiniteQuery({
    queryKey: ["pokemons"],
    queryFn: ({ pageParam }) =>
      getPokemons({ limit: PAGE_SIZE, offset: pageParam }),
    initialPageParam: 0,
    getNextPageParam: (lastPage, pages) => {
      const loaded = pages.length * PAGE_SIZE;
      return loaded < lastPage.count ? loaded : undefined;
    },
  });

  const lastItemRef = useOnVisible(() => {
    if (hasNextPage && !isFetching) void fetchNextPage();
  });

  const pokemons = data?.pages.flatMap((page) => page.results) ?? [];

  return (
    <section
      aria-label="Pokémon list"
      className="min-h-0 w-full flex-1 overflow-y-auto sm:h-full sm:w-1/2 sm:flex-none"
    >
      <ul className="divide-y divide-zinc-700">
        {pokemons.map((pokemon, index) => (
          <PokemonListRow
            key={pokemon.name}
            pokemon={pokemon}
            ref={index === pokemons.length - 1 ? lastItemRef : undefined}
          ></PokemonListRow>
        ))}
      </ul>
      <p className="p-4 text-center text-sm" aria-live="polite">
        {isError && `Could not load Pokemon: ${error.message}`}
        {(isPending || isFetching) && "Loading Pokemon..."}
      </p>
    </section>
  );
}
