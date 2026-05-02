# CleanCity - Smart Complaint Management System

![CleanCity](https://via.placeholder.com/800x400.png?text=CleanCity+System)

This project contains three fully isolated systems (Backend API, Admin Web Panel, Mobile App) to build a gamified, hierarchical smart complaint management solution.

## Architecture

- **Backend** (`/backend`): Node.js + Express + Mongoose (REST APIs + Socket.io + Node-cron escalations)
- **Admin Panel** (`/admin_panel`): React + Vite + TailwindCSS (Worker & Admin Dashboards)
- **Mobile App** (`/mobile_app`): React Native / Expo (User facing issue submission and gamification)

## Setup Instructions

Since my internal sandbox cannot execute the NPM installs on your machine, please follow these simple steps using your local terminal:

### 1. Setup the Backend
Open a terminal and run:
```bash
cd backend
npm install
npm run dev
```
*(Ensure you have a MongoDB server running locally on port 27017, or change the `MONGO_URI` inside `backend/.env` to your cloud URI, like MongoDB Atlas).*
The server will run on **http://localhost:5000**. It also includes real-time WebSockets and auto-creates an `uploads/` dir for proofs.

### 2. Setup the Admin Panel
Open a second terminal:
```bash
cd admin_panel
npm install
npm run dev
```
The React Vite app will run on **http://localhost:3000** (or 5173). You can use it to login as Admin/Worker and test assignments!

### 3. Setup the Mobile App
Open a third terminal:
```bash
cd mobile_app
npm install
npx expo start
```
You can use the Expo Go app on your phone, or press `a` to run it on a local Android Emulator. The mobile app connects to `http://10.0.2.2:5000` assuming Android emulator. If you use a physical device, update `API_URL` in the frontend code to your computer's local IP address.

## Testing Data Workflow
1. Register a new user via the Mobile App.
2. Register a new Admin by calling the backend API or manually inserting into Mongo.
3. Login to Admin Dashboard, create Workers.
4. User uploads an issue.
5. Admin assigns it to the created Worker.
6. Worker logs in to the Admin Panel, updates status, and adds a Proof image!
7. User tracking timeline updates in real-time, and they get 50 points!

Enjoy testing the project!
