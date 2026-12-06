# 🚀 GapWise AI

> An AI-powered interview strategy and skill-gap analysis platform that evaluates your resume or profile against a target job description to generate match scores, tailored interview questions, day-by-day preparation roadmaps, and ATS-friendly resume PDFs.

---

## 📌 Overview

**GapWise AI** helps job seekers and students prepare smarter for technical and behavioral interviews. By combining a candidate's **Resume PDF** (or quick self-description) with a **Target Job Description**, the platform uses Google Gemini AI to produce a structured, actionable interview preparation plan and store it in MongoDB for future review.

---

## ✨ Features

- **🔐 Secure Authentication & Session Management**
  - Register, login, and logout with `bcryptjs` password hashing and JWT stored in HTTP-only cookies.
  - Token blacklisting on logout (`blacklistTokens` collection) and automatic session restoration (`/api/auth/get-me`).
  - Clear inline validation and error feedback on auth forms.

- **📄 Resume PDF Upload & Profile Input**
  - Drag-and-drop or click-to-upload PDF resume support (up to 5 MB), parsed server-side with `pdf-parse`.
  - Optional Quick Self-Description fallback if a resume PDF is not handy.

- **📊 Match Score & Skill Gap Detection**
  - Calculates an overall **Match Score (0–100%)** against the target job description.
  - Identifies missing or weak skills tagged by severity (**High**, **Medium**, **Low**).

- **💡 Technical & Behavioral Interview Prep**
  - Generates role-specific **Technical Questions** and **Behavioral Questions**.
  - Each question includes the **Interviewer Intention** and a structured **Model Answer**.

- **🗺️ Day-by-Day Preparation Roadmap**
  - Builds a multi-day study and practice schedule focused on closing identified skill gaps.

- **📥 Tailored ATS-Friendly Resume PDF Export**
  - Generates and downloads a customized, ATS-friendly resume PDF tailored to the target job description using Google Gemini and Puppeteer.

- **🗂️ Recent Interview Plans Dashboard**
  - Saves all generated reports per user so you can revisit past interview strategies anytime.

---

## 🛠️ Tech Stack

### Frontend (`Frontend/`)
- **React 19** + **Vite 7**
- **React Router 7** (client-side routing & protected routes)
- **Axios** (shared API client with cookie credentials)
- **Sass (SCSS)** (modular dark-slate UI styling)

### Backend (`Backend/`)
- **Node.js** + **Express 5**
- **MongoDB** + **Mongoose 9**
- **JWT (`jsonwebtoken`)** + **`bcryptjs`** + **`cookie-parser`**
- **Multer** (in-memory PDF upload handling, 5 MB limit)
- **`pdf-parse`** (PDF text extraction)
- **Google GenAI (`@google/genai`)** + **Zod** (`zod-to-json-schema` for structured JSON output)
- **Puppeteer** (HTML-to-PDF resume generation)

### Hosting & Services
- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

---

## 🏗️ Architecture

```text
┌──────────────────┐       HTTPS / Cookies       ┌──────────────────────────┐
│  React Frontend  │ ◄─────────────────────────► │  Node.js + Express API   │
│  (Vite + Router) │      REST API (Axios)       │  (JWT, Multer, CORS)     │
└──────────────────┘                             └────────────┬─────────────┘
                                                              │
                                            ┌─────────────────┴─────────────────┐
                                            ▼                                   ▼
                                 ┌─────────────────────┐             ┌─────────────────────┐
                                 │  Google Gemini AI   │             │    MongoDB Atlas    │
                                 │  & Puppeteer PDF    │             │  (Users, Reports,   │
                                 └─────────────────────┘             │   Token Blacklist)  │
                                                                     └─────────────────────┘
```

---

## 📂 Project Structure

```text
GapWise AI/
├── Backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js              # MongoDB connection setup
│   │   ├── controllers/
│   │   │   ├── auth.controller.js       # Register, login, logout, get-me
│   │   │   └── interview.controller.js  # Report generation, retrieval, PDF export
│   │   ├── middlewares/
│   │   │   ├── auth.middleware.js       # JWT cookie verification & blacklist check
│   │   │   └── file.middleware.js       # Multer PDF upload & size/type validation
│   │   ├── models/
│   │   │   ├── user.model.js
│   │   │   ├── blacklist.model.js
│   │   │   └── interviewReport.model.js
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   └── interview.routes.js
│   │   ├── services/
│   │   │   └── ai.service.js            # Gemini structured report & Puppeteer PDF
│   │   └── app.js                       # Express app, CORS, routes, error handler
│   ├── server.js                        # Server entrypoint
│   ├── .env.example
│   └── package.json
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx               # Sticky header with user badge & logout
│   │   │   └── Navbar.scss
│   │   ├── features/
│   │   │   ├── auth/                    # Auth context, hook, API, Protected, Login, Register
│   │   │   └── interview/               # Interview context, hook, API, Home, Interview pages
│   │   ├── lib/
│   │   │   └── api.js                   # Shared Axios instance & error helper
│   │   ├── style/
│   │   │   └── button.scss
│   │   ├── App.jsx
│   │   ├── app.routes.jsx
│   │   ├── main.jsx
│   │   └── style.scss
│   ├── index.html
│   ├── vercel.json                      # SPA rewrite rules for Vercel
│   ├── vite.config.js
│   ├── .env.example
│   └── package.json
│
└── README.md
```

---

## 🔌 API Reference

### Auth Routes (`/api/auth`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register a new user (`username`, `email`, `password`) and set auth cookie |
| `POST` | `/api/auth/login` | Public | Authenticate user (`email`, `password`) and set auth cookie |
| `GET` | `/api/auth/logout` | Public | Blacklist current JWT and clear auth cookie |
| `GET` | `/api/auth/get-me` | Private | Return currently authenticated user's profile |

### Interview Routes (`/api/interview`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/interview/` | Private | Generate a new interview report (`jobDescription`, optional `resume` PDF, optional `selfDescription`) |
| `GET` | `/api/interview/` | Private | Fetch all interview reports created by the logged-in user |
| `GET` | `/api/interview/report/:interviewId` | Private | Fetch a specific interview report by ID |
| `POST` | `/api/interview/resume/pdf/:interviewReportId` | Private | Generate and download a tailored resume PDF for a report |

---

## ⚙️ Local Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/Ansh-choudhary08/GapWise-AI.git
cd "GapWise AI"
```

### 2. Setup Backend
```bash
cd Backend
npm install
```

Create a `Backend/.env` file (see `Backend/.env.example`):
```env
PORT=3000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GOOGLE_GENAI_API_KEY=your_google_genai_api_key
CORS_ORIGINS=http://localhost:5173
```

Start the backend server:
```bash
npm run dev
```

### 3. Setup Frontend
Open a second terminal:
```bash
cd Frontend
npm install
```

Create a `Frontend/.env` file (see `Frontend/.env.example`):
```env
VITE_API_URL=http://localhost:3000
```

Start the frontend development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173` and communicate with the backend at `http://localhost:3000`.

---

## 🌐 Deployment (Vercel + Render + MongoDB Atlas)

- **Frontend (Vercel)** — Root Directory: `Frontend`
  - Environment Variable:
    ```env
    VITE_API_URL=https://gapwise-ai-rxcw.onrender.com
    ```
  - Includes `Frontend/vercel.json` for SPA route rewrites.

- **Backend (Render)** — Root Directory: `Backend`
  - Environment Variables:
    ```env
    NODE_ENV=production
    PORT=3000
    MONGO_URI=your_mongodb_atlas_connection_string
    JWT_SECRET=your_jwt_secret
    GOOGLE_GENAI_API_KEY=your_google_genai_api_key
    CORS_ORIGINS=https://gapwise-ai-tawny.vercel.app
    ```
  - *Note:* `NODE_ENV=production` is required in production so auth cookies use `secure: true` and `sameSite: "none"` across Vercel and Render domains.

### Live URLs
- **Frontend:** https://gapwise-ai-tawny.vercel.app
- **Backend:** https://gapwise-ai-rxcw.onrender.com

---

## 🔐 Security Notes

- Never commit `.env` files, database credentials, JWT secrets, or Gemini API keys.
- Ensure `.env` is listed in `.gitignore` for both `Backend/` and `Frontend/`.

---

## 👨‍💻 Author

**Ansh Choudhary**
- GitHub: https://github.com/Ansh-choudhary08
- Portfolio: https://ansh-choudhary-portfolio.netlify.app/

---

## ⭐ Support

If you find this project useful, consider giving it a ⭐ on GitHub!
