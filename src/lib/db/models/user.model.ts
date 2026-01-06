import { NU_CAMPUSES } from "@/src/constants/campuses";
import { NU_COURSES } from "@/src/constants/courses";
import { NU_YEAR_LEVELS } from "@/src/constants/yearLevel";
import { getRandomAdventurerAvatar } from "@/src/utils/dicebear";
import mongoose, { HydratedDocument, InferSchemaType, model, Model, Schema, Types } from "mongoose";

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "A user must have a name."],
    },
    studentNumber: {
      type: String,
      required: true,
      unique: true,
      immutable: true,
    },
    course: {
      type: String,
      enum: NU_COURSES,
      required: true,
    },
    yearLevel: {
      type: String,
      enum: NU_YEAR_LEVELS,
      required: [true, "A user must have year level."],
    },
    campus: {
      type: String,
      enum: NU_CAMPUSES,
      required: [true, "A user must have campus."],
      default: "NU-Manila",
    },
    password: {
      type: String,
      required: [true, "A user must have password."],
      minlength: 8,
      select: false,
    },
    avatarUrl: {
      type: String,
      default: getRandomAdventurerAvatar,
    },
    socials: {
      type: {
        messengerLink: { type: String, default: "" },
      },
      default: () => ({ messengerLink: "" }),
    },
    itemsSold: {
      // NOTE: we might not need this here anymore, we can move this to listing tho
      type: Number,
      default: 0,
    },
    totalEarnings: {
      type: Number,
      default: 0,
    },
    rating: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

type UserSchemaType = InferSchemaType<typeof userSchema>;
interface UserRaw extends UserSchemaType {
  _id: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}
export type IUser = HydratedDocument<UserRaw>;
export const UserModel: Model<UserRaw> = mongoose.models.User || model("User", userSchema);
