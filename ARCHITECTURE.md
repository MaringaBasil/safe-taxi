# Safe Taxi App - Visual Architecture

## 🏗️ Application Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     SAFE TAXI APP                           │
│                    (Next.js 16 + React)                     │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    LANDING PAGE (/)                         │
│  ┌───────────────┐                    ┌─────────────────┐  │
│  │  Get Started  │                    │     Login       │  │
│  └───────┬───────┘                    └────────┬────────┘  │
└──────────┼────────────────────────────────────┼────────────┘
           │                                     │
           ▼                                     ▼
    ┌──────────────┐                    ┌──────────────┐
    │  SIGNUP FORM │                    │  LOGIN FORM  │
    ├──────────────┤                    ├──────────────┤
    │ • Name       │                    │ • Phone      │
    │ • Phone      │                    │              │
    │ • Role       │                    │              │
    │   - Parent   │                    │              │
    │   - Driver   │                    │              │
    └──────┬───────┘                    └──────┬───────┘
           │                                     │
           └──────────────┬──────────────────────┘
                          ▼
                  ┌───────────────┐
                  │  OTP INPUT    │
                  ├───────────────┤
                  │ [_][_][_][_]  │
                  │    [_][_]     │
                  └───────┬───────┘
                          │
                          ▼
                  ┌───────────────┐
                  │ OTP VERIFIED  │
                  └───────┬───────┘
                          │
              ┌───────────┴───────────┐
              │                       │
              ▼                       ▼
    ┌──────────────────┐    ┌──────────────────┐
    │ PARENT DASHBOARD │    │ DRIVER DASHBOARD │
    │   (/parent)      │    │   (/driver)      │
    ├──────────────────┤    ├──────────────────┤
    │ • Track Children │    │ • Live Run       │
    │ • View Map       │    │ • NFC Check-In   │
    │ • Payments       │    │ • Attendance     │
    │ • Communication  │    │ • SOS Button     │
    └──────────────────┘    └──────────────────┘
```

---

## 🔐 Authentication Flow Diagram

```
┌─────────┐         ┌─────────┐         ┌──────────┐
│  User   │         │   App   │         │  Backend │
└────┬────┘         └────┬────┘         └────┬─────┘
     │                   │                    │
     │  1. Visit /       │                    │
     ├──────────────────>│                    │
     │                   │                    │
     │  2. Click Signup  │                    │
     ├──────────────────>│                    │
     │                   │                    │
     │  3. Enter Details │                    │
     │     & Select Role │                    │
     ├──────────────────>│                    │
     │                   │                    │
     │                   │  4. POST /signup   │
     │                   ├───────────────────>│
     │                   │                    │
     │                   │  5. Send OTP SMS   │
     │<──────────────────┼────────────────────┤
     │                   │                    │
     │  6. Enter OTP     │                    │
     ├──────────────────>│                    │
     │                   │                    │
     │                   │  7. POST /verify   │
     │                   ├───────────────────>│
     │                   │                    │
     │                   │  8. JWT Token      │
     │                   │<───────────────────┤
     │                   │                    │
     │  9. Redirect      │                    │
     │     to Dashboard  │                    │
     │<──────────────────┤                    │
     │                   │                    │
```

---

## 📂 File Structure (Authentication)

```
safe-taxi-app/
│
├── src/
│   ├── app/
│   │   ├── page.tsx                    ← 🏠 Landing + Auth Forms
│   │   ├── layout.tsx                  ← Root layout
│   │   ├── globals.css                 ← SA Color Theme
│   │   │
│   │   ├── driver/
│   │   │   └── page.tsx                ← 🚗 Driver Dashboard (Protected)
│   │   │
│   │   └── parent/
│   │       └── page.tsx                ← 👤 Parent Dashboard (Protected)
│   │
│   ├── components/
│   │   ├── AuthGuard.tsx               ← 🔒 Route Protection
│   │   ├── Button.tsx                  ← Reusable button
│   │   ├── Input.tsx                   ← Form input
│   │   └── index.ts                    ← Exports
│   │
│   ├── features/
│   │   └── auth/
│   │       ├── LoginForm.tsx           ← 📝 Login UI
│   │       ├── SignupForm.tsx          ← 📝 Signup UI
│   │       ├── OTPInput.tsx            ← 🔢 OTP Entry
│   │       ├── hooks.ts                ← 🎣 useAuth hook
│   │       ├── types.ts                ← TypeScript types
│   │       └── index.ts                ← Exports
│   │
│   ├── services/
│   │   ├── authService.ts              ← 🌐 API calls
│   │   └── apiClient.ts                ← HTTP client
│   │
│   ├── store/
│   │   ├── authStore.ts                ← 💾 Zustand state
│   │   └── index.ts                    ← Exports
│   │
│   └── middleware.ts                   ← 🛡️ Server-side protection
│
├── AUTHENTICATION.md                   ← 📖 Auth documentation
├── FEATURES_ROADMAP.md                 ← 🗺️ Future features
├── IMPLEMENTATION_SUMMARY.md           ← ✅ What's done
└── package.json                        ← Dependencies
```

---

## 🎨 Component Hierarchy

```
App Layout
│
└─── Landing Page (/)
     ├─── Welcome View
     │    ├─── Hero Section
     │    ├─── Feature Cards
     │    │    ├─── MapPin Icon
     │    │    ├─── Shield Icon
     │    │    ├─── Wallet Icon
     │    │    └─── Bus Icon
     │    └─── CTA Buttons
     │         ├─── Get Started
     │         └─── Login
     │
     ├─── Login View
     │    └─── LoginForm
     │         ├─── Phone Input
     │         ├─── Send OTP Button
     │         └─── Switch to Signup
     │
     ├─── Signup View
     │    └─── SignupForm
     │         ├─── Name Input
     │         ├─── Phone Input
     │         ├─── Role Selection
     │         │    ├─── Parent Card (UserCircle)
     │         │    └─── Driver Card (Car)
     │         ├─── Sign Up Button
     │         └─── Switch to Login
     │
     └─── OTP View
          └─── OTPInput
               ├─── 6 Digit Inputs
               ├─── Verify Button
               └─── Back Button
```

---

## 🔄 State Management Flow

```
┌─────────────────────────────────────────────────────────┐
│                    ZUSTAND STORE                        │
│                   (authStore.ts)                        │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  State:                                                 │
│  ┌──────────────────────────────────────────────────┐  │
│  │ • user: User | null                              │  │
│  │ • token: string | null                           │  │
│  │ • isAuthenticated: boolean                       │  │
│  │ • isLoading: boolean                             │  │
│  └──────────────────────────────────────────────────┘  │
│                                                         │
│  Actions:                                               │
│  ┌──────────────────────────────────────────────────┐  │
│  │ • login(user, token)                             │  │
│  │ • logout()                                       │  │
│  │ • setUser(user)                                  │  │
│  │ • setToken(token)                                │  │
│  └──────────────────────────────────────────────────┘  │
│                                                         │
│  Persistence:                                           │
│  ┌──────────────────────────────────────────────────┐  │
│  │ • LocalStorage: "safe-taxi-auth"                 │  │
│  │ • Cookies: "safe-taxi-auth" (token)              │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

---

## 🛡️ Security Layers

```
┌─────────────────────────────────────────────────────────┐
│                   LAYER 1: CLIENT                       │
│                   (AuthGuard.tsx)                       │
├─────────────────────────────────────────────────────────┤
│ • Check isAuthenticated                                 │
│ • Validate user role                                    │
│ • Redirect if unauthorized                              │
└───────────────────┬─────────────────────────────────────┘
                    │
                    ▼
┌─────────────────────────────────────────────────────────┐
│                   LAYER 2: SERVER                       │
│                   (middleware.ts)                       │
├─────────────────────────────────────────────────────────┤
│ • Read token from cookies                               │
│ • Verify token validity                                 │
│ • Block access if no token                              │
└───────────────────┬─────────────────────────────────────┘
                    │
                    ▼
┌─────────────────────────────────────────────────────────┐
│                   LAYER 3: API                          │
│                   (Backend)                             │
├─────────────────────────────────────────────────────────┤
│ • Verify JWT signature                                  │
│ • Check token expiration                                │
│ • Validate user permissions                             │
└─────────────────────────────────────────────────────────┘
```

---

## 🎨 South African Color Theme

```
┌─────────────────────────────────────────────────────────┐
│               PRIMARY (60%)                             │
│  ┌──────────────────────────────────────────────────┐  │
│  │  White (#ffffff) / Dark Gray (#171717)           │  │
│  │  Usage: Backgrounds, main content                │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│              SECONDARY (30%)                            │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Trust Blue (#0056b3)                            │  │
│  │  Usage: Parent role, primary actions            │  │
│  ├──────────────────────────────────────────────────┤  │
│  │  Taxi Yellow (#FFCC00)                           │  │
│  │  Usage: Driver role, transport identity         │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                ACCENT (10%)                             │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Safety Green (#16a34a)                          │  │
│  │  Usage: Success, check-in, confirmed            │  │
│  ├──────────────────────────────────────────────────┤  │
│  │  Alert Red (#dc2626)                             │  │
│  │  Usage: SOS, emergency, critical alerts         │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

---

## 📱 Responsive Design Breakpoints

```
┌─────────────────────────────────────────────────────────┐
│  Mobile (320px - 640px)                                 │
│  ┌───────────────────────────────────────────────────┐ │
│  │ • Single column layout                            │ │
│  │ • Stack all elements                              │ │
│  │ • Large touch targets (56px)                      │ │
│  │ • Bottom navigation                               │ │
│  └───────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│  Tablet (640px - 1024px)                                │
│  ┌───────────────────────────────────────────────────┐ │
│  │ • Two column layout                               │ │
│  │ • Side-by-side role cards                         │ │
│  │ • Larger preview cards                            │ │
│  └───────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│  Desktop (1024px+)                                      │
│  ┌───────────────────────────────────────────────────┐ │
│  │ • Multi-column layouts                            │ │
│  │ • Sidebar navigation                              │ │
│  │ • Dashboard widgets                               │ │
│  └───────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

---

## 🚀 Deployment Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    VERCEL / NETLIFY                     │
│                  (Frontend Hosting)                     │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Next.js App                                     │  │
│  │  • Static pages                                  │  │
│  │  • Server-side rendering                         │  │
│  │  • API routes                                    │  │
│  └──────────────────────────────────────────────────┘  │
└──────────────────────┬──────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────┐
│                     SUPABASE                            │
│                  (Backend Services)                     │
│  ┌──────────────────────────────────────────────────┐  │
│  │  • PostgreSQL Database                           │  │
│  │  • Authentication                                │  │
│  │  • Real-time subscriptions                       │  │
│  │  • Storage (documents, media)                    │  │
│  │  • Edge Functions (serverless)                   │  │
│  └──────────────────────────────────────────────────┘  │
└──────────────────────┬──────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────┐
│               EXTERNAL SERVICES                         │
│  ┌──────────────────────────────────────────────────┐  │
│  │  • Twilio (SMS/WhatsApp OTP)                     │  │
│  │  • Mapbox (Maps & Navigation)                    │  │
│  │  • Paystack (Payment Processing)                 │  │
│  │  • Cloudflare (CDN & Security)                   │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

---

**Visual Guide Complete!** 🎨

This architecture supports:
- ✅ Scalable authentication
- ✅ Role-based access control
- ✅ Mobile-first design
- ✅ South African township optimization
- ✅ Real-time features ready
- ✅ Payment integration ready

