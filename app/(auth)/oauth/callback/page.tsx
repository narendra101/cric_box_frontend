/**
 * OAuth Callback Page
 * Handles Google OAuth callback and token exchange
 */

"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuthStore } from "@/store/auth";
import { googleCallback, getCurrentUser } from "@/lib/api/auth";
import { handleApiError } from "@/lib/api/client";
import Card from "@/components/ui/Card";
import Spinner from "@/components/ui/Spinner";
import Alert from "@/components/ui/Alert";

function OAuthCallbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const code = searchParams.get("code");
  const error = searchParams.get("error");
  
  const { setUser } = useAuthStore();
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const handleCallback = async () => {
      // Check for OAuth error
      if (error) {
        setStatus("error");
        setErrorMessage(`OAuth error: ${error}`);
        return;
      }

      // Check for authorization code
      if (!code) {
        setStatus("error");
        setErrorMessage("No authorization code provided");
        return;
      }

      try {
        // Exchange code for tokens
        await googleCallback(code);
        
        // Fetch user info
        const user = await getCurrentUser();
        setUser(user);
        
        setStatus("success");
        
        // Redirect to dashboard
        setTimeout(() => {
          router.push("/dashboard");
        }, 1000);
      } catch (err) {
        setStatus("error");
        setErrorMessage(handleApiError(err));
      }
    };

    handleCallback();
  }, [code, error, router, setUser]);

  if (status === "loading") {
    return (
      <Card title="Completing Sign In">
        <div className="flex flex-col items-center justify-center py-8">
          <Spinner size="lg" />
          <p className="mt-4 text-gray-600">Processing your authentication...</p>
        </div>
      </Card>
    );
  }

  if (status === "success") {
    return (
      <Card title="Success!">
        <Alert variant="success">
          <div>
            <h3 className="font-semibold">Authentication Successful</h3>
            <p className="mt-2">Redirecting to your dashboard...</p>
          </div>
        </Alert>
      </Card>
    );
  }

  // Error state
  return (
    <Card title="Authentication Failed">
      <Alert variant="error">
        <div>
          <h3 className="font-semibold">Sign In Error</h3>
          <p className="mt-2">{errorMessage || "Failed to authenticate with Google"}</p>
        </div>
      </Alert>
      <div className="mt-6 text-center">
        <button
          onClick={() => router.push("/login")}
          className="text-blue-600 hover:text-blue-800"
        >
          Return to login
        </button>
      </div>
    </Card>
  );
}

export default function OAuthCallbackPage() {
  return (
    <Suspense fallback={<Card title="Loading..."><div /></Card>}>
      <OAuthCallbackContent />
    </Suspense>
  );
}

