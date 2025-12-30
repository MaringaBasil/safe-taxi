# Safe Taxi App - Project Structure
For issues and questions, please contact [your-email@example.com]

## Support

[Your License Here]

## License

- [ ] Set up CI/CD pipeline
- [ ] Add end-to-end tests
- [ ] Implement push notifications
- [ ] Add PWA icon assets
- [ ] Set up Supabase database schema
- [ ] Configure MQTT broker
- [ ] Set up Paystack & Ozow payment flows
- [ ] Complete WhatsApp OTP integration
- [ ] Integrate map library (Leaflet/Mapbox)

## TODO

```
npm start
```bash
### Start production server

```
npm run build
```bash
### Build for production

## Deployment

- Export from index files for clean imports
- Keep components small and focused
- Use functional components with hooks
- Follow React best practices
- Use TypeScript for type safety

### Code Style

6. Create store if needed in `src/store/`
5. Add service methods in `src/services/`
4. Build components
3. Create hooks in `hooks.ts`
2. Add types in `types.ts`
1. Create feature directory in `src/features/`

### Adding New Features

## Development

- **NFC:** Web NFC API
- **Maps:** TBD (Leaflet/Mapbox/Google Maps)
- **Payments:** Paystack, Ozow
- **Real-time:** MQTT
- **Database:** Supabase
- **State Management:** Zustand
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **Framework:** Next.js 16 (App Router)

## Technology Stack

See `.env.example` for required environment variables.

## Environment Variables

Open [http://localhost:3000](http://localhost:3000) in your browser.

```
npm run dev
```bash
4. Run the development server

- API base URL
- Payment provider keys
- MQTT Broker URL
- Supabase URL & Keys
Edit `.env.local` with your credentials:

```
cp .env.example .env.local
```bash
3. Set up environment variables

```
npm install
```bash
2. Install dependencies

```
cd safe-taxi-app
git clone <repository-url>
```bash
1. Clone the repository

### Installation

- Paystack/Ozow API keys
- Supabase account
- npm or yarn
- Node.js 18+ 
### Prerequisites

## Getting Started

- Installable on mobile devices
- Background sync
- Push notifications
- Service worker caching
- Offline support
### 📱 Progressive Web App

- Trip-based attendance tracking
- Attendance logging
- Check-in/Check-out scanning
- Web NFC API integration
### 🔖 NFC Attendance

- Refund support
- Payment history & receipts
- Ozow integration (EFT payments)
- Paystack integration (Card payments)
### 💳 Payments

- Background location worker
- MQTT-based real-time updates
- Live map views
- GPS location tracking
### 📍 Real-time Tracking

- Role-based access (Driver/Passenger/Admin)
- Secure token management
- WhatsApp OTP-based login
### 🔐 Authentication

## Features

```
└── .env.example
├── next.config.ts
├── tsconfig.json
├── package.json
│   └── README.md
│   ├── location-worker.js # Background location tracking
│   ├── service-worker.js  # PWA service worker
├── workers/               # Web Workers & Service Workers
│       └── index.ts
│       ├── uiStore.ts
│       ├── paymentStore.ts
│       ├── tripStore.ts
│       ├── authStore.ts
│   └── store/             # Zustand state management
│   │   └── index.ts
│   │   ├── attendanceService.ts
│   │   ├── paymentService.ts
│   │   ├── tripService.ts
│   │   ├── authService.ts
│   │   ├── apiClient.ts
│   ├── services/          # API service layer
│   │   └── index.ts
│   │   ├── constants.ts   # App constants
│   │   ├── mqtt.ts        # MQTT client
│   │   ├── supabase.ts    # Supabase client
│   ├── lib/               # Third-party configurations
│   │   └── index.ts
│   │   ├── useOnlineStatus.ts
│   │   ├── useLocalStorage.ts
│   ├── hooks/             # Custom React hooks
│   │       └── index.ts
│   │       ├── types.ts
│   │       ├── hooks.ts   # useNFC, useAttendance
│   │       ├── AttendanceLog.tsx
│   │       ├── NFCScanner.tsx
│   │   └── attendance/    # NFC scanning
│   │   │   └── index.ts
│   │   │   ├── types.ts
│   │   │   ├── hooks.ts
│   │   │   ├── PaymentStatus.tsx
│   │   │   ├── PaymentForm.tsx
│   │   ├── payments/      # Paystack & Ozow integration
│   │   │   └── index.ts
│   │   │   ├── types.ts
│   │   │   ├── hooks.ts   # useGeolocation, useTracking
│   │   │   ├── LocationTracker.tsx
│   │   │   ├── MapView.tsx
│   │   ├── tracking/      # GPS tracking & Maps
│   │   │   └── index.ts
│   │   │   ├── types.ts
│   │   │   ├── hooks.ts
│   │   │   ├── OTPInput.tsx
│   │   │   ├── LoginForm.tsx
│   │   ├── auth/          # Authentication & WhatsApp OTP
│   ├── features/          # Domain-specific features
│   │   └── index.ts
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Button.tsx
│   ├── components/        # Shared UI components
│   │   └── globals.css    # Global styles
│   │   ├── page.tsx       # Home page
│   │   ├── layout.tsx     # Root layout
│   ├── app/               # Next.js app directory
├── src/
│   └── icons/             # App icons
│   ├── offline.html       # Offline fallback page
│   ├── manifest.json      # PWA manifest
├── public/                 # Static assets
safe-taxi-app/
```

## Project Structure

This is a [Next.js](https://nextjs.org) Progressive Web App (PWA) for secure taxi services with real-time tracking, NFC attendance, and integrated payments.


