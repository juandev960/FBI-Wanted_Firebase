import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';


const firebaseConfig = {
  apiKey: "AIzaSyCExG372Jj3a1BdOUpw2p8c4-68MW1ZuIs",
  authDomain: "fbi-wanted-61987.firebaseapp.com",
  projectId: "fbi-wanted-61987",
  storageBucket: "fbi-wanted-61987.firebasestorage.app",
  messagingSenderId: "103231080542",
  appId: "1:103231080542:web:554e5d8f16b1cd61074ccf"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const db = getFirestore(app); // ✅ ¡Esto es necesario!
export { auth, db };