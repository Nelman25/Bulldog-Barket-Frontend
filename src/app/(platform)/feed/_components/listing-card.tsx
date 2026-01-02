import { Card } from "@/src/components/ui/card";
import { Listing } from "@/src/types/listing";
import ListingCardBody from "./listing-card-body";
import ListingCardFooter from "./listing-card-footer";
import ListingCardHeader from "./listing-card-header";

type ListingCardProps = {
  listing: Listing;
  isFavorite: boolean;
};

export default function ListingCard({ listing, isFavorite }: ListingCardProps) {
  const seller = listing.seller;

  return (
    <Card className="py-4 rounded-2xl bg-white shadow gap-4">
      <ListingCardHeader listingId={listing.id} seller={seller} timestamp={listing.createdAt} isFavorite={isFavorite} />
      <ListingCardBody listing={listing} />
      <ListingCardFooter
        commentsCount={listing.commentsCount}
        upvotesCount={listing.upvotesCount}
      />
    </Card>
  );
}
