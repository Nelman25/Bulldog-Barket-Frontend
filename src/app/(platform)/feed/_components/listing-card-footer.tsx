import { CircleArrowDown, CircleArrowUp, MessageCircle } from "lucide-react";

type ListingCardFooterProps = {
  upvotesCount: number;
  commentsCount: number;
};

export default function ListingCardFooter({
  upvotesCount = 0,
  commentsCount = 0,
}: ListingCardFooterProps) {
  return (
    <div className="w-full border-t border-t-gray-300 text-xs">
      <div className="flex justify-between items-center py-1 mx-4 border-b border-b-gray-300">
        <UpvotesCount upvotesCount={upvotesCount} />
        <CommentsCount commentsCount={commentsCount} />
      </div>

      <ListingActionButtons />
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

function ListingActionButtons() {
  return (
    <div className="grid grid-cols-3">
      <button className="flex items-center justify-center space-x-2 text-gray-500 mt-2 py-1">
        <CircleArrowUp className="size-6" />
        <span className="text-base">Upvote</span>
      </button>

      <button className="flex items-center justify-center space-x-2 text-gray-500 mt-2 py-1">
        <CircleArrowDown className="size-6" />
        <span className="text-base">Downvote</span>
      </button>

      <button className="flex items-center justify-center space-x-2 text-gray-500 mt-2 py-1">
        <MessageCircle className="size-6" />
        <span className="text-base">Comment</span>
      </button>
    </div>
  );
}
