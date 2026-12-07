import { useState } from "react";
import { Link } from "react-router";
import type { Pokemon } from "../../schemas/pokemonListSchemas";
import Card from "./Card";

type Props = {
  pokemon: Pokemon;
  offset: number;
};

export default function PokemonCard({ pokemon, offset }: Props) {
  const [imageError, setImageError] = useState(false);
  const id = pokemon.url.match(/\/pokemon\/(\d+)\/?$/)?.[1];

  return (
    <Link
      to={`/pokedex/${encodeURIComponent(pokemon.name)}`}
      state={{ listSearch: `?offset=${offset}` }}
      className="block h-full min-h-0 rounded-xl hover:ring-2 hover:ring-violet-400 motion-safe:transition motion-safe:hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
    >
      <Card title={pokemon.name}>
        {id && !imageError ? (
          <img
            className="mx-auto h-36 max-h-full w-36 max-w-full object-contain"
            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
            alt={pokemon.name}
            onError={() => setImageError(true)}
          />
        ) : (
          <p>Image unavailable.</p>
        )}
      </Card>
    </Link>
  );
}
