import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session extends DefaultSession {
    user: User & DefaultSession["user"];
  }

  interface User {
    id: string;
    name: string;
    studentNumber: string;
    course: string;
    yearLevel: string;
    campus: string;
    avatarUrl: string;
    itemsSold: number;
    socials: {
      messengerLink: string;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    name: string;
    studentNumber: string;
    course: string;
    yearLevel: string;
    campus: string;
    avatarUrl: string;
    itemsSold: number;
    socials: {
      messengerLink: string;
    };
  }
}
