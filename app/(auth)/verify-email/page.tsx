/**
 * Email Verification Page
 * Auto-verify email with token from URL
 */

"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { verifyEmail, resendVerification } from "@/lib/api/auth";
import { handleApiError } from "@/lib/api/client";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Alert from "@/components/ui/Alert";
import Spinner from "@/components/ui/Spinner";

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [resending, setResending] = useState(false);

  useEffect(() => {
    if (!token) {
      setStatus("error");
      setError("Invalid or missing verification token");
      return;
    }

    const verify = async () => {
      try {
        await verifyEmail(token);
        setStatus("success");
      } catch (err) {
        setStatus("error");
        setError(handleApiError(err));
      }
    };

    verify();
  }, [token]);

  const handleResendVerification = async () => {
    if (!email) {
      setError("Please enter your email address");
      return;
    }

    setResending(true);
    setError(null);

    try {
      await resendVerification(email);
      setError("Verification email sent! Please check your inbox.");
    } catch (err) {
      setError(handleApiError(err));
    } finally {
      setResending(false);
    }
  };

  if (status === "loading") {
    return (
      <Card title="Verifying Email">
        <div className="flex flex-col items-center justify-center py-8">
          <Spinner size="lg" />
          <p className="mt-4 text-gray-600">Verifying your email address...</p>
        </div>
      </Card>
    );
  }

  if (status === "success") {
    return (
      <Card title="Email Verified">
        <Alert variant="success">
          <div>
            <h3 className="font-semibold">Success!</h3>
            <p className="mt-2">
              Your email has been successfully verified. You can now use all features
              of your account.
            </p>
          </div>
        </Alert>
        <div className="mt-6 text-center">
          <Link href="/dashboard">
            <Button variant="primary">Go to Dashboard</Button>
          </Link>
          <div className="mt-4">
            <Link href="/login" className="text-blue-600 hover:text-blue-800">
              Or sign in
            </Link>
          </div>
        </div>
      </Card>
    );
  }

  // Error state
  return (
    <Card title="Verification Failed">
      <Alert variant="error">
        <div>
          <h3 className="font-semibold">Verification Error</h3>
          <p className="mt-2">{error || "Failed to verify email"}</p>
        </div>
      </Alert>

      <div className="mt-6">
        <p className="text-sm text-gray-600 mb-4">
          Need a new verification link? Enter your email below:
        </p>
        <div className="flex gap-2">
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
          <Button
            variant="primary"
            onClick={handleResendVerification}
            isLoading={resending}
          >
            Resend
          </Button>
        </div>
      </div>

      <div className="mt-6 text-center text-sm">
        <Link href="/login" className="text-blue-600 hover:text-blue-800">
          Back to login
        </Link>
      </div>
    </Card>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<Card title="Loading..."><div /></Card>}>
      <VerifyEmailContent />
    </Suspense>
  );
}

