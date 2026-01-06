"use server";

import { ActionResult } from "@/src/types/actions";
import { Types } from "mongoose";
import { revalidatePath } from "next/cache";
import { auth } from "../auth/auth.config";
import { ListingModel } from "../db/models/listing.model";
import { SavedListingModel } from "../db/models/savedListings.model";
import { connectToDatabase } from "../db/mongoose";
import { toggleFavoriteSchema } from "../validators/listing.schema";

export async function addToFavoritesAction(data: unknown): Promise<ActionResult> {
  const session = await auth();
  if (!session) {
    return { success: false, message: "Unauthorized." };
  }

  if (!Types.ObjectId.isValid(session.user.id)) {
    return { success: false, message: "Invalid user ID." };
  }

  const validated = toggleFavoriteSchema.safeParse(data);
  if (!validated.success) {
    return { success: false, message: "Invalid input." };
  }

  if (!Types.ObjectId.isValid(validated.data.listingId)) {
    return { success: false, message: "Invalid listing ID." };
  }

  const { listingId } = validated.data;
  const userId = session.user.id;

  await connectToDatabase();

  try {
    const favorite = await SavedListingModel.findOne({
      listing: listingId,
      buyer: userId,
    });

    if (!favorite) {
      await SavedListingModel.create({
        listing: listingId,
        buyer: userId,
      });

      revalidatePath("/feed");
      return { success: true };
    }

    await SavedListingModel.deleteOne({
      listing: listingId,
      buyer: userId,
    });

    revalidatePath("/feed");
    return { success: true };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      message: "Something went wrong. Please try again later.",
    };
  }
}

export async function upvoteListingAction(listingId: string): Promise<ActionResult> {
  const session = await auth();
  if (!session) {
    return { success: false, message: "Unauthorized" };
  }

  if (!Types.ObjectId.isValid(listingId)) {
    return { success: false, message: "Invalid listing ID" };
  }

  if (!Types.ObjectId.isValid(session.user.id)) {
    return { success: false, message: "Invalid user ID" };
  }

  await connectToDatabase();

  const userId = new Types.ObjectId(session.user.id);
  const listing = await ListingModel.findById(listingId);
  if (!listing) {
    return { success: false, message: "Listing not found" };
  }

  let updatedListing;
  const alreadyUpvoted = listing.upvotes.some((id) => id.equals(userId));

  if (alreadyUpvoted) {
    updatedListing = await ListingModel.findByIdAndUpdate(
      listingId,
      { $pull: { upvotes: userId } },
      { new: true }
    );
  } else {
    updatedListing = await ListingModel.findByIdAndUpdate(
      listingId,
      { $addToSet: { upvotes: userId } },
      { new: true }
    );
  }

  if (!updatedListing) {
    return { success: false, message: "Failed to update listing." };
  }

  revalidatePath("/feed");
  return { success: true };
}
