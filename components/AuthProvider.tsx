/**
 * AuthProvider Component
 * Initializes auth state on app load and provides global auth context
 */

"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/store/auth";
import Spinner from "./ui/Spinner";

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { initialize, isLoading } = useAuthStore();
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const initAuth = async () => {
      try {
        await initialize();
      } catch (error) {
        console.error("Failed to initialize auth:", error);
      } finally {
        setIsInitialized(true);
      }
    };

    initAuth();
  }, [initialize]);

  // Don't show loading spinner on auth pages
  const isAuthPage = pathname?.startsWith("/login") || 
                     pathname?.startsWith("/register") ||
                     pathname?.startsWith("/forgot-password") ||
                     pathname?.startsWith("/reset-password") ||
                     pathname?.startsWith("/verify-email") ||
                     pathname?.startsWith("/oauth");

  // Show loading spinner only on protected pages while initializing
  if (!isInitialized && !isAuthPage) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Spinner size="lg" />
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

