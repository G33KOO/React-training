import { useState, type SubmitEvent } from "react";
import { useFavoriteMutations, useFavorites } from "../hooks/useFavorites";

type Props = {
  name: string;
};

export default function FavoriteControls({ name }: Props) {
  const { data: favorites } = useFavorites();
  const { create, update, remove } = useFavoriteMutations();
  const favorite = favorites?.find((item) => item.name === name);
  const [draft, setDraft] = useState<string>();
  const note = draft ?? favorite?.note ?? "";
  const error = create.error ?? update.error ?? remove.error;
  const isPending = create.isPending || update.isPending || remove.isPending;

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    update.mutate({ name, note }, { onSuccess: () => setDraft(undefined) });
  }

  if (!favorites) return null;

  return (
    <section aria-label="Favorite" className="mt-4 border-t border-zinc-700 pt-4">
      {favorite ? (
        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
          <label className="flex flex-col gap-1 text-sm">
            Note
            <input
              className="rounded bg-zinc-800 px-2 py-1"
              value={note}
              onChange={(event) => setDraft(event.target.value)}
            />
          </label>
          <div className="flex gap-2">
            <button type="submit" disabled={isPending} className="rounded bg-violet-600 px-3 py-1 disabled:opacity-50">
              Save note
            </button>
            <button
              type="button"
              disabled={isPending}
              onClick={() => remove.mutate(name)}
              className="rounded bg-zinc-700 px-3 py-1 disabled:opacity-50"
            >
              Remove favorite
            </button>
          </div>
        </form>
      ) : (
        <button
          type="button"
          disabled={isPending}
          onClick={() => create.mutate({ name, note: "" })}
          className="rounded bg-violet-600 px-3 py-1 disabled:opacity-50"
        >
          Add to favorites
        </button>
      )}
      {error && <p role="alert" className="mt-2 text-sm">{error.message}</p>}
    </section>
  );
}
