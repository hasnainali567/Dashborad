
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import {getFirestore, collection, setDoc, getDoc, getDocs, doc, updateDoc, arrayUnion, Timestamp  } from 'https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js';
const firebaseConfig = {
    apiKey: "AIzaSyAHoNEae9c29q0WhxCFo7h51qia2CAEjmg",
    authDomain: "dahboard-auth.firebaseapp.com",
    projectId: "dahboard-auth",
    storageBucket: "dahboard-auth.firebasestorage.app",
    messagingSenderId: "740561236117",
    appId: "1:740561236117:web:25e2262b9c94a6f2e42b9c",
    measurementId: "G-420WLYSN2T"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app)

export {
    auth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    onAuthStateChanged,
    db,
    doc,
    setDoc,
    getDoc,
    getDocs,
    collection,
    updateDoc ,
    arrayUnion,
    Timestamp,
    signOut 
};