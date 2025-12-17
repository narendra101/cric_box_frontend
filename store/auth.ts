/**
 * Zustand Auth Store
 * Manages authentication state globally
 */

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  login as apiLogin,
  logout as apiLogout,
  refreshToken as apiRefreshToken,
  getCurrentUser,
  hasTokens,
  getAccessToken,
  getRefreshToken,
} from "@/lib/api/auth";
import { ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY } from "@/lib/api/client";
import { User, UserLogin, Token } from "@/types/auth";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  login: (credentials: UserLogin) => Promise<void>;
  logout: () => Promise<void>;
  setUser: (user: User | null) => void;
  initialize: () => Promise<void>;
  clearError: () => void;
  refreshTokens: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      /**
       * Login user
       */
      login: async (credentials: UserLogin) => {
        set({ isLoading: true, error: null });
        
        try {
          const tokenData: Token = await apiLogin(credentials);
          
          // Fetch user info after successful login
          const user = await getCurrentUser();
          
          set({
            user,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch (error: unknown) {
          const errorMessage = error instanceof Error ? error.message : "Login failed";
          
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: errorMessage,
          });
          
          throw error;
        }
      },

      /**
       * Logout user
       */
      logout: async () => {
        set({ isLoading: true });
        
        try {
          await apiLogout();
        } catch (error) {
          // Continue with logout even if API call fails
          console.error("Logout API error:", error);
        } finally {
          // Clear state
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,
          });
          
          // Clear tokens from localStorage
          localStorage.removeItem(ACCESS_TOKEN_KEY);
          localStorage.removeItem(REFRESH_TOKEN_KEY);
        }
      },

      /**
       * Set user directly (useful after registration or OAuth)
       */
      setUser: (user: User | null) => {
        set({
          user,
          isAuthenticated: !!user,
          error: null,
        });
      },

      /**
       * Initialize auth state from stored tokens
       * Call this on app load
       */
      initialize: async () => {
        set({ isLoading: true });
        
        try {
          // Check if tokens exist
          if (!hasTokens()) {
            set({
              user: null,
              isAuthenticated: false,
              isLoading: false,
            });
            return;
          }
          
          // Try to fetch current user
          const user = await getCurrentUser();
          
          set({
            user,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch (error) {
          // Invalid tokens or user doesn't exist
          console.error("Initialize auth error:", error);
          
          // Clear invalid tokens
          localStorage.removeItem(ACCESS_TOKEN_KEY);
          localStorage.removeItem(REFRESH_TOKEN_KEY);
          
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,
          });
        }
      },

      /**
       * Refresh tokens manually
       */
      refreshTokens: async () => {
        const refreshToken = getRefreshToken();
        
        if (!refreshToken) {
          throw new Error("No refresh token available");
        }
        
        try {
          await apiRefreshToken(refreshToken);
          
          // Fetch updated user info
          const user = await getCurrentUser();
          
          set({
            user,
            isAuthenticated: true,
            error: null,
          });
        } catch (error) {
          // Refresh failed, logout
          await get().logout();
          throw error;
        }
      },

      /**
       * Clear error message
       */
      clearError: () => {
        set({ error: null });
      },
    }),
    {
      name: "auth-storage",
      // Only persist user data, not loading/error states
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

