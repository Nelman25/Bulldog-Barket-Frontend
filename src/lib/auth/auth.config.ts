import { env } from "@/src/config/env";
import bcrypt from "bcryptjs";
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { UserModel } from "../db/models/user.model";
import { connectToDatabase } from "../db/mongoose";
import { loginSchema } from "../validators/auth.schema";
import type { JWT } from "next-auth/jwt";

export const { auth, handlers, signIn, signOut } = NextAuth({
  secret: env.AUTH_SECRET,

  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        studentNumber: { type: "text" },
        password: { type: "password" },
      },

      async authorize(credentials) {
        const validated = loginSchema.safeParse(credentials);
        if (!validated.success) return null;

        const { studentNumber, password } = validated.data;

        await connectToDatabase();

        const user = await UserModel.findOne({ studentNumber }).select("+password").lean();
        if (!user) return null;

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) return null;

        return {
          id: user._id.toString(),
          name: user.name,
          studentNumber: user.studentNumber,
          course: user.course.toString(),
          yearLevel: user.yearLevel.toString(),
          campus: user.campus.toString(),
          avatarUrl: user.avatarUrl,
          socials: user.socials,
          itemsSold: user.itemsSold,
        };
      },
    }),
  ],

  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60,
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.studentNumber = user.studentNumber;
        token.name = user.name;
        token.course = user.course;
        token.yearLevel = user.yearLevel;
        token.campus = user.campus;
        token.avatarUrl = user.avatarUrl;
        token.socials = user.socials;
        token.itemsSold = user.itemsSold;
      }

      return token;
    },

    async session({ session, token }) {
      session.user.id = token.id;
      session.user.studentNumber = token.studentNumber;
      session.user.name = token.name;
      session.user.course = token.course;
      session.user.yearLevel = token.yearLevel;
      session.user.campus = token.campus;
      session.user.avatarUrl = token.avatarUrl;
      session.user.socials = token.socials;
      session.user.itemsSold = token.itemsSold;

      return session;
    },
  },

  pages: {
    signIn: "/auth/login",
  },
});
