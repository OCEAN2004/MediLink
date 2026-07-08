# 🏥 MediLink

<div align="center">



### AI-Powered Healthcare Platform

*Making healthcare smarter, faster, and more accessible.*

</div>

---

## 📖 Overview

**MediLink** is an AI-powered healthcare platform built using the **MERN Stack** and **Google Gemini AI**. It helps users analyze symptoms, review prescriptions, understand nutritional information, and access various healthcare tools through an intuitive and modern interface.

> ⚠️ **Disclaimer:** MediLink is intended for informational purposes only and should not replace professional medical advice, diagnosis, or treatment.

---

# ✨ Features

## 🩺 Symptom Analyzer
- AI-powered symptom analysis
- Possible health conditions
- Lifestyle recommendations
- Precautions
- Guidance on when to seek medical attention

---

## 💊 Prescription Analyzer
Upload a prescription or medical report and receive:

- Medicine identification
- Prescription explanation
- Usage instructions
- Precautions
- Medical summary

---

## 🥗 Nutrition Analyzer

- 🍽️ Analyze any food item by entering its name and quantity using **Google Gemini AI**.
- 📊 Get estimated nutritional values including calories, protein, carbohydrates, fats, fiber, vitamins, and minerals.
- ❤️ Receive AI-powered health benefits, dietary considerations, and personalized nutrition recommendations.
- 🌍 Supports a wide variety of cuisines and food items with detailed, well-structured reports.

> ⚠️ Nutritional values are AI-generated estimates and may vary depending on ingredients, preparation methods, cooking techniques, and serving sizes. Always consult a qualified nutritionist or healthcare professional for medical or dietary advice.
---

## 🤖 AI Medical Chatbot

Chat with an AI assistant for:

- General healthcare guidance
- Basic medical information
- Healthy lifestyle suggestions
- Medication awareness
- Nutrition queries

---

## 📹 Video Consultation

- 🎥 Real-time one-to-one video calling using WebRTC and Socket.IO.
- 🔒 Secure room-based connections for doctor-patient or user-to-user consultations.
- 🎤 Supports both audio and video communication.
- ⚡ Fast peer-to-peer connection with real-time signaling.

---

## 🔐 Authentication

- User Registration
- Email OTP Verification
- Secure Login
- JWT Authentication

---

## 🎨 Modern UI

- Responsive Design
- Dark Theme
- Smooth Animations using Framer Motion
- Mobile Friendly

---

# 🛠 Tech Stack

## Frontend

- React.js
- Vite
- Tailwind CSS
- Framer Motion
- React Router
- Axios
- React Markdown
- Lucide React

---

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Nodemailer
- Socket.IO (Video Calling)

---

## AI

- Google Gemini 2.5 Flash

---


# ⚙️ Installation

## 1. Clone Repository

```bash
git clone https://github.com/OCEAN2004/MediLink.git
```

```
cd MediLink
```

---

# Install Dependencies

## Frontend

```bash
cd client
npm install
```

## Backend

```bash
cd ../server
npm install
```

---

# Environment Variables

## Backend (`server/.env`)

```env
MONGO_URI=your_mongodb_connection_string

CLIENT_URL=http://localhost:5173

PORT=3000

MY_SECRET=your_jwt_secret

EMAIL_USER=your_email@gmail.com

EMAIL_PASS=your_email_app_password
```

---

## Frontend (`client/.env`)

```env
VITE_API_URL=http://localhost:3000

VITE_GEMINI_API_KEY=your_gemini_api_key

VITE_ENABLE_VIDEO_CALLS=true

VITE_ENABLE_AI_FEATURES=true
```

---

# Running the Project

## Start Backend

```bash
cd server

npm run dev
```

Server runs on

```
http://localhost:3000
```

---

## Start Frontend

```bash
cd client

npm run dev
```

Frontend runs on

```
http://localhost:5173
```

---

# Available Features

| Feature                | Status |
|------------------------|--------|
| User Authentication      | ✅ |
| Email OTP Verification   | ✅ |
| AI Symptom Analyzer      | ✅ |
| AI Chatbot               | ✅ |
| Nutrition Analyzer       | ✅ |
| Prescription Analyzer    | ✅ |
| Video Calling            | ✅ |
| Responsive UI            | ✅ |

---

# API Endpoints

## Authentication

### Register

```
POST /api/auth/signup
```

---

### Verify OTP

```
POST /api/auth/verifyOTP
```

---

### Login

```
POST /api/auth/login
```

---

### Health Check

```
GET /health
```

---



---

# Future Improvements

- 📅 Appointment Booking
- 🏥 Hospital Locator
- 💉 Medicine Reminder
- 📊 Health Dashboard
- 📈 Health Report Analytics
- ❤️ Fitness Tracking
- 🧬 Disease Prediction
- 🌐 Multi-language Support

---

# Security

- JWT Authentication
- Password Hashing using bcrypt
- Environment Variables
- Protected API Routes
- CORS Configuration

---

# Author

**Sagar Gupta**

Made with ❤️ using React, Node.js, MongoDB, Express and Google Gemini AI.