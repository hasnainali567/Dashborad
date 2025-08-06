import { auth, signInWithEmailAndPassword, setDoc, collection, doc, db, onAuthStateChanged, getDoc } from './firebase/firebaseConfig.js';

const loginForm = document.getElementById('loginForm');

onAuthStateChanged(auth, async (user) => {
    if (user) {
        const userData = await getDoc(doc(db, 'users', user.uid))
        if (userData.exists()) {
            window.location.href = './Pages/Dashboard/DashBoard.html';
        } 
        else {
            console.error('User data not found in Firestore');
        }
    }
});

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const btn = e.target.querySelector('button');

    try {
        btn.disabled = true;
        btn.innerHTML = 'Logging In...';
        const userCredeintial = await signInWithEmailAndPassword(auth, email, password);
        console.log('User signed up:', userCredeintial.user);

    } catch (error) {
        btn.disabled = false;
        btn.innerHTML = 'Log In';
        console.error('Error signing up:', error);
        alert(error.message);
    }
});
