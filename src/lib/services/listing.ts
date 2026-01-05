import { ClientSession } from "mongoose";
import { IListing, ListingModel } from "../db/models/listing.model";

export async function decrementStock(
  listing: IListing,
  quantity: number,
  session?: ClientSession
): Promise<IListing> {
  const updatedListing = await ListingModel.findOneAndUpdate(
    { _id: listing._id, stocks: { $gte: quantity } },
    [
      {
        $set: {
          stocks: { $subtract: ["$stocks", quantity] },
          status: {
            $cond: [{ $eq: [{ $subtract: ["$stocks", quantity] }, 0] }, "sold", "$status"],
          },
        },
      },
    ],
    { new: true, updatePipeline: true, session: session ?? null }
  );

  if (!updatedListing) {
    throw new Error("Not enough stock for this listing");
  }

  return updatedListing;
}
