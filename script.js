// ===== DATA KERANJANG =====
let cart = [];

// ===== FUNGSI UTAMA =====

// Tambahkan produk ke keranjang
function addToCart(productName, productPrice) {
    cart.push({
        name: productName,
        price: productPrice
    });

    updateCartBadge();
    alert(`${productName} berhasil ditambahkan ke keranjang! Klik tombol Keranjang untuk melanjutkan.`);
}

// Update badge keranjang
function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    badge.textContent = cart.length;
}

// Buka modal checkout
function openCheckout() {
    if (cart.length === 0) {
        alert('Keranjang Anda kosong. Silakan pilih produk terlebih dahulu.');
        return;
    }

    const modal = document.getElementById('checkoutModal');
    const overlay = document.getElementById('modalOverlay');

    displayCartItems();
    calculateTotal();

    modal.classList.add('active');
    overlay.classList.add('active');
}

// Tutup modal checkout
function closeCheckout() {
    const modal = document.getElementById('checkoutModal');
    const overlay = document.getElementById('modalOverlay');

    modal.classList.remove('active');
    overlay.classList.remove('active');
}

// Tampilkan daftar produk di keranjang
function displayCartItems() {
    const cartItemsDiv = document.getElementById('cartItems');
    cartItemsDiv.innerHTML = '';

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p style="text-align: center; color: #999;">Keranjang kosong</p>';
        return;
    }

    cart.forEach((item, index) => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <span class="cart-item-name">${item.name}</span>
            <span class="cart-item-price">Rp ${item.price.toLocaleString('id-ID')}</span>
        `;
        cartItemsDiv.appendChild(cartItem);
    });
}

// Hitung total harga
function calculateTotal() {
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    document.getElementById('totalPrice').textContent = `Rp ${total.toLocaleString('id-ID')}`;
}

// Update opsi pengiriman (tampilkan/sembunyikan alamat)
function updateDeliveryOptions() {
    const selectedMethod = document.querySelector('input[name="pengambilan"]:checked').value;
    const addressSection = document.getElementById('deliveryAddressSection');

    if (selectedMethod === 'delivery') {
        addressSection.style.display = 'block';
    } else {
        addressSection.style.display = 'none';
        document.getElementById('deliveryAddress').value = '';
    }
}

// Submit pesanan
function submitOrder() {
    const pengambilan = document.querySelector('input[name="pengambilan"]:checked').value;
    const pembayaran = document.querySelector('input[name="pembayaran"]:checked').value;
    const alamat = document.getElementById('deliveryAddress').value;

    // Validasi
    if (cart.length === 0) {
        alert('Keranjang Anda kosong!');
        return;
    }

    if (pengambilan === 'delivery' && alamat.trim() === '') {
        alert('Silakan masukkan alamat pengiriman terlebih dahulu!');
        return;
    }

    // Persiapkan data pesanan
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    const metodeText = pengambilan === 'takeaway' ? 'Take Away' : 'Delivery';
    const pembayaranText = pembayaran === 'qris' ? 'QRIS' : 'Transfer Bank';

    // Tampilkan alert sukses
    let message = `✅ Pesanan Berhasil Dibuat!\n\n`;
    message += `Metode Pengambilan: ${metodeText}\n`;
    message += `Metode Pembayaran: ${pembayaranText}\n`;
    message += `Total Harga: Rp ${total.toLocaleString('id-ID')}\n\n`;

    if (pengambilan === 'delivery') {
        message += `Alamat Pengiriman:\n${alamat}\n\n`;
    }

    message += `Terima kasih telah berbelanja di Toko Sembako Ibu Sari!\nSilakan hubungi kami via WhatsApp untuk konfirmasi pesanan.`;

    alert(message);

    // Reset keranjang dan tutup modal
    cart = [];
    updateCartBadge();
    closeCheckout();
}

// ===== EVENT LISTENERS =====

// Event listener untuk tombol keranjang di navbar
document.addEventListener('DOMContentLoaded', function() {
    const cartBtn = document.getElementById('cartBtn');
    cartBtn.addEventListener('click', openCheckout);

    // Smooth scroll untuk link navigasi
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
            }
        });
    });
});
