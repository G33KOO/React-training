import { Navigate, Route, Routes, useParams } from "react-router";
import PokemonDetails from "./components/PokemonDetails";
import PokemonList from "./components/PokemonList";

function Pokedex() {
  const { name } = useParams();

  return (
    <main className="flex h-dvh flex-col text-left sm:flex-row-reverse">
      <PokemonDetails name={name} />
      <PokemonList />
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/pokedex/:name?" element={<Pokedex />} />
      <Route path="*" element={<Navigate to="/pokedex" replace />} />
    </Routes>
  );
}
