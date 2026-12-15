import { Types } from "mongoose";
import { Comment } from "./comment";

export type ListingType = "single" | "bulk";

export interface ListingSeller {
  id: string;
  name: string;
  avatarUrl: string;
  yearLevel: string;
  course: string;
  campus: string;
  messengerLink: string;
}

export interface Listing {
  id: string;
  type: ListingType;
  name: string;
  images: string[];
  price: number;
  category: string;
  description: string;
  stocks: number;
  createdAt: Date;
  upvotesCount: number;
  commentsCount: number;
  isUpvoted: boolean;
  seller: ListingSeller;
}

export interface ListingWithPopulatedComments {
  _id: Types.ObjectId;
  seller: Types.ObjectId;
  comments: Comment[];
}
