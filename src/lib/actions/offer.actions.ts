"use server";

import { ActionResult } from "@/src/types/actions";
import { Types } from "mongoose";
import { revalidatePath } from "next/cache";
import { auth } from "../auth/auth.config";
import { ListingModel } from "../db/models/listing.model";
import { OfferModel } from "../db/models/offer.model";
import { connectToDatabase } from "../db/mongoose";
import { createOfferSchema } from "../validators/offer.schema";

export async function createOfferAction(rawOffer: unknown): Promise<ActionResult> {
  const session = await auth();
  if (!session) {
    return { success: false, message: "Unauthorized." };
  }

  const parsed = createOfferSchema.safeParse(rawOffer);
  if (!parsed.success) {
    return { success: false, message: "Invalid input." };
  }

  const { buyerNote, listingId, meetupLocation } = parsed.data;
  const buyerId = session.user.id;

  if (!Types.ObjectId.isValid(listingId)) {
    return { success: false, message: "Invalid listing ID." };
  }

  await connectToDatabase();

  const listing = await ListingModel.findById(listingId);
  const existingOffer = await OfferModel.findOne({
    listing: listingId,
    buyer: buyerId,
    status: "pending",
  });

  if (!listing) {
    return { success: false, message: "Listing not found." };
  }
  if (existingOffer) {
    return { success: false, message: "You already have a pending offer for this listing." };
  }
  if (listing.type !== "single") {
    return { success: false, message: "This endpoint is only for single type listings." };
  }
  if (listing.seller.toString() === buyerId) {
    return { success: false, message: "You cannot request your own item." };
  }
  if (listing.status === "reserved") {
    return { success: false, message: "Listing is already reserved." };
  }
  if (listing.status !== "available") {
    return { success: false, message: "Listing is not available for purchase." };
  }

  await OfferModel.create({
    listing: listingId,
    meetupLocation,
    buyerNote,
    buyer: buyerId,
  });

  revalidatePath("/feed");
  return { success: true };
}
