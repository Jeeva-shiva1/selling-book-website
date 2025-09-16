// Book data
const books = [
    {
        id: 1,
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        price: 12.99,
        image: "https://covers.openlibrary.org/b/id/7222246-L.jpg"
    },
    {
        id: 2,
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        price: 10.99,
        image: "https://covers.openlibrary.org/b/id/8228691-L.jpg"
    },
    {
        id: 3,
        title: "1984",
        author: "George Orwell",
        price: 9.50,
        image: "https://covers.openlibrary.org/b/id/7222246-L.jpg"
    },
    {
        id: 4,
        title: "Pride and Prejudice",
        author: "Jane Austen",
        price: 7.25,
        image: "https://covers.openlibrary.org/b/id/8231856-L.jpg"
    }
];

// Cart
let cart = [];

function renderBooks() {
    const bookList = document.getElementById('book-list');
    bookList.innerHTML = '';
    books.forEach(book => {
        const card = document.createElement('div');
        card.className = 'book-card';
        card.innerHTML = `
            <img src="${book.image}" alt="${book.title}">
            <h3>${book.title}</h3>
            <p>by ${book.author}</p>
            <p>$${book.price.toFixed(2)}</p>
            <button onclick="addToCart(${book.id})">Add to Cart</button>
        `;
        bookList.appendChild(card);
    });
}

function addToCart(bookId) {
    const book = books.find(b => b.id === bookId);
    const cartItem = cart.find(item => item.id === bookId);
    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        cart.push({ ...book, quantity: 1 });
    }
    updateCartCount();
}

function updateCartCount() {
    document.getElementById('cart-count').textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

function showCart() {
    document.getElementById('cart-modal').classList.remove('hidden');
    renderCartItems();
}

function hideCart() {
    document.getElementById('cart-modal').classList.add('hidden');
}

function renderCartItems() {
    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = `
            <strong>${item.title}</strong> (${item.quantity}) - $${(item.price * item.quantity).toFixed(2)}
            <button onclick="removeFromCart(${item.id})" style="background: #e74c3c; color: white; border:none; border-radius:4px; margin-left:10px;">Remove</button>
        `;
        cartItems.appendChild(li);
        total += item.price * item.quantity;
    });
    document.getElementById('cart-total').textContent = "Total: $" + total.toFixed(2);
}

function removeFromCart(bookId) {
    cart = cart.filter(item => item.id !== bookId);
    updateCartCount();
    renderCartItems();
}

// Event Listeners
document.getElementById('cart-btn').addEventListener('click', showCart);
document.getElementById('close-cart').addEventListener('click', hideCart);

// Initial render
renderBooks();
updateCartCount();

// Expose functions for inline onclick
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;