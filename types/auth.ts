/**
 * Authentication Types
 * Matches backend schemas from FastAPI
 */

export enum UserRole {
  PLAYER = "PLAYER",
  ORGANIZER = "ORGANIZER",
  ADMIN = "ADMIN",
}

export interface User {
  id: string;
  email: string;
  full_name: string;
  phone?: string;
  role: UserRole;
  is_active: boolean;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface Token {
  access_token: string;
  refresh_token: string;
  token_type: string;
}

export interface OAuth2TokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  refresh_token?: string;
  scope?: string;
}

// Request types
export interface UserRegister {
  email: string;
  password: string;
  full_name: string;
  phone?: string;
  role?: UserRole;
}

export interface UserLogin {
  email: string;
  password: string;
}

export interface RefreshTokenRequest {
  refresh_token: string;
}

export interface EmailVerificationRequest {
  token: string;
}

export interface ResendVerificationRequest {
  email: string;
}

export interface PasswordResetRequest {
  email: string;
}

export interface PasswordResetConfirm {
  token: string;
  new_password: string;
}

// Response types
export interface UserResponse {
  id: string;
  email: string;
  full_name: string;
  phone?: string;
  role: UserRole;
  is_active: boolean;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface ApiError {
  detail: string;
}

export interface MessageResponse {
  message: string;
}

// OAuth types
export interface GoogleOAuthResponse {
  url: string;
}

export interface TokenIntrospectionResponse {
  active: boolean;
  sub?: string;
  exp?: number;
  token_type?: string;
  scope?: string;
}

export interface TokenRevocationResponse {
  status: string;
}

