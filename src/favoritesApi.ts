import { z } from "zod";
import { FavoriteSchema, type Favorite } from "./schemas/favoriteSchemas";

// Fake backend: same async contract as a real REST API, persisted in localStorage.
const STORAGE_KEY = "favorites";
const LATENCY_MS = 300;

const delay = () => new Promise((resolve) => setTimeout(resolve, LATENCY_MS));

function readAll(): Favorite[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return z.array(FavoriteSchema).parse(raw ? JSON.parse(raw) : []);
  } catch {
    return [];
  }
}

function writeAll(favorites: Favorite[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
}

export async function getFavorites() {
  await delay();
  return readAll();
}

export async function createFavorite(favorite: Favorite) {
  await delay();
  const favorites = readAll();
  if (favorites.some(({ name }) => name === favorite.name)) {
    throw new Error(`${favorite.name} is already a favorite`);
  }
  writeAll([...favorites, favorite]);
  return favorite;
}

export async function updateFavorite(favorite: Favorite) {
  await delay();
  const favorites = readAll();
  if (!favorites.some(({ name }) => name === favorite.name)) {
    throw new Error(`${favorite.name} is not a favorite`);
  }
  writeAll(favorites.map((item) => (item.name === favorite.name ? favorite : item)));
  return favorite;
}

export async function deleteFavorite(name: string) {
  await delay();
  writeAll(readAll().filter((favorite) => favorite.name !== name));
}
