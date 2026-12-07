import type { Pokemon } from "../../schemas/pokemonListSchemas";
import Card from "./Card";

type Props = {
  pokemon: Pokemon;
};

export default function PokemonCard({ pokemon }: Props) {
  return <Card title={pokemon.name}>{pokemon.url}</Card>;
}
