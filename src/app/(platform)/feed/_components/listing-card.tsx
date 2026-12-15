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
  const { isUpvoted, id, createdAt, commentsCount, upvotesCount } = listing;

  return (
    <Card className="py-4 rounded-2xl bg-white shadow gap-4">
      <ListingCardHeader
        listingId={id}
        seller={seller}
        timestamp={createdAt}
        isFavorite={isFavorite}
      />
      <ListingCardBody listing={listing} />
      <ListingCardFooter
        commentsCount={commentsCount}
        upvotesCount={upvotesCount}
        isUpvoted={isUpvoted}
        listingId={id}
        itemName={listing.name}
      />
    </Card>
  );
}
