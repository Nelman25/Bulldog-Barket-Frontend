import { Avatar, AvatarFallback, AvatarImage } from "@/src/components/ui/avatar";
import { getInitials } from "@/src/lib/utils/index";
import { User } from "next-auth";
import { FaSearch } from "react-icons/fa";
import { FaCamera } from "react-icons/fa6";

export default function FeedComposer({ user }: { user: User }) {
  return (
    <div className="bg-white rounded-2xl border-gray-200 shadow w-full py-6 px-4 mb-6">
      <div className="flex space-x-2">
        {/* TODO: redirect on /profile when the avatar was clicked */}
        <Avatar className="size-10 border border-brand-primary">
          <AvatarImage src={user.avatarUrl} />
          <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
        </Avatar>

        <button className="px-4 w-full text-start bg-gray-100 rounded-full hover:bg-gray-200">
          <span className="text-base text-gray-500">Selling or Looking for something?</span>
        </button>
      </div>

      <div className="mt-4 mb-2 h-px bg-gray-100 rounded-full w-full" />

      <div className="flex justify-between px-4">
        <button className="flex space-x-2 items-center bg-transparent hover:bg-gray-100 rounded-lg px-2 py-1">
          <FaCamera className="text-brand-primary" />
          <span className="text-sm text-gray-700">Sell Item</span>
        </button>

        <button className="flex space-x-2 items-center bg-transparent hover:bg-gray-100 rounded-lg px-2 py-1">
          <FaSearch className="text-brand-accent" />
          <span className="text-sm text-gray-700">Create &apos;LF&apos; Post</span>
        </button>
      </div>
    </div>
  );
}
