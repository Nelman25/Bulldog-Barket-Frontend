/* eslint-disable @next/next/no-img-element */
import defaultProfile from "@/public/defaultProfile.svg";
import { Input } from "@/src/components/ui/input";
import { Bell, Bookmark, Search } from "lucide-react";
import { User } from "next-auth";
import { FaHouse } from "react-icons/fa6";
import { IoStorefrontOutline } from "react-icons/io5";

export default async function FeedHeader({ user }: { user: User }) {
  return (
    <header className="h-15 py-4 w-full sticky top-0 right-0 z-20 bg-brand-primary">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex space-x-2 items-center">
          <IoStorefrontOutline className="text-brand-accent" size={24} />
          <h1 className="font-bold text-white text-xl">Bulldog Barket</h1>
        </div>

        <div className="w-full max-w-137.5 relative">
          <Search
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"
            size={20}
          />
          <Input
            className="px-10 bg-white rounded-full border"
            placeholder="Search for uniforms, food, etc..."
          />
        </div>

        <div className="flex space-x-4 items-center">
          <button>
            <FaHouse className="text-white" size={24} />
          </button>
          <button>
            <Bookmark className="text-white" fill="white" size={24} />
          </button>
          <button>
            <Bell className="text-white" fill="white" size={24} />
          </button>

          <div className="size-8 border border-brand-accent rounded-full overflow-hidden">
            <img src={user.avatarUrl || defaultProfile} alt="user profile" width={32} height={32} />
          </div>
        </div>
      </div>
    </header>
  );
}
