# 🚀 Quick Start Guide - CricBox Authentication

Get up and running with the authentication system in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- pnpm installed (`npm install -g pnpm`)
- Backend API running at `http://localhost:8000`

## Step 1: Install Dependencies

```bash
cd cric_box_frontend
pnpm install
```

## Step 2: Configure Environment

The `.env.local` file needs to be created manually (it's gitignored). Create it in the root:

```bash
# Windows PowerShell
New-Item -Path .env.local -ItemType File -Force
```

Add this content to `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_client_id_here
```

## Step 3: Start Development Server

```bash
pnpm dev
```

The app will be available at `http://localhost:3000`

## Step 4: Test the Flow

### Test User Registration
1. Go to `http://localhost:3000` (redirects to login)
2. Click "Sign up"
3. Fill in the registration form:
   - Full Name: `Test User`
   - Email: `test@example.com`
   - Password: `password123` (min 8 chars, letter + digit)
   - Phone: (optional)
   - Role: `Player` or `Organizer`
4. Click "Create Account"
5. You'll be auto-logged in and redirected to dashboard

### Test Login
1. Go to `http://localhost:3000/login`
2. Enter credentials:
   - Email: `test@example.com`
   - Password: `password123`
3. Click "Sign In"
4. You'll be redirected to dashboard

### Test Dashboard
1. After login, you'll see:
   - Your profile information
   - Account status
   - Quick actions
   - Statistics (placeholders)

### Test Settings
1. Click "Settings" button in dashboard
2. View your account information
3. Link/unlink Google account (if OAuth configured)
4. Click "Logout" to sign out

## Available Routes

### Public Routes (no auth required)
- `/` - Home (auto-redirects)
- `/login` - Login page
- `/register` - Registration page
- `/forgot-password` - Password reset request
- `/reset-password?token=XXX` - Password reset (needs token)
- `/verify-email?token=XXX` - Email verification (needs token)
- `/oauth/callback?code=XXX` - OAuth callback (automatic)

### Protected Routes (auth required)
- `/dashboard` - Main dashboard
- `/dashboard/settings` - Account settings

## Common Scenarios

### Testing Password Reset
1. Go to `/login`
2. Click "Forgot password?"
3. Enter your email
4. Check backend logs for reset token (email sending may not be configured)
5. Go to `/reset-password?token=YOUR_TOKEN`
6. Enter new password
7. You'll be redirected to login

### Testing Google OAuth (if configured)
1. Go to `/login` or `/register`
2. Click "Sign in with Google" / "Sign up with Google"
3. Authenticate with Google
4. You'll be redirected back and auto-logged in

### Testing Protected Routes
1. Logout if logged in
2. Try to access `/dashboard` directly
3. You'll be redirected to `/login`
4. Login and you'll be redirected back to dashboard

## Troubleshooting

### "Cannot connect to API"
- Ensure backend is running at `http://localhost:8000`
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Check browser console for CORS errors

### "Build failed"
```bash
# Clear build cache and rebuild
rm -rf .next
pnpm build
```

### "Module not found"
```bash
# Reinstall dependencies
rm -rf node_modules
pnpm install
```

### Auth state not persisting
- Check browser localStorage for `auth-storage` key
- Check browser console for errors
- Try clearing localStorage: `localStorage.clear()`

## Development Tips

### View Auth State
Open browser console and run:
```javascript
// View current auth state
JSON.parse(localStorage.getItem('auth-storage'))

// View tokens
localStorage.getItem('access_token')
localStorage.getItem('refresh_token')
```

### Clear Auth State
```javascript
localStorage.clear()
// Then refresh page
```

### Test Token Refresh
1. Login and note your access token
2. Wait for token to expire (or manually expire it)
3. Make an API request
4. Watch console logs to see automatic refresh

## Project Structure Quick Reference

```
cric_box_frontend/
├── app/
│   ├── (auth)/          # Auth pages (login, register, etc.)
│   └── dashboard/       # Protected pages
├── components/
│   ├── ui/             # Reusable UI components
│   └── AuthProvider.tsx # Global auth wrapper
├── lib/api/            # API client & services
├── store/              # Zustand stores
├── types/              # TypeScript types
└── middleware.ts       # Route protection
```

## API Endpoints Being Used

All endpoints are prefixed with `NEXT_PUBLIC_API_URL`:

- `POST /api/v1/auth/register` - Registration
- `POST /api/v1/auth/login` - Login
- `POST /api/v1/auth/logout` - Logout
- `POST /api/v1/auth/refresh` - Token refresh
- `GET /api/v1/users/me` - Get current user
- `GET /api/v1/oauth/google` - Get OAuth URL
- `GET /api/v1/oauth/google/callback` - OAuth callback

## Next Steps

Once everything is working:

1. ✅ Configure Google OAuth (optional)
2. ✅ Set up email service for password reset
3. ✅ Test all authentication flows
4. ✅ Customize styling/branding
5. ✅ Add additional features (profile editing, etc.)
6. ✅ Prepare for production deployment

## Need Help?

- 📖 Full docs: See `README_AUTH.md`
- 📝 Implementation details: See `IMPLEMENTATION_SUMMARY.md`
- 🐛 Issues: Check troubleshooting section above

Happy coding! 🎉

