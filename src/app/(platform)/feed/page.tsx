import { auth } from "@/src/lib/auth/auth.config";
import { listingQuerySchema } from "@/src/lib/validators/listing.schema";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import FeedHeader from "./_components/feed-header";
import ListingFeed from "./_components/listing-feed";

export const metadata: Metadata = {
  title: "Market Feed | Bulldog Barket",
  description: "Stay updated with the latest market trends and insights on Bulldog Barket.",
};

export default async function MarketFeed(props: {
  searchParams: Promise<{ page?: string; limit?: string; sort?: string }>;
}) {
  const session = await auth();
  if (!session) redirect("/login");

  const searchParams = await props.searchParams;
  const validatedParams = listingQuerySchema.safeParse(searchParams);

  if (validatedParams.error) {
    return <div>Invalid query parameters.</div>;
  }

  return (
    <div className="min-w-screen min-h-screen bg-gray-50 dark:bg-gray-900">
      <FeedHeader user={session.user} />

      <main className="max-w-7xl mx-auto grid grid-cols-12 gap-6 my-6 relative">
        <aside className="w-full border rounded-lg bg-white p-4 col-span-3 sticky top-10 right-10">
          Quick Shortcuts
        </aside>

        {/* NOTE: I NEED TO DISPLAY THIS WITH SUSPENSE AND LISTINGS SKELETONS */}
        <section className="col-span-6">
          <Suspense fallback={<div>Loading listings...</div>}>
            <ListingFeed options={validatedParams.data} />
          </Suspense>
        </section>

        <aside className="col-span-3 border p-4 rounded-lg bg-white">Top Sellers</aside>
      </main>
    </div>
  );
}
