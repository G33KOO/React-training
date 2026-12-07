import { Link, Navigate, Route, Routes, useLocation, useParams } from "react-router";
import PokemonList from "./components/PokemonList";
import PokemonDetails from "./components/PokemonDetails";

function NotFound() {
  return (
    <div className="p-4">
      <p>Page not found.</p>
      <Link to="/pokedex" className="underline">Return to Pokédex</Link>
    </div>
  );
}

function PokemonDetailsRoute() {
  const { name } = useParams();
  const { pathname, search, hash } = useLocation();
  const params = new URLSearchParams(search);
  const offset = params.get("offset");

  if (offset !== null) {
    params.delete("offset");
    const listSearch = new URLSearchParams({ offset }).toString();
    return (
      <Navigate
        to={{ pathname, search: params.toString(), hash }}
        state={{ listSearch: `?${listSearch}` }}
        replace
      />
    );
  }

  return name ? <PokemonDetails name={name} /> : <NotFound />;
}

function RootRedirect() {
  const { search } = useLocation();
  return <Navigate to={`/pokedex${search}`} replace />;
}

function LegacyPokemonRedirect() {
  const { name } = useParams();
  const { search } = useLocation();
  return name ? (
    <Navigate to={`/pokedex/${encodeURIComponent(name)}${search}`} replace />
  ) : (
    <NotFound />
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<RootRedirect />} />
      <Route path="/pokedex" element={<PokemonList />} />
      <Route path="/pokedex/:name" element={<PokemonDetailsRoute />} />
      <Route path="/pokemon/:name" element={<LegacyPokemonRedirect />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
