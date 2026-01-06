import mongoose, { HydratedDocument, InferSchemaType, Model, model, Schema, Types } from "mongoose";

export const OfferSchema = new Schema(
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
    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "cancelled"],
      default: "pending",
    },
    meetupLocation: {
      type: String,
      required: true,
    },
    buyerNote: {
      type: String,
      required: true,
    },
    cancelReason: {
      // reason ng seller bakit nya cinancel
      type: String,
      required: false,
    },
    respondedAt: {
      type: Date,
      required: false,
    },
  },
  { timestamps: true }
);

type OfferSchemaType = InferSchemaType<typeof OfferSchema>;
interface OfferRaw extends OfferSchemaType {
  _id: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}
export type IOffer = HydratedDocument<OfferRaw>;
export const OfferModel: Model<OfferRaw> = mongoose.models.Offer || model("Offer", OfferSchema);
