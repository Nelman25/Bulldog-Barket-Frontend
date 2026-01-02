"use client";

import { formatListingTimeAgo } from "@/src/lib/utils/time";
import { ListingSeller } from "@/src/types/listing";
import Image from "next/image";
import BookmarkButton from "./bookmark-button";

type ListingCardHeaderProps = {
  listingId: string;
  seller: ListingSeller;
  timestamp: Date;
  isFavorite: boolean;
};

export default function ListingCardHeader({
  listingId,
  seller,
  timestamp,
  isFavorite,
}: ListingCardHeaderProps) {
  const { avatarUrl, name, course, yearLevel, campus } = seller;

  return (
    <div className="w-full px-4 flex justify-between">
      <div className="flex space-x-3">
        <Image
          src={avatarUrl}
          alt={`${name}'s avatar`}
          className="rounded-full"
          width={42}
          height={42}
        />

        <div className="">
          <h3 className="text-black font-bold text-sm">
            {name} •{" "}
            <span className="font-normal text-gray-500 text-xs">
              {yearLevel} {course}
            </span>
          </h3>

          <span className="text-xs text-gray-500">
            {formatListingTimeAgo(timestamp)} • {campus}
          </span>
        </div>
      </div>

      <BookmarkButton listingId={listingId} isFavorite={isFavorite} />
    </div>
  );
}
