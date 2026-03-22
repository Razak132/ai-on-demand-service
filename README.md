🚀 FixItAI - On Demand Service Platform

FixItAI is a full-stack web application that connects users with nearby mechanics for vehicle, home appliance, and smart device repair services.

---

🧠 Features

- 🔍 Service request system
- 👨‍🔧 Mechanic dashboard
- 📍 Live location selection (Map)
- 🚗 Request tracking
- 💰 ML-based cost prediction (future scope)
- 🔐 Authentication (User & Mechanic)

---

🛠️ Tech Stack

Frontend:

- React (Vite)
- Tailwind CSS
- React Router DOM
- Axios
- React Hot Toast
- Leaflet + React Leaflet (Maps)

Backend:

- Node.js
- Express.js
- MongoDB (Mongoose)
- CORS
- Dotenv

---

⚙️ Installation & Setup

📦 1. Clone Repository

git clone https://github.com/YOUR_USERNAME/fixitai.git
cd fixitai

---

🔥 FRONTEND SETUP

📁 Go to frontend

cd frontend

📦 Install dependencies

npm install
npm install react-router-dom axios react-hot-toast leaflet react-leaflet

▶️ Run frontend

npm run dev

Frontend will run on:

http://localhost:5173

---

🔥 BACKEND SETUP

📁 Open new terminal & go to backend

cd backend

📦 Install dependencies

npm install
npm install express mongoose cors dotenv

▶️ Run backend

npm start

Backend will run on:

http://localhost:5000

---

🌐 ENVIRONMENT VARIABLES

Create ".env" file inside backend:

PORT=5000
MONGO_URI=your_mongodb_connection_string

---

🔗 CONNECT FRONTEND WITH BACKEND

In frontend create file:

src/api.js

const BASE_URL = "http://localhost:5000";
export default BASE_URL;

---

🚀 USING NGROK (FOR TESTING MULTIPLE SYSTEMS)

▶️ Start backend first

npm start

▶️ Start ngrok

ngrok http 5000

🔗 Copy URL like:

https://abc123.ngrok-free.dev

👉 Update frontend "api.js"

const BASE_URL = "https://abc123.ngrok-free.dev";

---

🧪 HOW TO TEST

👤 User:

- Register/Login
- Request service
- Select location

👨‍🔧 Mechanic:

- Login
- Open dashboard
- Accept request
- View map

---

📌 NOTES

- Keep backend running always
- If ngrok restarts → update URL again
- Both systems must use same backend URL

---

🚀 FUTURE IMPROVEMENTS

- Real-time updates using Socket.io
- Payment integration
- ML model for cost prediction
- Notifications system

---

👨‍💻 Author

Abdul Razak Shaik

---

⭐ If you like this project, give it a star!