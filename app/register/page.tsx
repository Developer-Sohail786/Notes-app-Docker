"use client";

import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import Link from "next/link";

type RegisterForm={
  email: string,
  password: string
}

export default function RegisterPage() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>();

  const onSubmit = async (data: RegisterForm) => {
    try {
      const response = await fetch("api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
     
      
      const result = await response.json();


      if (!response.ok) {
        setError("root", {
          type: "server",
          message: result.message || "Registration failed",
        });
        return;
      }

      router.push("/login?registered=true");
    } catch (error) {
      setError("root", {
        type: "server",
        message: "Something went wrong, try again",
      });
    }
  };

 return (
  <div className="min-h-screen flex items-center justify-center px-4">
    <div className="w-full max-w-sm border rounded-lg p-6 bg-background">

      <div className="mb-6 text-center space-y-1">
        <h1 className="text-2xl font-semibold">Create an account</h1>
        <p className="text-sm text-muted-foreground">
          Enter your email and password to register
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
      >
        {/* Email */}
        <div className="space-y-1">
          <input
            className="h-10 w-full rounded-md border px-3 text-sm bg-background"
            placeholder="Email"
            {...register("email", {
              required: "Field can't be empty",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email",
              },
            })}
          />
          {errors.email && (
            <p className="text-xs text-destructive">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Password */}
        <div className="space-y-1">
          <input
            type="password"
            className="h-10 w-full rounded-md border px-3 text-sm bg-background"
            placeholder="Password"
            {...register("password", {
              required: "Field can't be empty",
              minLength: { value: 8, message: "Minimum 8 characters" },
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

        {/* Register button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="h-10 rounded-md bg-primary text-primary-foreground text-sm font-medium cursor-pointer"
        >
          {isSubmitting ? "Creating account..." : "Sign up"}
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
        Already have an account?{" "}
        <Link href="/login" className="text-primary underline-offset-4 hover:underline">
          Login
        </Link>
      </p>
    </div>
  </div>
);

}
