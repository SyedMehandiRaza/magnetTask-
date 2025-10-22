# MagnetBrains E-Commerce Demo Project

This is a simple e-commerce demo project with:

- Frontend: React  
- Backend: Node.js + Express  
- Database: MongoDB  
- Payment Gateway: Stripe  

It supports adding items to a cart, checkout, and webhook-based payment status updates.

---

## Features

- Product listing and cart management  
- Stripe checkout integration  
- Webhook to update order payment status  
- Responsive UI  

---

## Prerequisites

- Node.js >= 20  
- npm or yarn  
- MongoDB (local or cloud instance)  
- Stripe account (for test keys)  

---

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/REPO_NAME.git](https://github.com/SyedMehandiRaza/magnetTask-
cd REPO_NAME
2. Backend Setup
bash
Copy code
cd backend
npm install
Backend Environment Variables
Create a .env file inside the backend/ folder:

env
Copy code
PORT=8080
MONGO_URI=mongodb+srv://mehandixaidi786_db_user:25iMop4h7zmcPocB@cluster0.xtphhex.mongodb.net/Ecommerce?retryWrites=true&w=majority&appName=Cluster0
STRIPE_SECRET_KEY=sk_test_51QVp7zJ7uR5H64etLW0dSoBaxTCpRqjQrGqfJ7JzaG5lNlV0yz3cXltw8IAkTCRqMXIQrJYI8C4Xgsm0p6b7jjMM009IeMm2XN
STRIPE_WEBHOOK_SECRET=whsec_93cc85b11efb3b50d21becbbbfba81c637590b628149a6ead668add5ba134aea
CLIENT_URL=http://localhost:3000
Run the backend:

bash
Copy code
npm run dev
Server will start on: http://localhost:8080

3. Frontend Setup
bash
Copy code
cd ../frontend
npm install
Frontend Environment Variables
Create a .env file inside the frontend/ folder:

env
Copy code
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_51QVp7zJ7uR5H64et0ZZDZjdB1YSBYM7ceJgRvS31b7s5UgkE17lAcoMk1sC7ZYsQb0MQwmNf8S6plptJ7ZqC2QIM00a0dJ7jiU
REACT_APP_BACKEND_URL=http://localhost:8080
Run the frontend:

bash
Copy code
npm run dev
Frontend will start on: http://localhost:5173
