import clsx from "clsx";
import { NavLink, type NavLinkProps } from "react-router";
import type { Pokemon } from "../schemas/pokemonListSchemas";

type Props = {
  pokemon: Pokemon;
  ref: ((node: HTMLElement | null) => void) | undefined;
  className?: NavLinkProps["className"];
};

const getSpriteUrl = (pokemonUrl: string) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonUrl.match(/(\d+)\/?$/)?.[1]}.png`;

export default function PokemonListRow({ pokemon, className, ref }: Props) {
  return (
    <li ref={ref} className={clsx(className)}>
      <NavLink
        to={`/pokedex/${encodeURIComponent(pokemon.name)}`}
        className={({ isActive }) =>
          `flex items-center gap-3 capitalize hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-violet-400 ${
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
  );
}
