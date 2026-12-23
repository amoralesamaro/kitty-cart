# KittyCart

[Open KittyCart](https://kittycart.code904.com/) · Google sign-in required

KittyCart keeps your shopping list in sync across devices. Type an item and press Enter to add it. Tap an item to remove it.

[Firebase Authentication](auth.js) handles Google sign-in. The [list code](index.js) listens for changes at `users/<uid>/items` in Firebase Realtime Database. When you switch accounts, it disconnects the previous listener and clears the list before loading the next one.

## Run locally

Use Node.js 22 and npm. From the repository root, install dependencies and copy the [environment template](.env.example).

```sh
npm ci
cp .env.example .env
```

1. Register a web app in your Firebase project. Enable Google sign-in and add `localhost` to the authorized domains if needed.
2. Create a Realtime Database and configure its rules so each user can read and write only their own list.
3. Fill in the `VITE_FIREBASE_*` values in `.env` with your Firebase web configuration, including the database URL.

Run `npm run start` and open the URL printed by Vite. To check syncing, sign in to the same account in two windows and add an item in one. It should appear in the other.

Run `npm run build` to generate the production files in `dist/`.
