// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getRemoteConfig } from "firebase/remote-config"; // Tambahkan ini untuk A/B Testing

const firebaseConfig = {
  apiKey: "AIzaSyClZySQiEZiZV5d7ASBSrXQvvClPBuzodw",
  authDomain: "testingtracker-2d31c.firebaseapp.com",
  databaseURL: "https://testingtracker-2d31c.firebaseio.com",
  projectId: "testingtracker-2d31c",
  storageBucket: "testingtracker-2d31c.firebasestorage.app",
  messagingSenderId: "776984139886",
  appId: "1:776984139886:web:03948ccb1a92be3cecae7f",
  measurementId: "G-065E2GJTZD"
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);

// Ekspor instance agar bisa dipakai di komponen lain
export const analytics = getAnalytics(app);
export const remoteConfig = getRemoteConfig(app);

// Konfigurasi Remote Config untuk Testing (Cache 0 detik agar perubahan langsung kelihatan)
remoteConfig.settings.minimumFetchIntervalMillis = 0; 
