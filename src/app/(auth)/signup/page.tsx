import { Metadata } from "next";
import SignupPanel from "./_components/signup-panel";
import SignupForm from "./_components/signup-form";

export const metadata: Metadata = {
  title: "Join the Community",
  description:
    "Create your verified student account. Buy, sell, and trade safely within the university campus using your Student ID.",
  openGraph: {
    title: "Join CampusMarket - The Exclusive Student Marketplace",
    description:
      "Turn your old uniforms into cash or find cheap textbooks. verified students only.",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function SignupPage() {
  return (
    <>
      <SignupPanel />
      <SignupForm />
    </>
  );
}
