/**
 * Registration Page
 * New user signup with email/password
 */

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuthStore } from "@/store/auth";
import { register as apiRegister, getCurrentUser } from "@/lib/api/auth";
import { getGoogleOAuthUrl } from "@/lib/api/auth";
import { handleApiError } from "@/lib/api/client";
import { UserRole } from "@/types/auth";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Alert from "@/components/ui/Alert";

// Validation schema matching backend requirements
const registerSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Za-z]/, "Password must contain at least one letter")
    .regex(/[0-9]/, "Password must contain at least one digit"),
  full_name: z.string().min(2, "Full name must be at least 2 characters"),
  phone: z.string().optional(),
  role: z.nativeEnum(UserRole).optional(),
});

type RegisterFormData = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const { setUser, login } = useAuthStore();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      role: UserRole.PLAYER,
    },
  });

  const password = watch("password", "");

  // Password strength indicator
  const getPasswordStrength = (pwd: string): string => {
    if (pwd.length === 0) return "";
    if (pwd.length < 8) return "weak";
    if (pwd.match(/[A-Za-z]/) && pwd.match(/[0-9]/)) {
      if (pwd.length >= 12 && pwd.match(/[!@#$%^&*]/)) return "strong";
      return "medium";
    }
    return "weak";
  };

  const passwordStrength = getPasswordStrength(password);

  const onSubmit = async (data: RegisterFormData) => {
    setError(null);
    setIsLoading(true);

    try {
      // Register user
      const user = await apiRegister(data);
      
      // Auto-login after registration
      await login({ email: data.email, password: data.password });
      
      setSuccess(true);
      
      // Redirect to dashboard
      setTimeout(() => {
        router.push("/dashboard");
      }, 1500);
    } catch (err) {
      setError(handleApiError(err));
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    try {
      const url = await getGoogleOAuthUrl();
      window.location.href = url;
    } catch (err) {
      setError(handleApiError(err));
    }
  };

  if (success) {
    return (
      <Card>
        <Alert variant="success">
          <div>
            <h3 className="font-semibold">Registration successful!</h3>
            <p className="mt-1">Redirecting to your dashboard...</p>
          </div>
        </Alert>
      </Card>
    );
  }

  return (
    <Card title="Create Account" description="Join CricBox today">
      {error && (
        <Alert variant="error" onClose={() => setError(null)} className="mb-4">
          {error}
        </Alert>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Full Name"
          type="text"
          placeholder="John Doe"
          error={errors.full_name?.message}
          {...register("full_name")}
        />

        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register("email")}
        />

        <div>
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            error={errors.password?.message}
            {...register("password")}
          />
          {password && (
            <div className="mt-2">
              <div className="flex gap-1">
                <div
                  className={`h-1 flex-1 rounded ${
                    passwordStrength === "weak"
                      ? "bg-red-500"
                      : passwordStrength === "medium"
                      ? "bg-yellow-500"
                      : passwordStrength === "strong"
                      ? "bg-green-500"
                      : "bg-gray-200"
                  }`}
                />
                <div
                  className={`h-1 flex-1 rounded ${
                    passwordStrength === "medium" || passwordStrength === "strong"
                      ? passwordStrength === "medium"
                        ? "bg-yellow-500"
                        : "bg-green-500"
                      : "bg-gray-200"
                  }`}
                />
                <div
                  className={`h-1 flex-1 rounded ${
                    passwordStrength === "strong" ? "bg-green-500" : "bg-gray-200"
                  }`}
                />
              </div>
              <p className="text-xs text-gray-600 mt-1">
                Password strength:{" "}
                <span
                  className={
                    passwordStrength === "weak"
                      ? "text-red-600"
                      : passwordStrength === "medium"
                      ? "text-yellow-600"
                      : "text-green-600"
                  }
                >
                  {passwordStrength}
                </span>
              </p>
            </div>
          )}
        </div>

        <Input
          label="Phone (Optional)"
          type="tel"
          placeholder="+1234567890"
          error={errors.phone?.message}
          {...register("phone")}
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            I am a
          </label>
          <select
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            {...register("role")}
          >
            <option value={UserRole.PLAYER}>Player</option>
            <option value={UserRole.ORGANIZER}>Organizer</option>
          </select>
        </div>

        <Button
          type="submit"
          variant="primary"
          className="w-full"
          isLoading={isLoading}
        >
          Create Account
        </Button>
      </form>

      <div className="mt-6">
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">Or continue with</span>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          className="w-full mt-4"
          onClick={handleGoogleSignup}
        >
          <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="currentColor"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="currentColor"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="currentColor"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          Sign up with Google
        </Button>
      </div>

      <p className="mt-6 text-center text-sm text-gray-600">
        Already have an account?{" "}
        <Link href="/login" className="text-blue-600 hover:text-blue-800 font-medium">
          Sign in
        </Link>
      </p>
    </Card>
  );
}

