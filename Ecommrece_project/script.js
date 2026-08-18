// --- State Variables ---
let cart = []; 
let currentTotal = 0;

// --- DOM Element Selection ---
const darkBtn = document.getElementById('darkBtn');
const searchInput = document.getElementById('search');
const cards = document.querySelectorAll('.card');

// Product Popup Elements
const popup = document.getElementById('popup');
const closeBtn = document.getElementById('close');
const productTitleEl = document.getElementById('productTitle');
const productPriceEl = document.getElementById('productPrice');

// Cart Elements
const addToCartBtns = document.querySelectorAll('.card button');
const cartCountEl = document.getElementById('cart-count');
const openCartBtn = document.getElementById('openCart');
const cartModal = document.getElementById('cartModal');
const closeCartBtn = document.getElementById('closeCart');
const cartItemsList = document.getElementById('cartItemsList');
const cartTotalEl = document.getElementById('cartTotal');

// Checkout Elements
const checkoutBtn = document.getElementById('checkoutBtn');
const checkoutModal = document.getElementById('checkoutModal');
const closeCheckoutBtn = document.getElementById('closeCheckout');
const checkoutForm = document.getElementById('checkoutForm');
const payAmountEl = document.getElementById('payAmount');

// --- Feature 1: Dark Mode Toggle ---
darkBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
        darkBtn.textContent = '☀️ Light Mode';
    } else {
        darkBtn.textContent = '🌙 Dark Mode';
    }
});

// --- Feature 2: Add to Cart & Calculate Total ---
addToCartBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation(); 
        
        const card = btn.parentElement;
        const name = card.getAttribute('data-name');
        const priceText = card.querySelector('p').textContent;
        const price = parseInt(priceText.replace('₹', '').replace(',', ''));
        
        cart.push({ name, price });
        cartCountEl.textContent = cart.length;
        updateCartUI();
        
        const originalText = btn.textContent;
        btn.textContent = 'Added!';
        btn.style.backgroundColor = '#28a745'; 
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.backgroundColor = ''; 
        }, 1000);
    });
});

function updateCartUI() {
    cartItemsList.innerHTML = ''; 
    currentTotal = 0;
    
    cart.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.name} - ₹${item.price.toLocaleString('en-IN')}`;
        cartItemsList.appendChild(li);
        currentTotal += item.price; 
    });
    
    cartTotalEl.textContent = currentTotal.toLocaleString('en-IN');
    payAmountEl.textContent = currentTotal.toLocaleString('en-IN'); // Update checkout button too
}

// --- Cart Modal Open/Close Logic ---
openCartBtn.addEventListener('click', () => {
    cartModal.style.display = 'flex';
});

closeCartBtn.addEventListener('click', () => {
    cartModal.style.display = 'none';
});

// --- Feature 6: Checkout Process ---
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert("Your cart is empty! Add some products first.");
        return;
    }
    // Hide cart, show checkout
    cartModal.style.display = 'none';
    checkoutModal.style.display = 'flex';
});

closeCheckoutBtn.addEventListener('click', () => {
    checkoutModal.style.display = 'none';
});

// Handle the final form submission
checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevents the page from actually reloading
    
    alert(`Payment Successful! 🎉\nYour order of ₹${currentTotal.toLocaleString('en-IN')} has been placed.`);
    
    // Reset everything
    cart = [];
    cartCountEl.textContent = 0;
    updateCartUI();
    checkoutForm.reset();
    checkoutModal.style.display = 'none';
});

// --- Feature 3: Search Functionality ---
searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    
    cards.forEach(card => {
        const productName = card.getAttribute('data-name').toLowerCase();
        if (productName.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
});

// --- Feature 4: Category Filtering ---
function filterProducts(category) {
    cards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (category === 'all' || cardCategory === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// --- Feature 5: Product Popup Logic ---
cards.forEach(card => {
    card.addEventListener('click', () => {
        const name = card.getAttribute('data-name');
        const price = card.querySelector('p').textContent;
        
        productTitleEl.textContent = name;
        productPriceEl.textContent = `Price: ${price}`;
        popup.style.display = 'flex';
    });
});

// Close product popup when 'X' is clicked
closeBtn.addEventListener('click', () => {
    popup.style.display = 'none';
});

// Close modals when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === popup) {
        popup.style.display = 'none';
    }
    if (e.target === cartModal) {
        cartModal.style.display = 'none';
    }
    if (e.target === checkoutModal) {
        checkoutModal.style.display = 'none';
    }
});