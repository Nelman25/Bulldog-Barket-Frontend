"use server";

import { UserModel } from "@/src/lib/db/models/user.model";
import { connectToDatabase } from "@/src/lib/db/mongoose";
import { signupSchema, type SignupInput } from "@/src/lib/validators/auth.schema";
import { ActionResult } from "@/src/types/actions";
import bcrypt from "bcryptjs";

export async function signupAction(data: SignupInput): Promise<ActionResult> {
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
