"use client";

import { Button } from "@/src/components/ui/button";
import { Checkbox } from "@/src/components/ui/checkbox";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import { paths } from "@/src/config/path";
import { NU_CAMPUSES } from "@/src/constants/campuses";
import { NU_COURSES } from "@/src/constants/courses";
import { NU_YEAR_LEVELS } from "@/src/constants/yearLevel";
import { signupAction } from "@/src/lib/actions/auth.actions";
import { SignupInput, signupSchema } from "@/src/lib/validators/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { IdCard, Landmark, LockKeyhole, UserRound } from "lucide-react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

export default function SignupForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<SignupInput>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupInput) => {
    setIsSubmitting(true);
    setServerError(null);

    const result = await signupAction(data);

    if (!result.success) {
      setServerError(result.message);
      setIsSubmitting(false);
      return;
    }

    const loginResult = await signIn("credentials", {
      studentNumber: data.studentNumber,
      password: data.password,
      redirect: false,
    });

    if (loginResult?.error) {
      setServerError("Account created, but automatic login failed. Please login manually.");
      setIsSubmitting(false);
      router.push(paths.auth.login.getHref());
      return;
    }

    router.push(paths.marketfeed.getHref());
    router.refresh();
  };

  return (
    <div className="w-full p-12 pb-24 rounded-tr-2xl rounded-br-2xl">
      <form onSubmit={handleSubmit(onSubmit)}>
        <FieldGroup>
          <FieldSet>
            <FieldLegend className="text-2xl! font-bold text-black">
              Create your account
            </FieldLegend>

            <FieldDescription className="text-gray-500 text-sm!">
              All transactions are secure and encrypted
            </FieldDescription>

            <FieldError className="mt-4 bg-red-50 border border-red-200 text-error-main px-4 py-3 rounded-md text-sm">
              {serverError}
            </FieldError>

            <FieldGroup className="mt-4">
              <Field className="gap-2">
                <FieldLabel className="font-bold text-black text-sm" htmlFor="fullname">
                  Full Name
                </FieldLabel>

                <div className="relative">
                  <Input
                    {...register("name")}
                    id="fullname"
                    placeholder="Juan Dela Cruz"
                    className="px-12 py-3 text-base h-auto border border-gray-400 focus-visible:ring-brand-primary/80 focus-visible:ring-[1px]"
                    required
                  />

                  <UserRound
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                    strokeWidth={1.25}
                    size={20}
                  />
                </div>

                <FieldError>{errors.name && errors.name.message}</FieldError>
              </Field>

              <Field className="gap-2">
                <FieldLabel className="font-bold text-black text-sm" htmlFor="studentNumber">
                  Student Number <span className="text-error-main">*</span>
                </FieldLabel>

                <div className="relative">
                  <Input
                    {...register("studentNumber")}
                    className="px-12 py-3 text-base h-auto border border-gray-400 focus-visible:ring-brand-primary/80 focus-visible:ring-[1px]"
                    id="studentNumber"
                    placeholder="e.g., 2023-103585"
                    required
                  />
                  <IdCard
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                    strokeWidth={1.25}
                  />
                </div>

                <FieldDescription>
                  Required for verification. Must be a valid NU ID.
                </FieldDescription>

                <FieldError>{errors.studentNumber && errors.studentNumber.message}</FieldError>
              </Field>

              <div className="grid grid-cols-2 gap-4">
                <Field className="gap-2">
                  <FieldLabel className="font-bold text-black text-sm" htmlFor="course">
                    Course
                  </FieldLabel>

                  <Controller
                    name="course"
                    control={control}
                    render={({ field }) => (
                      <Select onValueChange={field.onChange} value={field.value}>
                        <SelectTrigger id="course" className="px-4 py-3 border border-gray-400">
                          <SelectValue placeholder="BSCS-ML" />
                        </SelectTrigger>
                        <SelectContent>
                          {NU_COURSES.map((course) => (
                            <SelectItem key={course} value={course}>
                              {course}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />

                  <FieldError>{errors.course && errors.course.message}</FieldError>
                </Field>

                <Field className="gap-2">
                  <FieldLabel className="font-bold text-black text-sm" htmlFor="yearLevel">
                    Year
                  </FieldLabel>

                  <Controller
                    name="yearLevel"
                    control={control}
                    render={({ field }) => (
                      <Select onValueChange={field.onChange} value={field.value}>
                        <SelectTrigger id="yearLevel" className="px-4 py-3 border border-gray-400">
                          <SelectValue placeholder="1st Year" />
                        </SelectTrigger>
                        <SelectContent>
                          {NU_YEAR_LEVELS.map((year) => (
                            <SelectItem key={year} value={year}>
                              {year}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />

                  <FieldError>{errors.yearLevel && errors.yearLevel.message}</FieldError>
                </Field>
              </div>
            </FieldGroup>

            <Field className="gap-2">
              <FieldLabel className="font-bold text-black text-sm" htmlFor="campus">
                Campus
              </FieldLabel>

              <Controller
                name="campus"
                control={control}
                render={({ field }) => (
                  <Select onValueChange={field.onChange} value={field.value}>
                    <div className="relative w-full">
                      <SelectTrigger
                        id="campus"
                        className="pl-12 pr-4 py-3 w-full border border-gray-400"
                      >
                        <SelectValue placeholder="NU-Manila" />
                      </SelectTrigger>

                      <Landmark
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                        strokeWidth={1.25}
                        size={20}
                      />
                    </div>
                    <SelectContent>
                      {NU_CAMPUSES.map((campus) => (
                        <SelectItem key={campus} value={campus}>
                          {campus}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />

              <FieldError>{errors.campus && errors.campus.message}</FieldError>
            </Field>

            <Field className="gap-2">
              <FieldLabel className="font-bold text-black text-sm" htmlFor="password">
                Password
              </FieldLabel>

              <div className="relative">
                <Input
                  {...register("password")}
                  id="password"
                  type="password"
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

              <FieldError>{errors.password && errors.password.message}</FieldError>
            </Field>

            <Field orientation="horizontal" className="mt-4">
              <Checkbox
                id="terms"
                className="size-6 data-[state=checked]:bg-brand-primary border border-gray-400"
                required
              />
              <FieldLabel htmlFor="terms" className="font-normal text-slate-700 text-base">
                <span>
                  I agree to the
                  <Link href={paths.termsOfService.getHref()}>
                    <span className="text-brand-primary"> Terms of Service </span>
                  </Link>
                  and I certify that I am a bonafide student of National University.{" "}
                </span>
              </FieldLabel>
            </Field>

            <Button
              disabled={isSubmitting}
              type="submit"
              className="bg-brand-primary h-auto! text-base font-bold py-3! mt-6 hover:bg-brand-dark w-full"
            >
              Create Account
            </Button>

            <p className="mt-4 text-slate-700 text-center">
              Already have an account?{" "}
              <Link href={paths.auth.login.getHref()}>
                <span className="font-bold text-brand-primary">Sign In</span>
              </Link>
            </p>
          </FieldSet>
        </FieldGroup>
      </form>
    </div>
  );
}
