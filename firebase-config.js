// ===== STEP 2: PASTE YOUR FIREBASE SETTINGS HERE =====
// Firebase console > Project settings (gear icon) > Your apps > Web app > SDK setup and configuration > Config
// Replace the six "PASTE_HERE" values with your own. Keep the word "export".
// (These settings are not secret. Your security rules protect the data.)

export const firebaseConfig = {
  apiKey: "AIzaSyBGli14RmpkKnt6pS6jWq6e9wOyj4I1W1k",
  authDomain: "lost-found-yourname.firebaseapp.com",
  projectId: "lost-found-yourname",
  storageBucket: "lost-found-yourname.firebasestorage.app",
  messagingSenderId: "638270731590",
  appId: "1:638270731590:web:39276f069db41a7f1a6147"
};

// ===== STEP 6 (EXTRA): SWITCH ON AI PHOTO MATCHING =====
// Change false to true AFTER you add GEMINI_API_KEY in Vercel and redeploy.
export const AI_MATCHING = false;
