import { initializeApp } from "firebase/app";
import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup,
    signOut,
    onAuthStateChanged
} from "firebase/auth";


// your Firebase config
export const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// init app + auth
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: 'select_account' });

// ui refs
const signedOutView = document.getElementById("signedOutView");
const appView = document.getElementById("appView");
const signInBtn = document.getElementById("signInBtn");
const userEl = document.getElementById("user");
const topBar = document.getElementById("topBar");
const welcomeText = document.getElementById("welcomeText");
const signOutBtn = document.getElementById("signOutBtn"); // 

// actions
signInBtn?.addEventListener("click", async () => {
    try {
        await signInWithPopup(auth, provider);
    } catch (e) {
        console.error(e);
        alert("Sign-in failed");
    }
});

signOutBtn?.addEventListener("click", () => signOut(auth));

// toggle views
onAuthStateChanged(auth, (user) => {
    if (user) {
        const firstName = user.displayName?.split(" ")[0] || "there";
        if (welcomeText) welcomeText.textContent = `Welcome back, ${firstName}`;

        signedOutView?.classList.add("hidden");
        appView?.classList.remove("hidden");

        topBar?.classList.remove("hidden");
        signOutBtn?.classList.remove("hidden");
    } else {
        if (welcomeText) welcomeText.textContent = "KittyCart 🐾";

        appView?.classList.add("hidden");
        signedOutView?.classList.remove("hidden");

        topBar?.classList.add("hidden");
    }
});


