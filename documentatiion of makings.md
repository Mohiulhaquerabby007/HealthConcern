# Documentation of Makings: HealthConcern

This document provides a chronological record of the implementation steps taken to build **HealthConcern**, an AI-powered Healthcare Discovery Platform.

---

## Phase 1: Core Architecture & Platform Scaffolding

### Step 1: Base Monorepo Architecture Setup
1. **Frontend (`/client`)**: Scaffolded out using Vite + React + TypeScript structure.
   - Configured `package.json` with React Router, TailwindCSS v4, React-Leaflet, Zustand, and Firebase.
   - Initialized Global Styles (`index.css`) defining the Dark Mode and Medical Teal/Green color palettes.
   - Initialized global `useAuthStore` via Zustand.
   - Created the Base UI core (`Home.tsx`, `Login.tsx`).
2. **Backend (`/server`)**: Scaffolded Express + Node + TypeScript backend.
   - Defined `.env` configurations securely and loaded them safely at boot using `dotenv/config`.
   - Setup fundamental App structures (`app.ts`, `server.ts`) including foundational middlewares (`cors`, `helmet`, `morgan`).
   - Initialized database configurations for **MongoDB** and **Pinecone**.

### Step 2: Authentication System
1. Created `/src/config/firebase.ts` internally on both Backend and Frontend using safe environment variable abstraction (`VITE_FIREBASE_*`).
2. Built `auth.ts` middleware in Express to decode JWT tags from Firebase Auth.
3. Hooked up Role-Based authentication in `App.tsx` distinguishing base users from Authority/Admins using MongoDB `user.model.ts`.

### Step 3: Core Medical Data Pipelines
1. **Prescription Processing**: Engineered an image upload processor that uses **Cloudinary**, **Tesseract.js** (OCR), and **GPT-4o JSON parsing** to extract drugs. Embedded data into **Pinecone** vector database.
2. **AI Symptom Checker**: Built a `/diagnose` text-parsing endpoint that computes embedding on raw symptom strings and queries GPT-4o for plain-english formatting and urgency rating.
3. **Advanced Hospital Discovery Map**: Mapped geospatial indexes (`2dsphere`) globally via `react-leaflet` Maps.

---

## Phase 2: Advanced Feature Developments

### Step 4: AI Chatbot Layer
- Built an elegantly designed global Chat bubble UI in `client/components/Chatbot.tsx`.
- Integrated a secure Express route (`chat.controller.ts`) calling `gpt-4o-mini` with a specialized System Prompt restricting its persona to a local South Asian medical advisor.

### Step 5: WebSockets Emergency SOS System
- **Frontend Integration**: Implemented a massive, pulsing red "SOS" button locally checking HTML5 `navigator.geolocation` permissions to grab Latitude/Longitude. Emits an `emergency_sos` payload.
- **Backend Setup**: Standardized `socket.io-client` in `server.ts` to log and globally broadcast the user's location to Authority/Hospital Admin instances.

### Step 6: P2P Telemedicine (WebRTC)
- Connected **PeerJS** architecture bypassing the Node server to offer direct, HIPAA-compliant P2P video routing.
- Built `Consultation.tsx` with premium Dark Mode UI, PiP (Picture-in-Picture) Local view, Audio/Mic toggle logic, and dynamic ID bindings.

### Step 7: Booking mock Payment Gateway & Automation
- Created a robust Checkout modal flow inside `Hospitals.tsx`. Validates simulated SSLCommerz/Stripe fake credit card strings and renders confirmation animations.
- **Authority Auto-Verification**: Formulated `review.controller.ts` where GPT-4o Vision API directly parses Hospital Room "hygiene proof" pictures and decides whether to approve or reject the Authority flag instantly.

---

## Phase 3: Final Production Execution (What to do next)

The entire software architecture is designed and complete. To put this online for public consumption:

### Step 1: Prepare Database Tiers for Scalability
- Switch your MongoDB and Pinecone Free tiers to dedicated computing instances.
- Open MongoDB Atlas Network Access and restrict `0.0.0.0/0` strictly to your production VPS Server IP address.

### Step 2: Backend Cloud Deployment via Heroku / Render
- In the Monorepo root, set up a CI/CD GitHub action.
- Push the `/server` folder specifically as a Node.js App container directly towards Render.com or Railway.app. Add all your production `.env` Variables directly to their Dashboard settings.

### Step 3: Frontend Static CDN Deployment (Vercel)
- Compile the Vite interface locally by running `npm run build` in `/client`.
- Link your GitHub repo to **Vercel** or **Firebase App Hosting**. Tell it the Output Directory is `/client/dist`.
- Vercel will grant you a free SSL Website Link (e.g. `health-concern-app.vercel.app`).

### Step 4: Final Security Audit
- Convert the mocked "Card Number" UI natively into a legitimate `Stripe.js Elements` token payload to handle real BDT/USD transactions.
- Remove all default `console.log` arrays from the Terminal components for efficiency.
