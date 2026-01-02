"use server";

import { ActionResult } from "@/src/types/actions";
import { connectToDatabase } from "../db/mongoose";
import { toggleFavoriteSchema } from "../validators/listing.schema";
import { auth } from "../auth/auth.config";
import { SavedListingModel } from "../db/models/savedListings.model";
import { revalidatePath } from "next/cache";

export async function addToFavoritesAction(data: unknown): Promise<ActionResult> {
  const session = await auth();
  if (!session) {
    return {
      success: false,
      message: "Unauthorized",
    };
  }

  const validated = toggleFavoriteSchema.safeParse(data);
  if (!validated.success) {
    return {
      success: false,
      message: "Invalid input",
    };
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
