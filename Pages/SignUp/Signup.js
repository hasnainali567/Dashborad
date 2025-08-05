import { auth, createUserWithEmailAndPassword, setDoc, collection, doc, db, onAuthStateChanged, getDoc } from '../../firebase/firebaseConfig.js';

const signupForm = document.getElementById('signupForm');

onAuthStateChanged(auth, async (user) => {
    if (user) {
        const userData = await getDoc(doc(db, 'users', user.uid))
        if (userData.exists()) {
            console.log(userData.data());
            
            window.location.href = '../Dashboard/Dashboard.html';
        }
    }
});

signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const name = document.getElementById('name').value;
    const btn = e.target.querySelector('button');

    try {
        btn.disabled = true;
        btn.innerHTML = 'Signing Up...';
        const userCredeintial = await createUserWithEmailAndPassword(auth, email, password);
        console.log('User signed up:', userCredeintial.user);

        const uid = userCredeintial.user.uid;

        await setDoc(doc(db, 'users', uid), {
            name,
            email,
        })


    } catch (error) {
        btn.disabled = false;
        btn.innerHTML = 'Sign Up';
        console.error('Error signing up:', error);
        alert(error.message);
    }
});