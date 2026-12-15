import { NU_CAMPUSES } from "@/src/constants/campuses";
import { NU_COURSES } from "@/src/constants/courses";
import { NU_YEAR_LEVELS } from "@/src/constants/yearLevel";
import { z } from "zod";

export const loginSchema = z.object({
  studentNumber: z.string().min(1, "Student Number is required"),
  password: z.string().min(1, "Password is required"),
});

export const signupSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(50, "Name is too long"),
  studentNumber: z
    .string()
    .regex(
      /^\d{4}-\d{5,7}$/,
      "Student number must be in the format YYYY-NNNNN (5-7 digits after dash)",
    ),
  course: z.enum(NU_COURSES),
  yearLevel: z.enum(NU_YEAR_LEVELS),
  campus: z.enum(NU_CAMPUSES),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Must contain at least one uppercase letter")
    .regex(/[a-z]/, "Must contain at least one lowercase letter")
    .regex(/[0-9]/, "Must contain at least one number"),
});

export type SignupInput = z.infer<typeof signupSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
