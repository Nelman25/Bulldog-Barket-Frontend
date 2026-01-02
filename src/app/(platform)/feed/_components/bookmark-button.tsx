"use client";

import { addToFavoritesAction } from "@/src/lib/actions/listing.actions";
import clsx from "clsx";
import { Bookmark } from "lucide-react";
import { startTransition, useOptimistic } from "react";

type BookmarkButtonProps = {
  listingId: string;
  isFavorite: boolean;
};

export default function BookmarkButton({ listingId, isFavorite }: BookmarkButtonProps) {
  const [optimisticFav, setOptimisticFav] = useOptimistic(isFavorite, (state) => !state);

  const handleBookmark = async () => {
    const fallbackValue = isFavorite;

    startTransition(() => {
      setOptimisticFav(!optimisticFav);
    });

    try {
      addToFavoritesAction({ listingId });
    } catch {
      startTransition(() => {
        setOptimisticFav(fallbackValue);
      });
    }
  };

  return (
    <button
      onClick={handleBookmark}
      className={clsx(
        "p-1 self-start cursor-pointer",
        optimisticFav ? "text-brand-accent" : "text-gray-500 hover:text-brand-accent"
      )}
    >
      <Bookmark className="size-5" fill={optimisticFav ? "#ffd400" : "none"} />
    </button>
  );
}
