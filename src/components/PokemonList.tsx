import { useInfiniteQuery } from "@tanstack/react-query";
import { NavLink } from "react-router";
import { getPokemons } from "../api";
import { useOnVisible } from "../hooks/useOnVisible";

const PAGE_SIZE = 20;

const getSpriteUrl = (pokemonUrl: string) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonUrl.match(/(\d+)\/?$/)?.[1]}.png`;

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
          <li
            key={pokemon.name}
            ref={index === pokemons.length - 1 ? lastItemRef : undefined}
          >
            <NavLink
              to={`/pokedex/${encodeURIComponent(pokemon.name)}`}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-1 capitalize hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-violet-400 ${
                  isActive ? "bg-zinc-800 text-violet-400" : ""
                }`
              }
            >
              <img
                className="h-14 w-14 object-contain"
                src={getSpriteUrl(pokemon.url)}
                alt={pokemon.name}
                loading="lazy"
              />
              {pokemon.name}
            </NavLink>
          </li>
        ))}
      </ul>
      <p className="p-4 text-center text-sm" aria-live="polite">
        {isError && `Could not load Pokemon: ${error.message}`}
        {(isPending || isFetching) && "Loading Pokemon..."}
      </p>
    </section>
  );
}
