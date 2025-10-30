let cart = [];
const products = [
    { id: 1, name: 'สินค้า 1', price: 699 },
    { id: 2, name: 'สินค้า 2', price: 999 },
    { id: 3, name: 'สินค้า 3', price: 1299 }
];

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    cart.push(product);
    updateCartCount();
}

function updateCartCount() {
    document.getElementById('cart-count').textContent = cart.length;
}

document.querySelector('.cart-icon').addEventListener('click', showCart);

function showCart() {
    const modal = document.getElementById('cart-modal');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        cartItems.innerHTML += `<div>${item.name} - ฿${item.price}</div>`;
        total += item.price;
    });

    cartTotal.textContent = total.toFixed(2);
    modal.style.display = 'block';
}

function closeCart() {
    document.getElementById('cart-modal').style.display = 'none';
}
