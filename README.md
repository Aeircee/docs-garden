# Doc's Garden 🏥🌿

A complete, production-ready, full-stack healthcare web application. Built for performance, security, and an ultra-premium Apple-style user experience.

## ✨ Features
- **Premium Apple-Style UI:** Glassmorphism, smooth shadows, and fluid component transitions.
- **Role-Based Access:** Dedicated portals for Doctors, Patients, and an Admin.
- **Admin Dashboard:** Locked behind a master password (`0520`), showing system-wide statistics.
- **Patient Management:** Doctors can add and view patient records.
- **Appointments:** Patients can view appointments, and Doctors can manage schedules.
- **Zero-Crash Backend Architecture:** Robust global error handling wrapped over Mongoose and Express.
- **AI Health Summary:** A mock interactive feature available on the landing page showing future integrations.

## 📁 Architecture
- **Frontend:** Next.js (App Router), Tailwind CSS v4, Lucide React, next-themes.
- **Backend:** Node.js, Express, MongoDB (Atlas).
- **Deployment:** Google Cloud Run ready via the included Dockerfile.

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+
- MongoDB Atlas cluster URL

### 1. Backend Setup
1. `cd backend`
2. `npm install`
3. Edit `.env` to include your MongoDB URI (`MONGODB_URI`) and a `JWT_SECRET`.
4. Run the server: `node server.js` (Runs on `http://localhost:8080` by default)

### 2. Frontend Setup
1. Open a new terminal and run: `cd frontend`
2. `npm install --legacy-peer-deps`
3. Create a `.env.local` file inside `frontend/` and add:
   `NEXT_PUBLIC_API_URL=http://localhost:8080`
4. Run the development server: `npm run dev` (Runs on `http://localhost:3000`)

---

## ☁️ Google Cloud Run Deployment

This project is fully containerized and designed to deploy flawlessly on **Google Cloud Run**.

1. Using Google Cloud SDK, submit the build from the project root:
   ```bash
   gcloud builds submit --tag gcr.io/[PROJECT_ID]/docs-garden
   ```
2. Deploy the container to Cloud Run:
   ```bash
   gcloud run deploy docs-garden --image gcr.io/[PROJECT_ID]/docs-garden --platform managed --region us-central1 --allow-unauthenticated --port 8080 --set-env-vars MONGODB_URI="your_mongo_uri",JWT_SECRET="your_secret"
   ```
3. Copy the resulting Cloud Run public URL.
4. Go to your frontend hosting provider (e.g., Vercel, Netlify) or environment variables and set `NEXT_PUBLIC_API_URL` to your new Cloud Run URL.

---

## 🔐 Credentials
- **Admin Access Panel (`/admin`):** Requires password **`0520`**
