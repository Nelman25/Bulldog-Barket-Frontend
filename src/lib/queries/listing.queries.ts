import { Listing, ListingWithPopulatedComments } from "@/src/types/listing";
import { Types } from "mongoose";
import { auth } from "../auth/auth.config";
import { ListingModel } from "../db/models/listing.model";
import { SavedListingModel } from "../db/models/savedListings.model";
import { connectToDatabase } from "../db/mongoose";
import { ListingQuery } from "../validators/listing.schema";

export async function getListings(options: ListingQuery): Promise<Listing[]> {
  const session = await auth();

  if (!session) {
    throw new Error("Unauthorized");
  }

  if (!Types.ObjectId.isValid(session.user.id)) {
    throw new Error("Invalid user ID");
  }

  const userId = new Types.ObjectId(session.user.id);

  await connectToDatabase();

  const { page, limit, sort } = options;
  const skip = (page - 1) * limit;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pipeline: any[] = [];

  pipeline.push({
    $addFields: {
      upvotesCount: { $size: { $ifNull: ["$upvotes", []] } },
      commentsCount: { $size: { $ifNull: ["$comments", []] } },
      isUpvoted: { $in: [userId, "$upvotes"] },
    },
  });

  if (sort === "popular") {
    pipeline.push({ $sort: { upvotesCount: -1, createdAt: -1 } });
  } else {
    pipeline.push({ $sort: { createdAt: -1 } });
  }

  pipeline.push({ $skip: skip });
  pipeline.push({ $limit: limit });
  pipeline.push(
    {
      $lookup: {
        from: "users",
        localField: "seller",
        foreignField: "_id",
        as: "seller",
      },
    },
    { $unwind: "$seller" }
  );
  pipeline.push({
    $project: {
      _id: 0,
      id: { $toString: "$_id" },
      type: 1,
      name: 1,
      images: 1,
      price: 1,
      category: 1,
      description: 1,
      stocks: 1,
      condition: 1,
      createdAt: 1,
      upvotesCount: 1,
      commentsCount: 1,
      isUpvoted: 1,
      seller: {
        id: { $toString: "$seller._id" },
        name: "$seller.name",
        avatarUrl: "$seller.avatarUrl",
        yearLevel: "$seller.yearLevel",
        course: "$seller.course",
        campus: "$seller.campus",
        messengerLink: "$seller.socials.messengerLink",
      },
    },
  });

  const listings = await ListingModel.aggregate(pipeline);
  return listings;
}

export async function getUserFavoriteListingIds() {
  const session = await auth();
  if (!session) throw new Error("Unauthorized");

  await connectToDatabase();

  const favoriteListings = await SavedListingModel.find({ buyer: session.user.id }).lean();
  return favoriteListings.map((listing) => listing.listing);
}

export async function getComments(listingId: string) {
  const session = await auth();
  if (!session) throw new Error("Unauthorized");

  await connectToDatabase();

  const listing = await ListingModel.findById(listingId)
    .select("comments seller")
    .populate("comments.user", "name studentNumber course yearLevel campus avatarUrl")
    .lean<ListingWithPopulatedComments | null>();

  if (!listing) {
    throw new Error("Listing not found.");
  }

  console.log("[<LISTING />]: Logging listing\n", listing);

  const comments = listing.comments;
  const sellerId = listing.seller.toString();

  if (!comments) {
    return [];
  }

  console.log("[<COMMENT />]: Logging comments\n", comments);

  const commentsWithSellerId = comments.map((comment) => {
    return {
      // id: comment._id.toString(),
      message: comment.message,
      createdAt: comment.createdAt,
      isSeller: comment.user._id.toString() === sellerId,
      user: {
        id: comment.user._id.toString(),
        name: comment.user.name,
        avatarUrl: comment.user.avatarUrl,
        course: comment.user.course,
        yearLevel: comment.user.yearLevel,
        campus: comment.user.campus,
      },
    };
  });

  return commentsWithSellerId;
}
