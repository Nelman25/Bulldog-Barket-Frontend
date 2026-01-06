"use client";

import { Button } from "@/src/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/src/components/ui/field";
import { Input } from "@/src/components/ui/input";
import { paths } from "@/src/config/path";
import { LoginInput, loginSchema } from "@/src/lib/validators/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { IdCard, LockKeyhole } from "lucide-react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

export default function LoginForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginInput) => {
    setIsSubmitting(true);
    setServerError(null);

    const loginResult = await signIn("credentials", {
      studentNumber: data.studentNumber,
      password: data.password,
      redirect: false,
    });

    if (loginResult?.error) {
      setServerError("Invalid student number or password.");
      setIsSubmitting(false);
      return;
    }

    router.push(paths.marketfeed.getHref());
    router.refresh();
  };

  return (
    <div className="w-full p-12 rounded-tr-2xl rounded-br-2xl">
      <form onSubmit={handleSubmit(onSubmit)}>
        <FieldGroup>
          <FieldSet>
            <FieldLegend className="text-2xl! font-bold text-black">Sign In</FieldLegend>
            <FieldDescription className="text-gray-500 text-sm!">
              Access your account using student credentials.{" "}
            </FieldDescription>

            <Field className="mt-5 gap-2">
              <FieldLabel className="font-bold text-black text-sm">Student Number</FieldLabel>

              <div className="relative">
                <Input
                  {...register("studentNumber")}
                  id="studentNumber"
                  placeholder="e.g., 2023-103585"
                  className="px-12 py-3 text-base h-auto border border-gray-400 focus-visible:ring-brand-primary/80 focus-visible:ring-[1px]"
                  required
                />
                <IdCard
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                  strokeWidth={1.25}
                  size={20}
                />
              </div>

              <FieldError>{errors.studentNumber && errors.studentNumber.message}</FieldError>
            </Field>

            <Field className="gap-2">
              <FieldLabel className="font-bold text-black text-sm">Password</FieldLabel>

              <div className="relative">
                <Input
                  {...register("password")}
                  type="password"
                  id="password"
                  placeholder="Enter your password"
                  className="px-12 py-3 text-base h-auto border border-gray-400 focus-visible:ring-brand-primary/80 focus-visible:ring-[1px]"
                  required
                />
                <LockKeyhole
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                  strokeWidth={1.25}
                  size={20}
                />
              </div>

              <div className="text-end">
                <Link href={paths.auth.forgotPassword.getHref()}>
                  <span className="text-brand-primary text-base hover:underline">
                    Forgot Password?
                  </span>
                </Link>
              </div>

              <FieldError>{(errors.password && errors.password.message) || serverError}</FieldError>
            </Field>

            <Button
              disabled={isSubmitting}
              className="h-auto! py-3 mt-5 mb-6 font-bold bg-brand-primary hover:bg-brand-dark text-base"
            >
              Sign In
            </Button>

            <p className="text-slate-700 text-center">
              New to Bulldog Barket?{" "}
              <Link href={paths.auth.signup.getHref()}>
                <span className="font-bold text-brand-primary">Create Account</span>
              </Link>
            </p>
          </FieldSet>
        </FieldGroup>
      </form>
    </div>
  );
}
