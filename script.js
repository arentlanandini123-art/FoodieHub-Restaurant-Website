// 1. Food Details
const foods = [
    {
        id: 1,
        name: "Margherita Pizza",
        category: "Pizza",
        price: 199,
        image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=500"
    },
    {
        id: 2,
        name: "Cheese Burger",
        category: "Burger",
        price: 149,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
    },
    {
        id: 3,
        name: "Chicken Biryani",
        category: "Biryani",
        price: 249,
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500"
    },
    {
        id: 4,
        name: "Veg Pizza",
        category: "Pizza",
        price: 179,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
    },
    {
        id: 5,
        name: "Cold Coffee",
        category: "Drinks",
        price: 99,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500"
    },
    {
        id: 6,
        name: "Classic Burger",
        category: "Burger",
        price: 129,
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500"
    },
    {
        id: 7,
        name: "Veg Biryani",
        category: "Biryani",
        price: 179,
        image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500"
    },
    {
        id: 8,
        name: "Fresh Juice",
        category: "Drinks",
        price: 79,
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500"
    }
];

// 2. Get HTML Elements
const foodContainer = document.getElementById("food-container");
const cartItems = document.getElementById("cart-items");
const totalElement = document.getElementById("total");
const cartCount = document.getElementById("cart-count");
const searchInput = document.getElementById("search");

// 3. Load Cart from LocalStorage
let cart = JSON.parse(localStorage.getItem("foodCart")) || [];

// 4. Display Food Items
function displayFoods(foodList) {

    foodContainer.innerHTML = "";

    if (foodList.length === 0) {
        foodContainer.innerHTML = "<p>No food items found.</p>";
        return;
    }

    foodList.forEach(food => {

        const card = document.createElement("div");
        card.className = "food-card";

        card.innerHTML = `
            <img src="${food.image}" alt="${food.name}">
            <div class="food-info">
                <h3>${food.name}</h3>
                <p>${food.category}</p>
                <p class="price">₹${food.price}</p>
                <button class="add-btn" data-id="${food.id}">
                    Add to Cart
                </button>
            </div>
        `;

        foodContainer.appendChild(card);
    });
}

// 5. Add Food to Cart
function addToCart(id) {

    const food = foods.find(item => item.id === id);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...food,
            quantity: 1
        });
    }

    saveCart();
    displayCart();
}

// 6. Increase Food Quantity
function increaseQuantity(id) {

    const item = cart.find(food => food.id === id);

    if (item) {
        item.quantity++;
    }

    saveCart();
    displayCart();
}

// 7. Decrease Food Quantity
function decreaseQuantity(id) {

    const item = cart.find(food => food.id === id);

    if (item) {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(food => food.id !== id);
        }
    }

    saveCart();
    displayCart();
}

// 8. Remove Food from Cart
function removeFromCart(id) {

    cart = cart.filter(food => food.id !== id);

    saveCart();
    displayCart();
}

// 9. Display Cart Items
function displayCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    let total = 0;
    let count = 0;

    cart.forEach(item => {

        total += item.price * item.quantity;
        count += item.quantity;

        const div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `
            <div>
                <strong>${item.name}</strong>
                <p>₹${item.price} × ${item.quantity}</p>
            </div>

            <div class="cart-controls">
                <button data-action="decrease" data-id="${item.id}">−</button>
                <span>${item.quantity}</span>
                <button data-action="increase" data-id="${item.id}">+</button>

                <button class="remove-btn"
                    data-action="remove"
                    data-id="${item.id}">
                    Remove
                </button>
            </div>
        `;

        cartItems.appendChild(div);
    });

    totalElement.textContent = total;
    cartCount.textContent = count;
}

// 10. Save Cart in LocalStorage
function saveCart() {

    localStorage.setItem(
        "foodCart",
        JSON.stringify(cart)
    );
}

// 11. Search Food
searchInput.addEventListener("input", function () {

    const searchText = this.value.toLowerCase();

    const filteredFoods = foods.filter(food =>
        food.name.toLowerCase().includes(searchText)
    );

    displayFoods(filteredFoods);
});
const detailsButton = document.createElement("button");

detailsButton.textContent = "View Details";

detailsButton.addEventListener("click", function() {
    showFoodDetails(food);
});

card.appendChild(detailsButton);
// 12. Filter Food by Category
document.querySelectorAll(".category-btn").forEach(button => {

    button.addEventListener("click", function () {

        document.querySelectorAll(".category-btn")
            .forEach(btn => btn.classList.remove("active"));

        this.classList.add("active");

        const category = this.dataset.category;

        const filteredFoods = category === "All"
            ? foods
            : foods.filter(food => food.category === category);

        displayFoods(filteredFoods);

        searchInput.value = "";
    });
});

// 13. Handle Add to Cart Clicks
foodContainer.addEventListener("click", function (event) {

    const button = event.target.closest(".add-btn");

    if (button) {
        const id = Number(button.dataset.id);
        addToCart(id);
    }
});

// 14. Handle Cart Button Clicks
cartItems.addEventListener("click", function (event) {

    const button = event.target.closest("button");

    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    if (action === "increase") {
        increaseQuantity(id);
    }

    if (action === "decrease") {
        decreaseQuantity(id);
    }

    if (action === "remove") {
        removeFromCart(id);
    }
});
// 15. Open Checkout Page

const checkoutSection = document.getElementById("checkout-section");

const checkoutSummary = document.getElementById("checkout-summary");

const checkoutTotal = document.getElementById("checkout-total");

document.getElementById("checkout-btn")
    .addEventListener("click", function () {
        // Check customer login
const loggedInName =
    sessionStorage.getItem("foodieHubLoggedIn");

if (!loggedInName) {

    alert("Please login before placing your order.");

    authSection.hidden = false;

    loginForm.hidden = false;
    registerForm.hidden = true;

    authTitle.textContent = "Customer Login";

    authSection.scrollIntoView({
        behavior: "smooth"
    });

    return;
}

        if (cart.length === 0) {
            alert("Please add food items before placing an order.");
            return;
        }

        // Display order summary
        checkoutSummary.innerHTML = "";

        let total = 0;

        cart.forEach(item => {

            total += item.price * item.quantity;

            const div = document.createElement("div");

            div.className = "checkout-summary-item";

            div.innerHTML = `
                <span>${item.name} × ${item.quantity}</span>
                <strong>₹${item.price * item.quantity}</strong>
            `;

            checkoutSummary.appendChild(div);
        });

        checkoutTotal.textContent = total;

        // Show checkout page
        checkoutSection.hidden = false;

        checkoutSection.scrollIntoView({
            behavior: "smooth"
        });
    });


// 16. Confirm Customer Order
// Save order history

const order = {
    orderId: orderId,
    customerName: customerName,
    items: cart.map(item => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price
    })),
    total: total,
    date: new Date().toLocaleDateString(),
    status: "Order Placed"
};

const orders = JSON.parse(
    localStorage.getItem("foodieHubOrders")
) || [];

orders.push(order);

localStorage.setItem(
    "foodieHubOrders",
    JSON.stringify(orders)
);

document.getElementById("checkout-form")
    .addEventListener("submit", function (event) {

        event.preventDefault();

        if (cart.length === 0) {
            alert("Your cart is empty. Please add food items.");
            return;
        }

        const customerName =
            document.getElementById("customer-name").value.trim();

        const customerPhone =
            document.getElementById("customer-phone").value.trim();

        const customerEmail =
            document.getElementById("customer-email").value.trim();

        const customerAddress =
            document.getElementById("customer-address").value.trim();

        const total = cart.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );

        const orderId = "FH" + Date.now().toString().slice(-8);

        // Display confirmation
        document.getElementById("order-id").textContent = orderId;

        document.getElementById("success-name").textContent =
            customerName;

        document.getElementById("success-total").textContent = total;

        // Clear shopping cart
        cart = [];

        saveCart();
        displayCart();

        // Reset customer form
        this.reset();

        // Hide checkout and display confirmation
        checkoutSection.hidden = true;

        document.getElementById("order-success").hidden = false;

        document.getElementById("order-success")
            .scrollIntoView({ behavior: "smooth" });

        alert(
            "Congratulations! Your order has been placed successfully.\n" +
            "Order ID: " + orderId
        );
    });

// 16. Initial Display
displayFoods(foods);
displayCart();
/* =================================
   FOODIEHUB LOGIN & REGISTRATION
================================= */

// Get HTML elements
const authSection = document.getElementById("auth-section");

const registerForm = document.getElementById("register-form");

const loginForm = document.getElementById("login-form");

const authMessage = document.getElementById("auth-message");

const authTitle = document.getElementById("auth-title");


// Show Registration Form
document.getElementById("show-register")
    .addEventListener("click", function(event) {

        event.preventDefault();

        loginForm.hidden = true;
        registerForm.hidden = false;

        authTitle.textContent = "Create Your Account";

        authMessage.textContent = "";
    });


// Show Login Form
document.getElementById("show-login")
    .addEventListener("click", function(event) {

        event.preventDefault();

        registerForm.hidden = true;
        loginForm.hidden = false;

        authTitle.textContent = "Welcome to FoodieHub";

        authMessage.textContent = "";
    });


// Customer Registration
registerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("register-name")
        .value.trim();

    const email = document.getElementById("register-email")
        .value.trim().toLowerCase();

    const password = document.getElementById("register-password")
        .value;

    if (password.length < 6) {

        authMessage.textContent =
            "Password must contain at least 6 characters.";

        authMessage.style.color = "red";

        return;
    }

    // Check whether account already exists
    const existingAccount =
        localStorage.getItem("foodieHubDemoAccount");

    if (existingAccount) {

        const account = JSON.parse(existingAccount);

        if (account.email === email) {

            authMessage.textContent =
                "This email is already registered. Please login.";

            authMessage.style.color = "red";

            return;
        }
    }

    // Save demo account
    const customer = {
        name: name,
        email: email,
        password: password
    };

    localStorage.setItem(
        "foodieHubDemoAccount",
        JSON.stringify(customer)
    );

    alert("Registration successful! Please login.");

    registerForm.reset();

    registerForm.hidden = true;
    loginForm.hidden = false;

    document.getElementById("login-email").value = email;

    authTitle.textContent = "Welcome to FoodieHub";

    authMessage.textContent = "Account created successfully!";

    authMessage.style.color = "green";

});


// Customer Login
loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("login-email")
        .value.trim().toLowerCase();

    const password = document.getElementById("login-password")
        .value;

    const savedAccount =
        localStorage.getItem("foodieHubDemoAccount");

    if (!savedAccount) {

        authMessage.textContent =
            "No account found. Please register first.";

        authMessage.style.color = "red";

        return;
    }

    const customer = JSON.parse(savedAccount);

    // Verify login details
    if (
        customer.email === email &&
        customer.password === password
    ) {

        sessionStorage.setItem(
            "foodieHubLoggedIn",
            customer.name
        );

        showCustomerDashboard(customer.name);

    } else {

        authMessage.textContent =
            "Invalid email or password. Try again.";

        authMessage.style.color = "red";
    }

});


// Display Customer Dashboard
function showCustomerDashboard(name) {

    registerForm.hidden = true;
    loginForm.hidden = true;

    authTitle.textContent = "Welcome to FoodieHub!";

    authMessage.textContent = "";

    let dashboard = document.getElementById("auth-dashboard");

    if (!dashboard) {

        dashboard = document.createElement("div");

        dashboard.id = "auth-dashboard";

        authSection.querySelector(".auth-container")
            .appendChild(dashboard);
    }

    dashboard.hidden = false;

    dashboard.innerHTML = `
        <h3>Welcome, ${name}!</h3>

        <p>You are successfully logged in.</p>

        <button type="button" id="logout-btn">
            Logout
        </button>
    `;

    document.getElementById("logout-btn")
        .addEventListener("click", logoutCustomer);

}


// Customer Logout
function logoutCustomer() {

    sessionStorage.removeItem("foodieHubLoggedIn");

    const dashboard = document.getElementById("auth-dashboard");

    if (dashboard) {
        dashboard.hidden = true;
    }

    loginForm.hidden = false;
    registerForm.hidden = true;

    loginForm.reset();

    authTitle.textContent = "Welcome to FoodieHub";

    authMessage.textContent = "You have logged out successfully.";

    authMessage.style.color = "green";
}
// Open Login and Registration Page

document.getElementById("open-auth")
    .addEventListener("click", function(event) {

        event.preventDefault();

        authSection.hidden = false;

        authSection.scrollIntoView({
            behavior: "smooth"
        });

        authTitle.textContent = "Welcome to FoodieHub";

        loginForm.hidden = false;
        registerForm.hidden = true;

        authMessage.textContent = "";
    });
    // Customer Dashboard

function openCustomerDashboard() {
displayMyOrders()
document.getElementById("customer-name")
.textContent=customerName
    const customerName =
        sessionStorage.getItem("foodieHubLoggedIn");

    if (!customerName) {
        alert("Please login first!");
        return;
    }

    const dashboard =
        document.getElementById("customer-dashboard");

    dashboard.hidden = false;

    document.getElementById("customer-name")
        .textContent = customerName;

    dashboard.scrollIntoView({
        behavior: "smooth"
    });
}

// Logout

document.getElementById("dashboard-logout")
    .addEventListener("click", function () {

        sessionStorage.removeItem("foodieHubLoggedIn");

        document.getElementById("customer-dashboard")
            .hidden = true;

        alert("You have logged out successfully!");

    });
    function displayMyOrders() {

    const ordersContainer =
        document.getElementById("my-orders");

    const customerName =
        sessionStorage.getItem("foodieHubLoggedIn");

    if (!customerName) {
        ordersContainer.textContent =
            "Please login to view your orders.";
        return;
    }

    const orders = JSON.parse(
        localStorage.getItem("foodieHubOrders")
    ) || [];

    const customerOrders = orders.filter(
        order => order.customerName === customerName
    );

    ordersContainer.replaceChildren();

    if (customerOrders.length === 0) {
        ordersContainer.textContent =
            "You have not placed any orders yet.";
        return;
    }

    customerOrders.forEach(order => {
        ordersContainer.appendChild(card);
        const cancelButton = document.createElement("button");

cancelButton.textContent = "Cancel Order";
cancelButton.className = "cancel-order-btn";

cancelButton.addEventListener("click", function() {
    if (confirm("Are you sure you want to cancel this order?")) {
        cancelOrder(order.orderId);
    }
});

card.appendChild(cancelButton);

        const card = document.createElement("div");
        card.className = "dashboard-card";

        const heading = document.createElement("h3");
        heading.textContent = "Order ID: " + order.orderId;

        const date = document.createElement("p");
        date.textContent = "Date: " + order.date;

        const items = document.createElement("p");
        items.textContent = "Items: " +
            order.items.map(item =>
                item.name + " × " + item.quantity
            ).join(", ");

        const amount = document.createElement("p");
        amount.textContent = "Total: ₹" + order.total;

        const status = document.createElement("p");
        status.textContent = "Status: " + order.status;

        card.append(heading, date, items, amount, status);

        ordersContainer.appendChild(card);
    });
}
const dashboardLink = document.getElementById("open-dashboard");

dashboardLink.addEventListener("click", function(event) {
    event.preventDefault();
    openCustomerDashboard();
});
function cancelOrder(orderId) {
    let orders = JSON.parse(
        localStorage.getItem("foodieHubOrders")
    ) || [];

    orders = orders.map(order => {
        if (order.orderId === orderId &&
            order.status === "Order Placed") {
            return {
                ...order,
                status: "Cancelled"
            };
        }

        return order;
    });

    localStorage.setItem(
        "foodieHubOrders",
        JSON.stringify(orders)
    );

    displayMyOrders();

    alert("Order cancelled successfully!");
}
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("contact-name").value;
    const result = document.getElementById("contact-result");

    result.textContent =
        "Thank you, " + name + "! Your message has been received.";

    contactForm.reset();
});
const themeToggle = document.getElementById("theme-toggle");

// Load saved theme
const savedTheme = localStorage.getItem("foodieHubTheme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️ Light Mode";
}

themeToggle.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("foodieHubTheme", "dark");
        themeToggle.textContent = "☀️ Light Mode";
    } else {
        localStorage.setItem("foodieHubTheme", "light");
        themeToggle.textContent = "🌙 Dark Mode";
    }
});
const reviewForm = document.getElementById("review-form");
const reviewsList = document.getElementById("reviews-list");

let reviews = JSON.parse(
    localStorage.getItem("foodieHubReviews")
) || [];

function displayReviews() {
    reviewsList.replaceChildren();

    reviews.forEach(review => {
        const card = document.createElement("div");
        card.className = "review-card";

        const name = document.createElement("h3");
        name.textContent = review.name;

        const rating = document.createElement("p");
        rating.textContent = "Rating: " + "⭐".repeat(review.rating);

        const message = document.createElement("p");
        message.textContent = review.message;

        card.append(name, rating, message);
        reviewsList.appendChild(card);
    });
}

reviewForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const review = {
        name: document.getElementById("review-name").value.trim(),
        rating: Number(document.getElementById("review-rating").value),
        message: document.getElementById("review-text").value.trim()
    };

    reviews.push(review);

    localStorage.setItem(
        "foodieHubReviews",
        JSON.stringify(reviews)
    );

    reviewForm.reset();
    displayReviews();

    alert("Thank you for your review!");
});

displayReviews();
const foodModal = document.getElementById("food-modal");

function showFoodDetails(food) {
    document.getElementById("modal-food-name").textContent = food.name;
    document.getElementById("modal-food-description").textContent =
        food.description || "Delicious food freshly prepared for you.";

    document.getElementById("modal-food-price").textContent = food.price;

    foodModal.hidden = false;

    document.getElementById("modal-add-cart").onclick = function() {
        addToCart(food.id);
        foodModal.hidden = true;
    };
}

document.getElementById("close-modal").addEventListener("click", function() {
    foodModal.hidden = true;
});

foodModal.addEventListener("click", function(event) {
    if (event.target === foodModal) {
        foodModal.hidden = true;
    }
});
let wishlist = JSON.parse(
    localStorage.getItem("foodieHubWishlist")
) || [];

function addToWishlist(foodId) {
    const food = foods.find(item => item.id === foodId);

    if (!food) return;

    if (wishlist.some(item => item.id === foodId)) {
        alert("This food is already in your wishlist!");
        return;
    }

    wishlist.push(food);

    localStorage.setItem(
        "foodieHubWishlist",
        JSON.stringify(wishlist)
    );

    displayWishlist();
}

function displayWishlist() {
    const container = document.getElementById("wishlist-items");
    container.replaceChildren();

    if (wishlist.length === 0) {
        container.textContent = "Your wishlist is empty.";
        return;
    }

    wishlist.forEach(food => {
        const card = document.createElement("div");
        card.className = "wishlist-card";

        const name = document.createElement("h3");
        name.textContent = food.name;

        const price = document.createElement("p");
        price.textContent = "₹" + food.price;

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove ❤️";

        removeButton.addEventListener("click", function() {
            wishlist = wishlist.filter(item => item.id !== food.id);

            localStorage.setItem(
                "foodieHubWishlist",
                JSON.stringify(wishlist)
            );

            displayWishlist();
        });

        card.append(name, price, removeButton);
        container.appendChild(card);
    });
}

displayWishlist();
const favouriteButton = document.createElement("button");

favouriteButton.textContent = "❤️ Favourite";

favouriteButton.addEventListener("click", function() {
    addToWishlist(food.id);
});

card.appendChild(favouriteButton);