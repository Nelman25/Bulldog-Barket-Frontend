"use server";

import { ActionResult } from "@/src/types/actions";
import mongoose, { Types } from "mongoose";
import { revalidatePath } from "next/cache";
import { auth } from "../auth/auth.config";
import { ListingModel } from "../db/models/listing.model";
import { OrderModel } from "../db/models/order.model";
import { connectToDatabase } from "../db/mongoose";
import { decrementStock } from "../services/listing";
import { createOrderSchema } from "../validators/order.schema";

export async function createOrderAction(rawOrder: unknown): Promise<ActionResult> {
  const session = await auth();
  if (!session) {
    return { success: false, message: "Unauthorized" };
  }

  const parsed = createOrderSchema.safeParse(rawOrder);
  if (!parsed.success) {
    console.log("[ERROR]", parsed.error);
    return { success: false, message: "Invalid input" };
  }

  const { listingId, meetupLocation, paymentMethod, quantity } = parsed.data;
  const buyerId = session.user.id;

  if (!Types.ObjectId.isValid(listingId)) {
    return { success: false, message: "Invalid listing ID" };
  }

  await connectToDatabase();

  const dbSession = await mongoose.startSession();
  dbSession.startTransaction();

  try {
    const listing = await ListingModel.findById(listingId).session(dbSession);

    if (!listing) {
      throw new Error("Listing not found");
    }

    if (listing.seller.toString() === buyerId) {
      throw new Error("You cannot buy your own item.");
    }

    if (listing.status !== "available") {
      throw new Error("Listing is not available for purchase.");
    }

    if (listing.stocks < quantity) {
      throw new Error(`Not enough stocks. Only ${listing.stocks} left.`);
    }

    const updatedListing = await decrementStock(listing, quantity, dbSession);

    const totalPrice = updatedListing.price * quantity;
    const newOrder = new OrderModel({
      listing: listingId,
      quantity,
      meetupLocation,
      paymentMethod,
      totalPrice,
      buyer: buyerId,
    });

    await newOrder.save({ session: dbSession });
    await dbSession.commitTransaction();

    revalidatePath("/feed");
    return { success: true };
  } catch (error) {
    await dbSession.abortTransaction();
    console.error("Order Failed: ", error);
    return { success: false, message: `Order failed ${error}` };
  } finally {
    await dbSession.endSession();
  }
}
