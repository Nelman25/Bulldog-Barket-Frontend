import { Types } from "mongoose";

export interface CommentDoc {
  user: UserComment;
  message: string;
  createdAt: Date;
  _id: Types.ObjectId;
}

export interface UserComment {
  _id: Types.ObjectId;
  name: string;
  studentNumber: string;
  course: string;
  yearLevel: string;
  campus: string;
  avatarUrl: string;
}

export interface Comment extends CommentDoc, UserComment {
  isSeller: boolean;
}
