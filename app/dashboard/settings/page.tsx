/**
 * Settings Page (Protected)
 * User account settings and OAuth management
 */

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthStore } from "@/store/auth";
import {
  getGoogleLinkUrl,
  unlinkGoogleAccount,
  getCurrentUser,
} from "@/lib/api/auth";
import { handleApiError } from "@/lib/api/client";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Alert from "@/components/ui/Alert";

export default function SettingsPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading, logout, setUser } = useAuthStore();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isLinking, setIsLinking] = useState(false);
  const [isUnlinking, setIsUnlinking] = useState(false);
  const [hasGoogleAccount, setHasGoogleAccount] = useState(false);

  useEffect(() => {
    if (!isAuthenticated && !isLoading) {
      router.push("/login");
    }
  }, [isAuthenticated, isLoading, router]);

  useEffect(() => {
    // Check if user has linked Google account
    // This would require additional API endpoint to check OAuth accounts
    // For now, we'll assume it's not linked
    setHasGoogleAccount(false);
  }, [user]);

  const handleLogout = async () => {
    await logout();
    router.push("/login");
  };

  const handleLinkGoogle = async () => {
    setIsLinking(true);
    setError(null);

    try {
      const url = await getGoogleLinkUrl();
      window.location.href = url;
    } catch (err) {
      setError(handleApiError(err));
      setIsLinking(false);
    }
  };

  const handleUnlinkGoogle = async () => {
    setIsUnlinking(true);
    setError(null);

    try {
      await unlinkGoogleAccount();
      setSuccess("Google account unlinked successfully");
      setHasGoogleAccount(false);
      
      // Refresh user data
      const updatedUser = await getCurrentUser();
      setUser(updatedUser);
    } catch (err) {
      setError(handleApiError(err));
    } finally {
      setIsUnlinking(false);
    }
  };

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="outline" size="sm">
                ← Back
              </Button>
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
          </div>
          <Button variant="secondary" size="sm" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <Alert variant="error" onClose={() => setError(null)} className="mb-6">
            {error}
          </Alert>
        )}

        {success && (
          <Alert variant="success" onClose={() => setSuccess(null)} className="mb-6">
            {success}
          </Alert>
        )}

        <div className="space-y-6">
          {/* Account Information */}
          <Card title="Account Information">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Full Name</p>
                  <p className="font-medium">{user.full_name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-medium">{user.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Role</p>
                  <p className="font-medium capitalize">{user.role.toLowerCase()}</p>
                </div>
                {user.phone && (
                  <div>
                    <p className="text-sm text-gray-500">Phone</p>
                    <p className="font-medium">{user.phone}</p>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Account Status</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span
                        className={`inline-block w-2 h-2 rounded-full ${
                          user.is_active ? "bg-green-500" : "bg-red-500"
                        }`}
                      />
                      <span className="font-medium">
                        {user.is_active ? "Active" : "Inactive"}
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email Verification</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span
                        className={`inline-block w-2 h-2 rounded-full ${
                          user.is_verified ? "bg-green-500" : "bg-yellow-500"
                        }`}
                      />
                      <span className="font-medium">
                        {user.is_verified ? "Verified" : "Not Verified"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Connected Accounts */}
          <Card title="Connected Accounts">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <svg className="w-8 h-8" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  <div>
                    <p className="font-medium">Google</p>
                    <p className="text-sm text-gray-500">
                      {hasGoogleAccount
                        ? "Connected"
                        : "Link your Google account for easy sign-in"}
                    </p>
                  </div>
                </div>
                {hasGoogleAccount ? (
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={handleUnlinkGoogle}
                    isLoading={isUnlinking}
                  >
                    Unlink
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleLinkGoogle}
                    isLoading={isLinking}
                  >
                    Link Account
                  </Button>
                )}
              </div>
            </div>
          </Card>

          {/* Security */}
          <Card title="Security">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Password</p>
                  <p className="text-sm text-gray-500">
                    Last changed: Not available
                  </p>
                </div>
                <Button variant="outline" size="sm" disabled>
                  Change Password
                </Button>
              </div>
            </div>
          </Card>

          {/* Danger Zone */}
          <Card title="Danger Zone">
            <div className="space-y-4">
              <div className="p-4 border border-red-200 rounded-lg bg-red-50">
                <p className="font-medium text-red-900 mb-2">Delete Account</p>
                <p className="text-sm text-red-700 mb-4">
                  Once you delete your account, there is no going back. Please be
                  certain.
                </p>
                <Button variant="danger" size="sm" disabled>
                  Delete Account
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}

