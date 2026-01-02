import { getListings, getUserFavoriteListingIds } from "@/src/lib/queries/listing.queries";
import { ListingQuery } from "@/src/lib/validators/listing.schema";
import ListingCard from "./listing-card";

export default async function ListingFeed({ options }: { options: ListingQuery }) {
  const [listings, favorites] = await Promise.all([
    getListings(options),
    getUserFavoriteListingIds(),
  ]);

  const favoriteSet = new Set(favorites.map((id) => id.toString()));

  return (
    <div className="space-y-4">
      {listings.map((listing) => (
        <ListingCard key={listing.id} listing={listing} isFavorite={favoriteSet.has(listing.id)} />
      ))}
    </div>
  );
}
