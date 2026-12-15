import { Button } from "@/src/components/ui/button";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogHeader,
} from "@/src/components/ui/dialog";
import { getComments } from "@/src/lib/queries/listing.queries";
import { FaRegComment } from "react-icons/fa6";

type CommentsModalProps = {
  listingId: string;
  commentsCount: number;
  itemName: string;
};

export default async function CommentsModal({
  commentsCount,
  itemName,
  listingId,
}: CommentsModalProps) {
  const comments = await getComments(listingId);

  console.log("[<CommentsModal />]: Logging comments\n", comments);
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="flex items-center justify-center space-x-2 bg-transparent hover:bg-transparent hover:text-gray-700 text-gray-500 mt-2 py-1">
          <FaRegComment className="size-6" />
          <span className="text-base">Comment</span>
        </Button>
      </DialogTrigger>

      <DialogContent className="px-0 py-4 bg-white sm:max-w-106.25">
        <DialogHeader className="px-4">
          <DialogTitle className="text-black font-bold text-base">
            Comments <span className="text-gray-500">({commentsCount})</span>
          </DialogTitle>

          <div className="w-full bg-gray-50 pl-4 py-1">
            <span className="text-xs font-bold text-gray-500">{itemName}</span>
          </div>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
