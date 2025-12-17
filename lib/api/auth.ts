/**
 * Authentication API Service
 * All auth-related API calls
 */

import apiClient, { ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY } from "./client";
import {
  UserRegister,
  UserLogin,
  Token,
  UserResponse,
  RefreshTokenRequest,
  EmailVerificationRequest,
  ResendVerificationRequest,
  PasswordResetRequest,
  PasswordResetConfirm,
  MessageResponse,
  GoogleOAuthResponse,
} from "@/types/auth";

/**
 * Register a new user
 */
export const register = async (data: UserRegister): Promise<UserResponse> => {
  const response = await apiClient.post<UserResponse>("/api/v1/auth/register", data);
  return response.data;
};

/**
 * Login with email and password
 */
export const login = async (data: UserLogin): Promise<Token> => {
  const response = await apiClient.post<Token>("/api/v1/auth/login", data);
  
  // Store tokens
  if (response.data.access_token && response.data.refresh_token) {
    localStorage.setItem(ACCESS_TOKEN_KEY, response.data.access_token);
    localStorage.setItem(REFRESH_TOKEN_KEY, response.data.refresh_token);
  }
  
  return response.data;
};

/**
 * Refresh access token
 */
export const refreshToken = async (refreshToken: string): Promise<Token> => {
  const data: RefreshTokenRequest = { refresh_token: refreshToken };
  const response = await apiClient.post<Token>("/api/v1/auth/refresh", data);
  
  // Update stored tokens
  if (response.data.access_token && response.data.refresh_token) {
    localStorage.setItem(ACCESS_TOKEN_KEY, response.data.access_token);
    localStorage.setItem(REFRESH_TOKEN_KEY, response.data.refresh_token);
  }
  
  return response.data;
};

/**
 * Logout current user
 */
export const logout = async (): Promise<void> => {
  try {
    await apiClient.post("/api/v1/auth/logout");
  } finally {
    // Always clear tokens, even if API call fails
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
  }
};

/**
 * Verify email with token
 */
export const verifyEmail = async (token: string): Promise<MessageResponse> => {
  const data: EmailVerificationRequest = { token };
  const response = await apiClient.post<MessageResponse>("/api/v1/auth/verify-email", data);
  return response.data;
};

/**
 * Resend verification email
 */
export const resendVerification = async (email: string): Promise<MessageResponse> => {
  const data: ResendVerificationRequest = { email };
  const response = await apiClient.post<MessageResponse>("/api/v1/auth/resend-verification", data);
  return response.data;
};

/**
 * Request password reset
 */
export const forgotPassword = async (email: string): Promise<MessageResponse> => {
  const data: PasswordResetRequest = { email };
  const response = await apiClient.post<MessageResponse>("/api/v1/auth/forgot-password", data);
  return response.data;
};

/**
 * Reset password with token
 */
export const resetPassword = async (token: string, newPassword: string): Promise<MessageResponse> => {
  const data: PasswordResetConfirm = { token, new_password: newPassword };
  const response = await apiClient.post<MessageResponse>("/api/v1/auth/reset-password", data);
  return response.data;
};

/**
 * Get current user info
 */
export const getCurrentUser = async (): Promise<UserResponse> => {
  const response = await apiClient.get<UserResponse>("/api/v1/users/me");
  return response.data;
};

// OAuth Methods

/**
 * Get Google OAuth URL
 */
export const getGoogleOAuthUrl = async (): Promise<string> => {
  const response = await apiClient.get<GoogleOAuthResponse>("/api/v1/oauth/google");
  return response.data.url;
};

/**
 * Handle Google OAuth callback
 */
export const googleCallback = async (code: string): Promise<Token> => {
  const response = await apiClient.get<Token>(`/api/v1/oauth/google/callback?code=${code}`);
  
  // Store tokens
  if (response.data.access_token && response.data.refresh_token) {
    localStorage.setItem(ACCESS_TOKEN_KEY, response.data.access_token);
    localStorage.setItem(REFRESH_TOKEN_KEY, response.data.refresh_token);
  }
  
  return response.data;
};

/**
 * Get URL to link Google account
 */
export const getGoogleLinkUrl = async (): Promise<string> => {
  const response = await apiClient.get<GoogleOAuthResponse>("/api/v1/oauth/google/link");
  return response.data.url;
};

/**
 * Unlink Google account
 */
export const unlinkGoogleAccount = async (): Promise<MessageResponse> => {
  const response = await apiClient.post<MessageResponse>("/api/v1/oauth/google/unlink");
  return response.data;
};

/**
 * Check if tokens exist in storage
 */
export const hasTokens = (): boolean => {
  return !!(localStorage.getItem(ACCESS_TOKEN_KEY) && localStorage.getItem(REFRESH_TOKEN_KEY));
};

/**
 * Get access token from storage
 */
export const getAccessToken = (): string | null => {
  return localStorage.getItem(ACCESS_TOKEN_KEY);
};

/**
 * Get refresh token from storage
 */
export const getRefreshToken = (): string | null => {
  return localStorage.getItem(REFRESH_TOKEN_KEY);
};

