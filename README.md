# Vahan Bazar 🏍️

**Vahan Bazar** is a premium, full-stack web application designed for buying, selling, and comparing two-wheelers. It offers a modern and responsive user interface for buyers, sellers, and administrators. 

---

## 🌟 Key Features

### 1. Two-Wheeler Marketplace
- **Browse & Filter**: Explore various new two-wheelers and filter them by brand, price range, fuel type, and mileage.
- **Used Bikes Market**: A dedicated community-driven marketplace to buy pre-owned two-wheelers verified by administrators.
- **Authorized Showrooms**: Explore local dealerships, view available services (sales, servicing, test rides), and find contact/location information.

### 2. Decision & Financing Tools
- **Side-by-Side Comparison**: Select up to three bikes to compare their specs (engine, power, transmission, weight, brakes, etc.) side-by-side.
- **Advanced EMI Calculator**: Estimate monthly loans with interactive inputs for down payments, interest rates, tenure, and registration/insurance fees.
- **Fuel Cost Calculator**: Calculate weekly, monthly, and yearly fuel expenses based on fuel prices, expected travel distance, and vehicle mileage.

### 3. Customer Interactions
- **Test Ride Booking**: Directly book a test ride at a selected showroom for your desired model.
- **Inquiry System**: Submit inquiries to sellers or administrators.
- **AI Chatbot**: Get instant guidance and support through an AI-powered assistant.

### 4. Admin Dashboard
- Log in as an administrator to approve/reject user listings, view test ride bookings, manage customer inquiries, and access dashboard metrics.

---

## 🛠️ Technology Stack

- **Frontend**: React (Create React App), React Router, Tailwind CSS, Context API.
- **Backend**: Node.js, Express.js.
- **Database**: MySQL (supports local hosting and cloud-hosted Aiven clusters).

---

## 🚀 Setup & Installation

### Step 1: Install Dependencies
Install packages for the backend, frontend, and database management in one command:
```bash
npm run install-all
```

### Step 2: Configure Environment Variables
Create a file named `.env` inside the `backend` directory (refer to the `backend/.env` configuration template):
```env
# Server Port
PORT=5000

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3002

# Cloud / Local Database Credentials
DB_HOST=mysql-2e0f47df-vaahanbazar.h.aivencloud.com
DB_PORT=18306
DB_USER=avnadmin
DB_PASSWORD=your_database_password
DB_NAME=defaultdb
```

### Step 3: Seed the Database
Initialize tables and import realistic, name-related two-wheeler listings directly to your database:
```bash
npm run db-reset
```

### Step 4: Run the Application
Start both the backend server and frontend development server concurrently:
```bash
npm start
```
- **Backend URL**: `http://localhost:5000`
- **Frontend URL**: `http://localhost:3002`

---

## 🔑 Demo Credentials

To test the application, you can log in using these pre-seeded demo accounts:

| Role | Email | Password |
| :--- | :--- | :--- |
| **Administrator** | `admin@demo.com` | `password` |
| **Regular User** | `user@demo.com` | `password` |
| **Regular User** | `john@example.com` | `password` |

---

## 🤝 Collaborative Seeding (Sharing the Database)
Because the database is hosted on the cloud (Aiven), you can easily share it with a friend:
1. Share your `backend/.env` file containing the Aiven cloud credentials.
2. Once they start their local server, both of you will be reading and writing to the **same database**. Changes made on either laptop (like adding a used bike or booking a test ride) will sync instantly!
