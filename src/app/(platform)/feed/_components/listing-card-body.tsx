/* eslint-disable @next/next/no-img-element */

import { Badge } from "@/src/components/ui/badge";
import { Listing } from "@/src/types/listing";
import { PhilippinePeso } from "lucide-react";
import ContactSellerButton from "./contact-seller-button";
import ListingDescription from "./listing-description";
import OrderNowModal from "./order-modal";
import RequestItemModal from "./request-item-modal";

export default function ListingCardBody({ listing }: { listing: Listing }) {
  const { description } = listing;

  return (
    <div className="w-full px-4">
      <ListingDescription description={description} />

      <div className="border border-gray-200 rounded-2xl overflow-hidden">
        <div className="relative rounded-tl-2xl rounded-tr-2xl overflow-hidden">
          <img src={listing.images[0]} alt="listing images" className="w-full h-auto" />

          <Badge className="bg-gray-100 text-gray-500 absolute top-2 left-2">
            {listing.category}
          </Badge>

          <div className="absolute bottom-0 left-0 flex items-center text-lg text-brand-accent font-bold bg-brand-primary px-4 py-2 rounded-tr-2xl">
            <PhilippinePeso className="size-4" />
            {listing.price}
          </div>
        </div>

        <div className="border-t border-t-gray-200 bg-gray-50 px-4 pt-3 pb-2">
          <h1 className="text-lg font-bold text-black">{listing.name}</h1>

          <div className="grid grid-cols-3 gap-4 mt-3">
            {listing.type === "single" && (
              <RequestItemModal
                listingId={listing.id}
                itemName={listing.name}
                sellerName={listing.seller.name}
              />
            )}
            {listing.type === "bulk" && (
              <OrderNowModal
                listingId={listing.id}
                itemName={listing.name}
                price={listing.price}
                stock={listing.stocks}
              />
            )}
            <ContactSellerButton link={listing.seller.messengerLink} />
          </div>

          <p className="text-xs text-gray-500 text-center mt-2">
            {listing.type === "single"
              ? "Seller approval required for single items."
              : "Stocks reserved automatically. Pay on meetup."}
          </p>
        </div>
      </div>
    </div>
  );
}
