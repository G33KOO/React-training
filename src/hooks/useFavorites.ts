import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createFavorite,
  deleteFavorite,
  getFavorites,
  updateFavorite,
} from "../favoritesApi";

const QUERY_KEY = ["favorites"];

export function useFavorites() {
  return useQuery({ queryKey: QUERY_KEY, queryFn: getFavorites });
}

export function useFavoriteMutations() {
  const queryClient = useQueryClient();
  const onSuccess = () => queryClient.invalidateQueries({ queryKey: QUERY_KEY });

  return {
    create: useMutation({ mutationFn: createFavorite, onSuccess }),
    update: useMutation({ mutationFn: updateFavorite, onSuccess }),
    remove: useMutation({ mutationFn: deleteFavorite, onSuccess }),
  };
}
