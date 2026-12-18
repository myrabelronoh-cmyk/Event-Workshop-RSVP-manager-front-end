# Event Workshop RSVP Manager (Frontend)

Frontend web application for browsing workshops, authenticating users, managing RSVPs/payments, and viewing attendee dashboards, built with React, Vite, Tailwind CSS, and Firebase.

## Live & Project Links

- **Live Frontend:** https://event-rsvp-manager-fresh.web.app
- **Firebase Console:** https://console.firebase.google.com/project/event-rsvp-manager-fresh/overview
- **Frontend Repository:** https://github.com/myrabelronoh-cmyk/Event-Workshop-RSVP-manager-front-end
- **Backend Repository:** https://github.com/myrabelronoh-cmyk/Event-manager-backend
- **Backend API (Render):** https://event-manager-backend-1-ixx2.onrender.com

## Tech Stack

- **UI & Routing:** React, Vite, `react-router-dom`
- **Styling:** Tailwind CSS
- **Auth & Hosting:** Firebase Authentication and Firebase Hosting (`event-rsvp-manager-fresh`)
- **Backend API:** FastAPI (`Event-manager-backend`), configured via `VITE_API_URL`

## Project Structure (Key Files)

- `src/pages/AttendeeDashboard.jsx` — Fetches `/events` from `VITE_API_URL`, renders event cards with `PayButton`, and embeds `Dashboard`
- `src/components/EventCard.jsx` — Workshop card presentation
- `src/components/PayButton.jsx` — Payment/RSVP action trigger (M-Pesa flow)
- `src/context/useAuth.js` — Authentication state and logout helper

## Environment Variables

Create a `.env.local` file in the project root (see `.env.example` for all keys):

```env
VITE_API_URL=[https://event-manager-backend-1-ixx2.onrender.com](https://event-manager-backend-1-ixx2.onrender.com)
VITE_FIREBASE_PROJECT_ID=event-rsvp-manager-fresh
```

For local development against the FastAPI server, switch `VITE_API_URL` to `http://127.0.0.1:8001`.

## Getting Started

1. **Install dependencies**

   ```bash
   cd ~/Event-Workshop-RSVP-manager-front-end
   npm install
   ```

2. **Start the dev server**

   ```bash
   npm run dev
   ```

3. **Build for production**

   ```bash
   npm run build
   ```

## Deployment

Deploy the built `dist/` bundle to Firebase Hosting:

```bash
npm run build
firebase deploy --only hosting
```

## Security Note

Keep Firebase Admin credentials and service account keys out of Git and `.env*` files.
