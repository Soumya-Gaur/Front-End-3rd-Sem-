
// ================= PRODUCT ARRAY =================

// Array of objects containing product details

const products = [

    {
        id: 1,
        name: "Wireless Headphones",
        price: 2499,
        originalPrice: 3499,
        discount: 29,
        description: "Comfortable headphones with clear sound.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
        category: "Electronics",
        rating: 4.5,
        inStock: true
    },

    {
        id: 2,
        name: "Smart Watch",
        price: 1999,
        originalPrice: 2999,
        discount: 33,
        description: "A stylish smartwatch for daily use.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
        category: "Accessories",
        rating: 4.2,
        inStock: true
    },

    {
        id: 3,
        name: "Running Shoes",
        price: 1799,
        originalPrice: 2499,
        discount: 28,
        description: "Lightweight shoes for everyday workouts.",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
        category: "Footwear",
        rating: 4.4,
        inStock: true
    },

    {
        id: 4,
        name: "Travel Backpack",
        price: 1299,
        originalPrice: 1999,
        discount: 35,
        description: "A spacious backpack for college and travel.",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
        category: "Bags",
        rating: 4.3,
        inStock: true
    },

    {
        id: 5,
        name: "Digital Camera",
        price: 15999,
        originalPrice: 18999,
        discount: 16,
        description: "Capture memorable moments.",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500",
        category: "Electronics",
        rating: 4.6,
        inStock: true
    },

    {
        id: 6,
        name: "Sunglasses",
        price: 899,
        originalPrice: 1499,
        discount: 40,
        description: "Stylish sunglasses for everyday wear.",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500",
        category: "Fashion",
        rating: 4.1,
        inStock: true
    },

    {
        id: 7,
        name: "Coffee Maker",
        price: 3499,
        originalPrice: 4499,
        discount: 22,
        description: "Make fresh coffee at home.",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500",
        category: "Home Appliances",
        rating: 4.4,
        inStock: false
    }

];


// ================= CART ARRAY =================

// This array stores the products added to cart

let cart = [];


// ================= DISPLAY PRODUCTS =================

function displayProducts() {

    // Get the product container from HTML

    let container = document.getElementById("productContainer");

    // Clear the container

    container.innerHTML = "";


    // Loop through every product

    products.forEach(function(product) {

        // Create a new div

        let card = document.createElement("div");

        card.className = "col-md-4 col-sm-6";


        // Add product details inside the div

        card.innerHTML = `

            <div class="product-card">

                <img src="${product.image}" alt="${product.name}">

                <h5>${product.name}</h5>

                <p>${product.description}</p>

                <p>⭐ ${product.rating}</p>

                <p class="price">
                    ₹${product.price}

                    <span class="old-price">
                        ₹${product.originalPrice}
                    </span>
                </p>

                <p class="discount">
                    ${product.discount}% OFF
                </p>

                <p>Category: ${product.category}</p>

                ${
                    product.inStock
                    ? `<button class="btn btn-success w-100"
                        onclick="addToCart(${product.id})">
                        Add to Cart
                      </button>`
                    : `<p class="out-of-stock">Out of Stock</p>`
                }

            </div>

        `;


        // Add card to the webpage

        container.appendChild(card);

    });

}


// ================= ADD TO CART =================

function addToCart(id) {

    // Find the product using its ID

    let product = products.find(function(item) {

        return item.id === id;

    });


    // Check if product is in stock

    if (product.inStock === false) {

        alert("Product is out of stock!");

        return;

    }


    // Check if product already exists in cart

    let existingProduct = cart.find(function(item) {

        return item.id === id;

    });


    if (existingProduct) {

        // Increase quantity

        existingProduct.quantity++;

    } else {

        // Add product to cart

        cart.push({

            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1

        });

    }


    // Refresh cart

    displayCart();

}


// ================= DISPLAY CART =================

function displayCart() {

    let cartContainer = document.getElementById("cartItems");

    cartContainer.innerHTML = "";


    // Variables for calculation

    let total = 0;
    let count = 0;


    // Check if cart is empty

    if (cart.length === 0) {

        cartContainer.innerHTML = "<p>Your cart is empty.</p>";

    }


    // Loop through cart products

    cart.forEach(function(item) {

        // Calculate subtotal

        let subtotal = item.price * item.quantity;

        total = total + subtotal;

        count = count + item.quantity;


        // Create cart item

        let cartItem = document.createElement("div");

        cartItem.className = "cart-item";


        cartItem.innerHTML = `

            <h6>${item.name}</h6>

            <p>Price: ₹${item.price}</p>

            <p>Subtotal: ₹${subtotal}</p>

            <button class="quantity-btn"
                onclick="decreaseQuantity(${item.id})">
                -
            </button>

            <span>${item.quantity}</span>

            <button class="quantity-btn"
                onclick="increaseQuantity(${item.id})">
                +
            </button>

            <button class="btn btn-sm btn-danger"
                onclick="removeFromCart(${item.id})">
                Remove
            </button>

        `;


        cartContainer.appendChild(cartItem);

    });


    // Update grand total

    document.getElementById("grandTotal").innerText =
        "₹" + total;


    // Update cart quantity in navbar

    document.getElementById("cartCount").innerText =
        count;

}


// ================= INCREASE QUANTITY =================

function increaseQuantity(id) {

    let item = cart.find(function(product) {

        return product.id === id;

    });


    if (item) {

        item.quantity++;

        displayCart();

    }

}


// ================= DECREASE QUANTITY =================

function decreaseQuantity(id) {

    let item = cart.find(function(product) {

        return product.id === id;

    });


    if (item) {

        item.quantity--;


        // Remove item if quantity becomes zero

        if (item.quantity === 0) {

            removeFromCart(id);

        } else {

            displayCart();

        }

    }

}


// ================= REMOVE PRODUCT =================

function removeFromCart(id) {

    // Filter removes the selected product

    cart = cart.filter(function(item) {

        return item.id !== id;

    });


    displayCart();

}


// ================= CHECKOUT =================

function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

    } else {

        alert("Thank you for shopping!");

    }

}


// ================= SCROLL TO CART =================

function scrollToCart() {

    document.getElementById("cartSection").scrollIntoView({

        behavior: "smooth"

    });

}


// ================= INITIAL DISPLAY =================

// Display products when page loads

displayProducts();

// Display cart when page loads

displayCart();
