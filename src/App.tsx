import PokemonList from "./components/PokemonList";
import PokemonDetails from "./components/PokemonDetails";

function App() {
  const path = window.location.pathname;
  const pokemonMatch = path.match(/^\/pokemon\/([a-z0-9-]+)\/?$/);

  if (pokemonMatch) {
    return <PokemonDetails name={pokemonMatch[1]} />;
  }

  if (path === "/") {
    return <PokemonList />;
  }

  return (
    <div className="p-4">
      <p>Page not found.</p>
      <a href="/" className="underline">Return to Pokédex</a>
    </div>
  );
}

export default App;
