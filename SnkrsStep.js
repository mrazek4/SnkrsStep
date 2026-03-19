const products = [
    {
        id: 1,
        name: "Nike Air Force 1",
        brand: "Nike",
        price: 2999,
        image: "images/nike-air-force-1.jpg"
    },
    {
        id: 2,
        name: "Nike Dunk Low",
        brand: "Nike",
        price: 3299,
        image: "images/nike-dunk-low.jpg"
    },
    {
        id: 3,
        name: "Adidas Campus 00s",
        brand: "Adidas",
        price: 2799,
        image: "images/adidas-campus-00s.jpg"
    },
    {
        id: 4,
        name: "Adidas Forum Low",
        brand: "Adidas",
        price: 3099,
        image: "images/adidas-forum-low.jpg"
    },
    {
        id: 5,
        name: "Air Jordan 1 Mid",
        brand: "Jordan",
        price: 3899,
        image: "images/jordan-air-1-mid.jpg"
    },
    {
        id: 6,
        name: "Jordan Max Aura",
        brand: "Jordan",
        price: 3599,
        image: "images/jordan-max-aura.jpg"
    },
    {
        id: 7,
        name: "New Balance 550",
        brand: "New Balance",
        price: 3499,
        image: "images/new-balance-550.jpg"
    },
    {
        id: 8,
        name: "New Balance 574",
        brand: "New Balance",
        price: 2899,
        image: "images/new-balance-574.jpg"
    }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let formSubmittedOnce = false;

const productsContainer = document.getElementById("productsContainer");
const cartContainer = document.getElementById("cartContainer");
const cartCount = document.getElementById("cartCount");
const totalPrice = document.getElementById("totalPrice");
const categorySelect = document.getElementById("categorySelect");
const cartButton = document.querySelector(".cart-button");
const toast = document.getElementById("toast");

const checkoutModal = document.getElementById("checkoutModal");
const checkoutForm = document.getElementById("checkoutForm");

const firstNameInput = document.getElementById("firstName");
const lastNameInput = document.getElementById("lastName");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const streetInput = document.getElementById("street");
const zipInput = document.getElementById("zip");
const cityInput = document.getElementById("city");
const countryInput = document.getElementById("country");

function renderProducts(productList) {
    productsContainer.innerHTML = "";

    productList.forEach(product => {
        productsContainer.innerHTML += `
            <div class="product-card">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>

                <div class="product-info">
                    <p class="product-brand">${product.brand}</p>
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-price">${product.price} Kč</p>
                    <button class="product-button" onclick="addToCart(${product.id})">
                        Přidat do košíku
                    </button>
                </div>
            </div>
        `;
    });
}

function addToCart(productId) {
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        const product = products.find(item => item.id === productId);

        cart.push({
            id: product.id,
            name: product.name,
            brand: product.brand,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCart();
    renderCart();
    animateCartButton();
    showToast("Přidáno do košíku");
}

function renderCart() {
    cartContainer.innerHTML = "";

    if (cart.length === 0) {
        cartContainer.innerHTML = `<p class="empty-cart">Košík je zatím prázdný.</p>`;
        cartCount.textContent = "0";
        totalPrice.textContent = "0";
        return;
    }

    let totalItems = 0;
    let finalPrice = 0;

    cart.forEach(item => {
        totalItems += item.quantity;
        finalPrice += item.price * item.quantity;

        cartContainer.innerHTML += `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.brand}</p>
                    <p>${item.price} Kč / ks</p>
                </div>

                <div class="quantity-controls">
                    <button onclick="decreaseQuantity(${item.id})">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="increaseQuantity(${item.id})">+</button>
                </div>

                <div>
                    <strong>${item.price * item.quantity} Kč</strong>
                </div>

                <div>
                    <button class="remove-button" onclick="removeFromCart(${item.id})">
                        Odebrat
                    </button>
                </div>
            </div>
        `;
    });

    cartCount.textContent = totalItems;
    totalPrice.textContent = finalPrice;
}

function increaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);

    if (item) {
        item.quantity++;
        saveCart();
        renderCart();
        animateCartButton();
    }
}

function decreaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);

    if (item) {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(cartItem => cartItem.id !== productId);
        }

        saveCart();
        renderCart();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    renderCart();
    showToast("Produkt odebrán z košíku");
}

function clearCart() {
    cart = [];
    saveCart();
    renderCart();
    showToast("Košík byl vymazán");
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function filterProducts(brand) {
    categorySelect.value = brand;

    if (brand === "all") {
        renderProducts(products);
        return;
    }

    const filteredProducts = products.filter(product => product.brand === brand);
    renderProducts(filteredProducts);
}

function scrollToCart() {
    document.getElementById("cart").scrollIntoView({
        behavior: "smooth"
    });
}

function animateCartButton() {
    cartButton.classList.remove("bump");
    void cartButton.offsetWidth;
    cartButton.classList.add("bump");
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(showToast.timeoutId);
    showToast.timeoutId = setTimeout(() => {
        toast.classList.remove("show");
    }, 1800);
}

function openCheckoutModal() {
    if (cart.length === 0) {
        showToast("Košík je prázdný");
        return;
    }

    checkoutModal.classList.add("active");
}

function closeCheckoutModal() {
    checkoutModal.classList.remove("active");
}

checkoutModal.addEventListener("click", function (event) {
    if (event.target === checkoutModal) {
        closeCheckoutModal();
    }
});

function setFieldError(inputElement, errorElementId, message) {
    const errorElement = document.getElementById(errorElementId);
    inputElement.classList.add("invalid");
    errorElement.textContent = message;
}

function clearFieldError(inputElement, errorElementId) {
    const errorElement = document.getElementById(errorElementId);
    inputElement.classList.remove("invalid");
    errorElement.textContent = "";
}

function validateFirstName() {
    const value = firstNameInput.value.trim();
    const regex = /^[A-Za-zÁ-ž]+$/;

    if (value === "") {
        setFieldError(firstNameInput, "firstNameError", "Zadejte jméno.");
        return false;
    }

    if (!regex.test(value)) {
        setFieldError(firstNameInput, "firstNameError", "Jméno může obsahovat pouze písmena.");
        return false;
    }

    clearFieldError(firstNameInput, "firstNameError");
    return true;
}

function validateLastName() {
    const value = lastNameInput.value.trim();
    const regex = /^[A-Za-zÁ-ž]+$/;

    if (value === "") {
        setFieldError(lastNameInput, "lastNameError", "Zadejte příjmení.");
        return false;
    }

    if (!regex.test(value)) {
        setFieldError(lastNameInput, "lastNameError", "Příjmení může obsahovat pouze písmena.");
        return false;
    }

    clearFieldError(lastNameInput, "lastNameError");
    return true;
}

function validateEmail() {
    const value = emailInput.value.trim();
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (value === "") {
        setFieldError(emailInput, "emailError", "Zadejte e-mail.");
        return false;
    }

    if (!regex.test(value)) {
        setFieldError(emailInput, "emailError", "Zadejte platný e-mail.");
        return false;
    }

    clearFieldError(emailInput, "emailError");
    return true;
}

function validatePhone() {
    const value = phoneInput.value.trim();

    if (value === "") {
        setFieldError(phoneInput, "phoneError", "Zadejte telefon.");
        return false;
    }

    const cleanedValue = value.replace(/\s+/g, "").replace(/-/g, "");
    const regex = /^(\+420)?\d{9}$/;

    if (!regex.test(cleanedValue)) {
        setFieldError(phoneInput, "phoneError", "Telefon musí být např. 777123456 nebo +420 777 123 456.");
        return false;
    }

    clearFieldError(phoneInput, "phoneError");
    return true;
}

function validateStreet() {
    const value = streetInput.value.trim();

    if (value === "") {
        setFieldError(streetInput, "streetError", "Zadejte ulici.");
        return false;
    }

    if (value.length < 3) {
        setFieldError(streetInput, "streetError", "Ulice je příliš krátká.");
        return false;
    }

    clearFieldError(streetInput, "streetError");
    return true;
}

function validateZip() {
    const value = zipInput.value.trim();
    const regex = /^\d{3}\s?\d{2}$/;

    if (value === "") {
        setFieldError(zipInput, "zipError", "Zadejte PSČ.");
        return false;
    }

    if (!regex.test(value)) {
        setFieldError(zipInput, "zipError", "PSČ musí být ve tvaru 12345 nebo 123 45.");
        return false;
    }

    clearFieldError(zipInput, "zipError");
    return true;
}

function validateCity() {
    const value = cityInput.value.trim();
    const regex = /^[A-Za-zÁ-ž\s-]+$/;

    if (value === "") {
        setFieldError(cityInput, "cityError", "Zadejte město.");
        return false;
    }

    if (!regex.test(value)) {
        setFieldError(cityInput, "cityError", "Město může obsahovat pouze písmena.");
        return false;
    }

    clearFieldError(cityInput, "cityError");
    return true;
}

function validateCountry() {
    const value = countryInput.value;

    if (value === "") {
        setFieldError(countryInput, "countryError", "Vyberte zemi.");
        return false;
    }

    clearFieldError(countryInput, "countryError");
    return true;
}

function validateCheckoutForm() {
    const isFirstNameValid = validateFirstName();
    const isLastNameValid = validateLastName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isStreetValid = validateStreet();
    const isZipValid = validateZip();
    const isCityValid = validateCity();
    const isCountryValid = validateCountry();

    return (
        isFirstNameValid &&
        isLastNameValid &&
        isEmailValid &&
        isPhoneValid &&
        isStreetValid &&
        isZipValid &&
        isCityValid &&
        isCountryValid
    );
}

function resetCheckoutForm() {
    checkoutForm.reset();
    formSubmittedOnce = false;

    clearFieldError(firstNameInput, "firstNameError");
    clearFieldError(lastNameInput, "lastNameError");
    clearFieldError(emailInput, "emailError");
    clearFieldError(phoneInput, "phoneError");
    clearFieldError(streetInput, "streetError");
    clearFieldError(zipInput, "zipError");
    clearFieldError(cityInput, "cityError");
    clearFieldError(countryInput, "countryError");
}

checkoutForm.addEventListener("submit", function (event) {
    event.preventDefault();
    formSubmittedOnce = true;

    const isFormValid = validateCheckoutForm();

    if (!isFormValid) {
        showToast("Zkontrolujte formulář");
        return;
    }

    cart = [];
    saveCart();
    renderCart();
    closeCheckoutModal();
    resetCheckoutForm();
    showToast("Objednávka byla přijata");
});

function enableLiveValidation(inputElement, validationFunction) {
    inputElement.addEventListener("input", function () {
        if (formSubmittedOnce) {
            validationFunction();
        }
    });

    inputElement.addEventListener("change", function () {
        if (formSubmittedOnce) {
            validationFunction();
        }
    });
}

enableLiveValidation(firstNameInput, validateFirstName);
enableLiveValidation(lastNameInput, validateLastName);
enableLiveValidation(emailInput, validateEmail);
enableLiveValidation(phoneInput, validatePhone);
enableLiveValidation(streetInput, validateStreet);
enableLiveValidation(zipInput, validateZip);
enableLiveValidation(cityInput, validateCity);
enableLiveValidation(countryInput, validateCountry);

categorySelect.addEventListener("change", function () {
    filterProducts(this.value);
});

renderProducts(products);
renderCart();