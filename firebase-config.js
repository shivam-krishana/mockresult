// Firebase Configuration
// This file contains your Firebase project credentials
// Safe to include in GitHub - these are public credentials for client-side apps

const firebaseConfig = {
  apiKey: "AIzaSyD5tOg8cqRiqTBbDjU_UXASZi50tidE4gw",
  authDomain: "mocktest-82c53.firebaseapp.com",
  projectId: "mocktest-82c53",
  storageBucket: "mocktest-82c53.firebasestorage.app",
  messagingSenderId: "60240428237",
  appId: "1:60240428237:web:03c5d9f7607dbfb92cbd84",
  measurementId: "G-KLMW9FCTC5"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Firestore
const db = firebase.firestore();

console.log('✅ Firebase initialized successfully');
