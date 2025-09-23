# KittyCart 🐾

A tiny shopping list with Google Sign-In. Items are stored per-user in Firebase Realtime Database.  
Live: https://kittycart.code904.com

## Features
- Google Sign-In (Firebase Auth)
- Per-user items at `users/<uid>/items`
- Add via button **or** press **Enter**
- Tap an item to delete
- Mobile-friendly vertical list

## Tech
- Vite (dev + build)
- Firebase Hosting, Auth, Realtime Database

## Quick start (dev)
```bash
# Node 22 recommended
npm install
npm run start        # http://localhost:5173
```
## 🔑 Environment Setup
Copy `.env.example` to `.env` and replace values with your Firebase project credentials:
```bash
cp .env.example .env

