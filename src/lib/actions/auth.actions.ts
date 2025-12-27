"use server";

import bcrypt from "bcryptjs";
import { UserModel } from "../db/models/user.model";
import { connectToDatabase } from "../db/mongoose";
import { signupSchema, type SignupInput } from "../validators/auth";

type SignupResult = { success: true } | { success: false; message: string };

export async function signupAction(data: SignupInput): Promise<SignupResult> {
  try {
    const validated = signupSchema.safeParse(data);

    if (!validated.success) {
      const firstError = validated.error;
      return {
        success: false,
        message: `Invalid input. ${firstError.message}`,
      };
    }

    const { name, course, campus, yearLevel, password, studentNumber } = validated.data;

    await connectToDatabase();

    const existingUser = await UserModel.findOne({ studentNumber }).lean();

    if (existingUser) {
      return {
        success: false,
        message: "Student number is already registered.",
      };
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await UserModel.create({
      name,
      course,
      campus,
      yearLevel,
      studentNumber,
      password: hashedPassword,
    });

    return { success: true };
  } catch (error) {
    console.error("Signup error:", error);
    return {
      success: false,
      message: "An unexpected error occurred. Please try again.",
    };
  }
}
