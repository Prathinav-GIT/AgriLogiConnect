import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyBkCFCZ1PWlOrSYeltwAl4T3XqJ3QLzORA",
  authDomain: "agrilogiconnect-ps.firebaseapp.com",
  projectId: "agrilogiconnect-ps",
  storageBucket: "agrilogiconnect-ps.firebasestorage.app",
  messagingSenderId: "604888094620",
  appId: "1:604888094620:web:306308e863a7fc2b21da59",
  measurementId: "G-Q4FD0Q9Y0P"
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)
