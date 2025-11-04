# 💼 SME Payment Tracker (AI-Powered)

This is a fullstack web application built for AEC SMEs to manage **offline cheque and cash payments**, and detect **financial fraud/anomalies** using OpenAI GPT.

---

## 🚀 Features

- 🔐 **User Authentication** – Register/Login using JWT
- 💰 **Cheque & Cash Management** – Add, view, and update transactions
- 🧠 **AI Fraud Detection** – Uses GPT-3.5-turbo to identify unusual payment patterns
- 📊 **User-Specific Dashboards** – Each user sees only their own data
- 💡 **Smart Prompt Parsing** – Converts structured data to natural prompt for AI
- 🧾 **Clean UI** – Built with TailwindCSS for a modern look

---

## 🧠 AI Use Case

Using OpenAI GPT, the app sends user-specific cheque and cash entries to the `/gpt/analyze` API. It returns insights like:
- Suspiciously large transactions
- Duplicate entries
- Missing or bounced cheques

---

## 🛠️ Tech Stack

### 🔹 Frontend
- Next.js
- TailwindCSS
- Axios
- React Hooks

### 🔹 Backend
- Node.js + Express.js
- MongoDB (Mongoose)
- JWT Authentication
- OpenAI API

---

## 🔧 Project Structure

project-root/
├── backend/
│ ├── controllers/
│ ├── middleware/
│ ├── models/
│ ├── routes/
│ └── server.js
├── frontend/
│ ├── components/
│ ├── pages/
│ └── public/
└── .env



---

## 🧪 Environment Variables

Create two `.env` files:

### 📁 `backend/.env`


Deployed LINK : https://sme-payment-tracker-git-main-sakshamtiwarikks-projects.vercel.app/
