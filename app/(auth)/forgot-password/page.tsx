/**
 * Forgot Password Page
 * Request password reset email
 */

"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { forgotPassword } from "@/lib/api/auth";
import { handleApiError } from "@/lib/api/client";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Alert from "@/components/ui/Alert";

const forgotPasswordSchema = z.object({
  email: z.string().email("Invalid email address"),
});

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordPage() {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    setError(null);
    setIsLoading(true);

    try {
      await forgotPassword(data.email);
      setSuccess(true);
    } catch (err) {
      setError(handleApiError(err));
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <Card title="Check Your Email">
        <Alert variant="success">
          <div>
            <h3 className="font-semibold">Reset link sent!</h3>
            <p className="mt-2">
              If an account exists with that email, you'll receive a password reset
              link shortly.
            </p>
          </div>
        </Alert>
        <div className="mt-6 text-center">
          <Link href="/login" className="text-blue-600 hover:text-blue-800">
            Back to login
          </Link>
        </div>
      </Card>
    );
  }

  return (
    <Card
      title="Forgot Password?"
      description="Enter your email and we'll send you a reset link"
    >
      {error && (
        <Alert variant="error" onClose={() => setError(null)} className="mb-4">
          {error}
        </Alert>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register("email")}
        />

        <Button
          type="submit"
          variant="primary"
          className="w-full"
          isLoading={isLoading}
        >
          Send Reset Link
        </Button>
      </form>

      <div className="mt-6 text-center text-sm">
        <Link href="/login" className="text-blue-600 hover:text-blue-800">
          Back to login
        </Link>
      </div>
    </Card>
  );
}

