import { Metadata } from "next";
import LoginPanel from "./_components/login-panel";
import LoginForm from "./_components/login-form";

export const metadata: Metadata = {
  title: "Login",
  description:
    "Securely access your Bulldog Barket dashboard to manage listings, track orders, and connect with fellow Nationalians.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginPage() {
  return (
    <>
      <LoginPanel />
      <LoginForm />
    </>
  );
}
