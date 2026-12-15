import { CircleArrowUp } from "lucide-react";
import { IoShareSocialOutline } from "react-icons/io5";
import { FaRegComment } from "react-icons/fa";
import UpvoteButton from "./upvote-button";
import CommentsModal from "./comments-modal";

type ListingCardFooterProps = {
  upvotesCount: number;
  commentsCount: number;
  isUpvoted: boolean;
  listingId: string;
  itemName: string;
};

export default function ListingCardFooter({
  upvotesCount = 0,
  commentsCount = 0,
  isUpvoted,
  listingId,
  itemName,
}: ListingCardFooterProps) {
  return (
    <div className="w-full border-t border-t-gray-300 text-xs">
      <div className="flex justify-between items-center py-1 mx-4 border-b border-b-gray-300">
        <UpvotesCount upvotesCount={upvotesCount} />
        <CommentsCount commentsCount={commentsCount} />
      </div>

      <ListingActionButtons
        isUpvoted={isUpvoted}
        listingId={listingId}
        commentsCount={commentsCount}
        itemName={itemName}
      />
    </div>
  );
}

function CommentsCount({ commentsCount }: { commentsCount: number }) {
  return (
    <div>
      <span className="text-gray-500 text-sm">
        {commentsCount} comment{commentsCount > 1 ? "s" : ""}
      </span>
    </div>
  );
}

function UpvotesCount({ upvotesCount }: { upvotesCount: number }) {
  return (
    <div className="flex items-center space-x-2">
      <CircleArrowUp className="text-brand-accent size-4" />
      <span className="text-gray-500 text-sm">{upvotesCount} upvotes</span>
    </div>
  );
}

function ListingActionButtons({
  listingId,
  isUpvoted,
  commentsCount,
  itemName,
}: {
  listingId: string;
  isUpvoted: boolean;
  commentsCount: number;
  itemName: string;
}) {
  return (
    <div className="grid grid-cols-3">
      <UpvoteButton listingId={listingId} isUpvoted={isUpvoted} />
      <CommentsModal listingId={listingId} commentsCount={commentsCount} itemName={itemName} />
      <ShareButton />
    </div>
  );
}

function ShareButton() {
  return (
    <button className="flex items-center justify-center space-x-2 text-gray-500 mt-2 py-1">
      <IoShareSocialOutline className="size-6" />
      <span className="text-base">Share</span>
    </button>
  );
}
