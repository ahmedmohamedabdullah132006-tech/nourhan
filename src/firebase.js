// Firebase config for Nourhan World (project nourhan-world) — separate from Alaa and Mahra.
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyBU4_RJL0NKVVZRJNeMJPrwrMysFHWwGPs",
  authDomain: "nourhan-world.firebaseapp.com",
  projectId: "nourhan-world",
  storageBucket: "nourhan-world.firebasestorage.app",
  messagingSenderId: "459030266549",
  appId: "1:459030266549:web:ec0a0ed2624c6d6585b4fc",
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
export const ADMIN_EMAIL = 'ahmedmohamedabdullah132006@gmail.com';
export const START_DATE = '2026-12-18';
