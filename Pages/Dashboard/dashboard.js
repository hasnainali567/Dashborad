import { auth, doc, onAuthStateChanged, updateDoc, arrayUnion, Timestamp, db, getDoc, signOut } from "../../firebase/firebaseConfig.js";

const nav = document.querySelector(".header-btns")
const NavBtn = document.querySelector('.fa-bars')
const NavCloseBtn = document.querySelector('.fa-xmark')
const loader = document.getElementById("loader")
const addProductModal = document.getElementById('productModal')
const addProductForm = document.getElementById('productForm');
const UserName = document.getElementById('UserName')
const UserEmail = document.getElementById('UserEmail')
const productsDiv = document.querySelector('.product-card-container');
const logout = document.getElementById('logout');
let userData;

onAuthStateChanged(auth, async (user) => {
    if (user) {
        userData = await getDoc(doc(db, 'users', user.uid))
        if (userData.exists()) {
            renderUI(userData.data())
            loader.style.display = 'none';
        }
    } else {
        window.location.href = '../../index.html'
    }
})

const renderUI = async (data) => {

    UserName.innerText = data.name.slice(0, 1).toUpperCase() + data.name.slice(1,);
    UserEmail.innerText = data.email
    
    let products = data.product
    
    if (products) {
        productsDiv.innerHTML = ''
        products.sort((a, b) => {
            return b.createdAt - a.createdAt;
        })

        products.map((product) => {
            let productCard = `<div class="product-card">
                    <img src="${product.url}"
                        alt="Product Image" class="product-img" />
                    <div class="product-info">
                        <h3 class="product-title">${product.name}</h3>
                        <p class="product-description">${product.des}</p>
                        <p class="product-price">$${product.price}</p>
                        <div class="product-actions">
                            <button class="edit-btn">Edit</button>
                            <button class="delete-btn">Delete</button>
                        </div>
                    </div>
                </div>`;

            productsDiv.innerHTML += productCard;
        })
    }


}


logout.addEventListener('click', async () => {
    try {
        await signOut(auth)
        window.location.href = '../../index.html'
    } catch (error) {
        console.error('error signing out!', error)
    }
})
NavBtn.addEventListener('click', (e) => {
    console.log(e);

    console.log(nav);
    nav.classList.add('nav-open')

})

NavCloseBtn.addEventListener('click', () => {
    nav.classList.remove('nav-open')
})


function openModal() {
    addProductModal.style.display = "flex";
}

function closeModal() {
    addProductModal.style.display = "none";
}

addProductForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    const btn = document.getElementById('addProductbtn')
    btn.innerText = 'Adding Product....';
    btn.disabled = true;

    try {
        const form = new FormData(e.target);
        const name = form.get('name')
        const des = form.get('des')
        const price = form.get('price')
        const url = form.get('url')

        const uid = auth.currentUser.uid;



        console.log(uid);

        const product = {
            name,
            price,
            des,
            url,
            createdAt: Timestamp.now()
        }



        await updateDoc(doc(db, 'users', uid), {
            product: arrayUnion(product)
        })

        const userData = await getDoc(doc(db, 'users', uid));

        renderUI(userData.data())
        closeModal();

    } catch (error) {
        console.log(error);
        btn.innerText = 'Add Product'

    }

    this.reset();
});

window.openModal = openModal;
window.closeModal = closeModal;