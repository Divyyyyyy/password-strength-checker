# Divya Raj Singh · Cyber Password Lab

Full-stack React + Node.js experience that teaches password strength, estimates crack times, and visualises how attackers break weak credentials.

## Stack

- **Frontend:** React 18, Vite, Tailwind, Framer Motion
- **Backend:** Node.js, Express
- **Features:** Entropy scoring, crack-time projections, warnings, recommendations, attack simulations, Divya Raj Singh branding.

## Getting Started

1. Install dependencies (requires Node.js 18+):
   ```bash
   cd backend
   npm install
   npm run dev
   ```
   In another terminal:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
2. Visit `http://localhost:5173` (frontend proxies API requests to `http://localhost:4000`).

## Deployment

- Build frontend: `npm run build` inside `frontend` → deploy `dist/`.
- Backend is a simple Express server; deploy to services like Render, Railway, or Azure App Service. Update the frontend proxy / API base URL as needed.

## Folder Structure

```
cyber-password-lab
├── backend/        # Express API
├── frontend/       # React interface
└── README.md
```

## Customization Ideas

- Hook into HaveIBeenPwned API for breach checks.
- Add MFA demo flows and GPU speed sliders.
- Internationalize content for global awareness workshops.

