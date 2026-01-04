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

type SavedListingSchemaType = InferSchemaType<typeof SavedListingSchema>;
interface SavedListingRaw extends SavedListingSchemaType {
  _id: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}
export type ISavedListing = HydratedDocument<SavedListingRaw>;
export const SavedListingModel: Model<SavedListingRaw> =
  mongoose.models.SavedListing || model("SavedListing", SavedListingSchema);
