import Handshake from "@/public/handshake.svg";
import Star from "@/public/star.svg";
import StudentID from "@/public/studentID.svg";

type Feature = {
  icon: any;
  title: string;
  description: string;
};
  
export const FEATURES: Feature[] = [
  {
    icon: StudentID,
    title: "Verified Students Only",
    description:
      "Every user is verified via Student Number. Say goodbye to scammers and outsiders. You know exactly who you’re dealing with",
  },
  {
    icon: Handshake,
    title: "Safe Campus Meetups",
    description: "Designed for in-campus transactions. Meet at the Garden, Library, or Canteen. Save on shipping fees.",
  },
  {
    icon: Star,
    title: "Reputation System",
    description:
      "Upvote legit sellers and report issues. Out community-driven rating system keeps the marketplace healthy.",
  },
];
