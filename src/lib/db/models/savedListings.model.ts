import mongoose, { HydratedDocument, InferSchemaType, Model, model, Schema, Types } from "mongoose";

export const SavedListingSchema = new Schema(
  {
    listing: {
      type: Types.ObjectId,
      required: true,
      ref: "Listing",
    },
    buyer: {
      type: Types.ObjectId,
      required: true,
      ref: "User",
    },
  },
  { timestamps: true }
);

SavedListingSchema.index({ buyer: 1, listing: 1 }, { unique: true });

type SavedListingRaw = InferSchemaType<typeof SavedListingSchema>;
export type ISavedListing = HydratedDocument<SavedListingRaw>;
export const SavedListingModel: Model<ISavedListing> =
  mongoose.models.SavedListing || model("SavedListing", SavedListingSchema);
