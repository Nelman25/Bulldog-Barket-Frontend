"use client";

import { upvoteListingAction } from "@/src/lib/actions/listing.actions";
import clsx from "clsx";
import { Activity, startTransition, useOptimistic } from "react";
import { AiFillLike, AiOutlineLike } from "react-icons/ai";

type UpvoteButtonProps = {
  listingId: string;
  isUpvoted: boolean;
};

export default function UpvoteButton({ listingId, isUpvoted }: UpvoteButtonProps) {
  const [optimisticUpvote, setOptimisticUpvote] = useOptimistic(isUpvoted, (state) => !state);

  const handleUpvote = async () => {
    const fallbackValue = isUpvoted;

    startTransition(() => {
      setOptimisticUpvote(!optimisticUpvote);
    });

    try {
      await upvoteListingAction(listingId);
    } catch {
      startTransition(() => {
        setOptimisticUpvote(fallbackValue);
      });
    }
  };

  return (
    <button
      onClick={handleUpvote}
      className={clsx(
        "flex items-center justify-center space-x-2 mt-2 py-1 hover:text-brand-dark",
        optimisticUpvote ? "text-brand-primary" : "text-gray-500"
      )}
    >
      <Activity mode={!optimisticUpvote ? "visible" : "hidden"}>
        <AiOutlineLike className="size-6" />
      </Activity>
      <Activity mode={optimisticUpvote ? "visible" : "hidden"}>
        <AiFillLike className="size-6" />
      </Activity>

      <span className="text-base">{optimisticUpvote ? "Upvoted" : "Upvote"}</span>
    </button>
  );
}
