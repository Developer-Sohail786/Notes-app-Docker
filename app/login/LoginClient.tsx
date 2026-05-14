"use client";

import { useForm } from "react-hook-form";
import Link from "next/link";

import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";

type LoginForm = {
  email: string;
  password: string;
};

export default function LoginClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Redirect after login
  const callbackUrl = searchParams.get("callbackUrl") || "/notes";

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>();

  const onSubmit = async (data: LoginForm) => {
    const result: any = await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false, // disable auto redirect
    });

    //  Invalid credentials
    if (!result.ok) {
      setError("root", {
        type: "server",
        message: result.error || "Invalid email or password",
      });
      return;
    }

    // Login success → redirect
    router.replace(callbackUrl);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-sm border rounded-lg p-6 bg-background">
        <div className="mb-6 text-center space-y-1">
          <h1 className="text-2xl font-semibold">Welcome back</h1>
          <p className="text-sm text-muted-foreground">
            Login to continue to your notes
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          {/* Email */}
          <div className="space-y-1">
            <input
              type="email"
              placeholder="Email"
              className="h-10 w-full rounded-md border px-3 text-sm bg-background"
              {...register("email", {
                required: "Field can't be empty",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invalid email",
                },
              })}
            />
            {errors.email && (
              <p className="text-xs text-destructive">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div className="space-y-1">
            <input
              type="password"
              placeholder="Password"
              className="h-10 w-full rounded-md border px-3 text-sm bg-background"
              {...register("password", {
                required: "Field can't be empty",
              })}
            />
            {errors.password && (
              <p className="text-xs text-destructive">
                {errors.password.message}
              </p>
            )}
          </div>

          {errors.root && (
            <p className="text-xs text-destructive text-center">
              {errors.root.message}
            </p>
          )}

          {/* Login button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="h-10 rounded-md bg-primary text-primary-foreground text-sm font-medium cursor-pointer"
          >
            {isSubmitting ? "Logging in..." : "Login"}
          </button>

          {/* Divider */}
          <div className="relative text-center text-xs text-muted-foreground">
            <span className="bg-background px-2">or</span>
            <div className="absolute inset-x-0 top-1/2 -z-10 h-px bg-border" />
          </div>

          {/* OAuth */}
          <button
            type="button"
            onClick={() => signIn("google", { callbackUrl: "/notes" })}
            className="h-10 rounded-md border text-sm font-medium cursor-pointer"
          >
            Continue with Google
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="text-primary underline-offset-4 hover:underline"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
