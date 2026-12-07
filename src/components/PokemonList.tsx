import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { getPokemons } from "../api";
import PokemonCard from "./cards/PokemonCard";
import Skeleton from "./Skeleton";

const CARD_WIDTH = 256;
const CARD_HEIGHT = 260;
const GAP = 16;

export default function PokemonList() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [searchParams] = useSearchParams();
  const offsetParam = searchParams.get("offset");
  const parsedOffset = Number(offsetParam);
  const invalidOffset =
    offsetParam !== null &&
    (!/^\d+$/.test(offsetParam) || !Number.isSafeInteger(parsedOffset));
  const offset = offsetParam === null || invalidOffset ? 0 : parsedOffset;

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const observer = new ResizeObserver(([entry]) => {
      setSize({ width: entry.contentRect.width, height: entry.contentRect.height });
    });
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  const columns = Math.max(1, Math.floor((size.width + GAP) / (CARD_WIDTH + GAP)));
  const rows = Math.max(1, Math.floor((size.height + GAP) / (CARD_HEIGHT + GAP)));
  const limit = columns * rows;
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["pokemons", limit, offset],
    queryFn: () => getPokemons({ limit, offset }),
    enabled: size.width > 0 && size.height > 0,
  });

  const arrowClass =
    "flex h-12 w-full items-center justify-center rounded text-3xl text-violet-400";
  const activeArrowClass = `${arrowClass} hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-violet-400`;

  return (
    <main className="grid h-dvh min-h-0 grid-cols-[2.5rem_minmax(0,1fr)_2.5rem] grid-rows-[auto_minmax(0,1fr)_auto] items-center gap-2 p-2">
      <h1 className="col-span-3 text-center text-2xl font-bold">POKEDEX</h1>
      <nav aria-label="Previous page">
        {offset > 0 ? (
          <Link className={activeArrowClass} to={`/pokedex?offset=${Math.max(0, offset - limit)}`} aria-label="Previous page">
            &#8249;
          </Link>
        ) : (
          <span className={`${arrowClass} opacity-30`} aria-hidden="true">&#8249;</span>
        )}
      </nav>
      <div
        ref={gridRef}
        className="flex h-full min-h-0 w-full flex-wrap content-center justify-center gap-[16px]"
      >
        {isPending && size.width > 0 && size.height > 0 &&
          Array.from({ length: limit }, (_, index) => (
            <div
              key={index}
              aria-hidden="true"
              className="flex shrink-0 flex-col items-center gap-2 overflow-hidden rounded-xl bg-zinc-900 p-3 text-zinc-700"
              style={{
                width: Math.min(CARD_WIDTH, size.width),
                height: Math.min(CARD_HEIGHT, size.height),
              }}
            >
              <Skeleton className="h-7 w-2/3 shrink-0" />
              <Skeleton className="h-36 min-h-0 w-36 max-w-full" />
            </div>
          ))}
        {data?.results.map((pokemon) => (
          <div
            key={pokemon.url}
            className="shrink-0"
            style={{
              width: Math.min(CARD_WIDTH, size.width),
              height: Math.min(CARD_HEIGHT, size.height),
            }}
          >
            <PokemonCard pokemon={pokemon} offset={offset} />
          </div>
        ))}
      </div>
      <nav aria-label="Next page">
        {data && offset + data.results.length < data.count && data.results.length > 0 ? (
          <Link className={activeArrowClass} to={`/pokedex?offset=${offset + limit}`} aria-label="Next page">
            &#8250;
          </Link>
        ) : (
          <span className={`${arrowClass} opacity-30`} aria-hidden="true">&#8250;</span>
        )}
      </nav>
      <div className="col-span-3 text-center text-sm" aria-live="polite">
        {invalidOffset && "Invalid page offset; showing the first page. "}
        {isPending && "Loading Pokemon..."}
        {isError && `Could not load Pokemon: ${error.message}`}
        {data && (data.results.length > 0
          ? `Showing ${offset + 1}–${offset + data.results.length} of ${data.count}`
          : "No Pokemon on this page.")}
      </div>
    </main>
  );
}
