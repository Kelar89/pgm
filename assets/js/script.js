document.addEventListener('DOMContentLoaded', function() {

    // --- KONFIGURASI ---
    const NOMOR_WA_ADMIN = '6285894448143'; // Ganti 08 menjadi 62
    const ONGKIR_PER_BOX = 10000;

    // --- DATABASE PRODUK & KONTEN ---
    const products = [
        { id: 1, name: 'PGM Sachet (22g)', price: 15000, image: 'https://via.placeholder.com/400x300.png?text=PGM+Sachet', desc: 'Coba kebaikan PGM dalam kemasan sachet praktis. Mudah dibawa dan diseduh kapan saja.', type: 'item', boxes: 0.1 },
        { id: 2, name: 'PGM Box (Isi 10 Sachet)', price: 150000, image: 'https://via.placeholder.com/400x300.png?text=PGM+Box', desc: 'Stok kesehatan untuk 10 hari. Lebih hemat dan praktis untuk konsumsi rutin keluarga.', type: 'item', boxes: 1 },
        { id: 3, name: 'Paket Sehat (2 Box)', price: 285000, originalPrice: 300000, image: 'https://via.placeholder.com/400x300.png?text=Paket+Sehat', desc: 'Mulai hidup sehat dengan stok 20 hari. Harga lebih hemat, manfaat lebih terasa!', type: 'bundle', boxes: 2, badge: 'Hemat 15rb' },
        { id: 4, name: 'Paket Keluarga (4 Box)', price: 550000, originalPrice: 600000, image: 'https://via.placeholder.com/400x300.png?text=Paket+Keluarga', desc: 'Pilihan paling cerdas! Stok untuk seluruh keluarga dengan diskon maksimal dan gratis ongkir.', type: 'bundle', boxes: 4, badge: 'Best Seller', freeShipping: true }
    ];

    const testimonials = [
        {
            name: 'Andi Saputra',
            location: 'Jakarta',
            image: 'https://i.pravatar.cc/150?u=andi',
            comment: 'Badan jadi lebih enteng dan nggak gampang capek setelah rutin minum PGM. Rasanya juga enak, nggak prengus sama sekali. Recommended!'
        },
        {
            name: 'Siti Aminah',
            location: 'Tangerang',
            image: 'https://i.pravatar.cc/150?u=siti',
            comment: 'Anak saya yang tadinya susah minum susu, sekarang malah ketagihan PGM. Pencernaannya jadi lebih lancar. Terima kasih Amu Farm!'
        },
        {
            name: 'Bambang Wijoyo',
            location: 'Bekasi',
            image: 'https://i.pravatar.cc/150?u=bambang',
            comment: 'Sebagai pekerja kantoran, PGM ini booster stamina banget. Nggak gampang ngantuk dan lebih fokus kerja. Pengiriman juga cepat.'
        }
    ];
    
    const faqs = [
        { q: 'Apakah susu PGM aman untuk penderita asam lambung?', a: 'Sangat aman. Susu kambing etawa memiliki sifat basa (alkaline) yang dapat membantu menetralkan asam lambung dan nyaman bagi sistem pencernaan.' },
        { q: 'Berapa takaran penyajian yang ideal?', a: 'Untuk hasil optimal, seduh satu sachet PGM dengan 150ml air hangat. Minum 2 kali sehari, pagi sebelum sarapan dan malam sebelum tidur.' },
        { q: 'Apakah ada bau prengus (bau khas kambing)?', a: 'Tidak. PGM diolah dengan teknologi modern untuk menghilangkan bau prengus, sehingga menghasilkan rasa yang gurih dan nikmat untuk dikonsumsi.' },
        { q: 'Bolehkah dikonsumsi oleh anak-anak?', a: 'Tentu saja. Susu kambing etawa sangat baik untuk pertumbuhan dan perkembangan anak di atas usia 1 tahun karena nutrisinya yang kaya dan mudah dicerna.' }
    ];
    
    const dummyNames = ["Budi", "Citra", "Dewi", "Eko", "Fitri", "Gilang", "Hesti", "Indra", "Joko", "Kartika", "Lina", "Mira", "Nina", "Oscar", "Putri", "Rian", "Sari", "Tono", "Utami", "Vino", "Wati", "Yudi", "Zahra", "Agus", "Bella", "Chandra", "Dina", "Fajar", "Gita", "Hadi"];

    // --- DOM ELEMENTS ---
    const loadingScreen = document.getElementById('loading-screen');
    const productContainer = document.querySelector('#produk .row');
    const testimonialContainer = document.querySelector('#testimonialCarousel .carousel-inner');
    const faqContainer = document.getElementById('faqAccordion');
    const cartBadge = document.getElementById('cart-badge');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartEmptyMessage = document.getElementById('cart-empty-message');
    const cartSummary = document.getElementById('cart-summary');
    const cartSubtotalEl = document.getElementById('cart-subtotal');
    const cartShippingEl = document.getElementById('cart-shipping');
    const cartTotalEl = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');
    const checkoutForm = document.getElementById('checkout-form');
    const bantuanBtn = document.getElementById('bantuan-btn');
    
    let cart = [];

    // --- INITIALIZATION ---
    window.onload = () => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => loadingScreen.style.display = 'none', 500);
        AOS.init({ duration: 1000, once: true });
        renderProducts();
        renderTestimonials();
        renderFaqs();
        updateCart();
        startDummyNotifications();
    };
    
    bantuanBtn.href = `https://wa.me/${NOMOR_WA_ADMIN}?text=Halo%2C%20saya%20butuh%20bantuan%20mengenai%20produk%20PGM.`;

    // --- RENDER FUNCTIONS ---
    function renderProducts() {
        productContainer.innerHTML = products.map(p => `
            <div class="col-lg-3 col-md-6 d-flex align-items-stretch mb-4" data-aos="zoom-in" data-aos-delay="${p.id * 100}">
                <div class="card product-card w-100">
                    ${p.badge ? `<span class="badge ${p.freeShipping ? 'bg-danger' : 'bg-success'}">${p.badge}</span>` : ''}
                    <img src="${p.image}" class="card-img-top" alt="${p.name}">
                    <div class="card-body">
                        <h5 class="card-title">${p.name}</h5>
                        <p class="card-text">${p.desc}</p>
                        <div class="mt-auto">
                           <div class="d-flex justify-content-between align-items-center mb-3">
                                <p class="price mb-0">${formatRupiah(p.price)}</p>
                                ${p.originalPrice ? `<p class="original-price mb-0">${formatRupiah(p.originalPrice)}</p>` : ''}
                           </div>
                            <button class="btn btn-primary w-100 add-to-cart-btn" data-id="${p.id}">
                                <i class="fas fa-cart-plus"></i> Tambah ke Keranjang
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    function renderTestimonials() {
        testimonialContainer.innerHTML = testimonials.map((t, index) => `
            <div class="carousel-item ${index === 0 ? 'active' : ''}">
                <div class="testimonial-card">
                    <img src="${t.image}" class="testimonial-img" alt="${t.name}">
                    <h3>${t.name}</h3>
                    <h4>${t.location}</h4>
                    <p class="testimonial-text">
                        <i class="fas fa-quote-left quote-icon-left"></i>
                        ${t.comment}
                        <i class="fas fa-quote-right quote-icon-right"></i>
                    </p>
                </div>
            </div>
        `).join('');
    }

    function renderFaqs() {
        faqContainer.innerHTML = faqs.map((f, index) => `
            <div class="accordion-item">
                <h2 class="accordion-header" id="heading${index}">
                    <button class="accordion-button ${index > 0 ? 'collapsed' : ''}" type="button" data-bs-toggle="collapse" data-bs-target="#collapse${index}">
                        ${f.q}
                    </button>
                </h2>
                <div id="collapse${index}" class="accordion-collapse collapse ${index === 0 ? 'show' : ''}" data-bs-parent="#faqAccordion">
                    <div class="accordion-body">${f.a}</div>
                </div>
            </div>
        `).join('');
    }

    // --- CART LOGIC ---
    function addToCart(productId) {
        const product = products.find(p => p.id === productId);
        const cartItem = cart.find(item => item.id === productId);

        if (cartItem) {
            cartItem.quantity++;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        updateCart();
    }
    
    function updateCart() {
        if (cart.length === 0) {
            cartEmptyMessage.classList.remove('d-none');
            cartSummary.classList.add('d-none');
            checkoutBtn.disabled = true;
        } else {
            cartEmptyMessage.classList.add('d-none');
            cartSummary.classList.remove('d-none');
            checkoutBtn.disabled = false;
        }

        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="d-flex justify-content-between align-items-center mb-3">
                <div>
                    <h6 class="mb-0">${item.name}</h6>
                    <small>${formatRupiah(item.price)} x ${item.quantity}</small>
                </div>
                <div class="d-flex align-items-center">
                    <strong>${formatRupiah(item.price * item.quantity)}</strong>
                    <button class="btn btn-sm btn-outline-danger ms-3 remove-from-cart-btn" data-id="${item.id}">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            </div>
        `).join('');

        cartBadge.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
        calculateTotal();
    }
    
    function removeFromCart(productId) {
        cart = cart.filter(item => item.id !== productId);
        updateCart();
    }
    
    function calculateTotal() {
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        const totalBoxes = cart.reduce((sum, item) => sum + (item.boxes * item.quantity), 0);
        const hasFreeShipping = cart.some(item => item.freeShipping && item.quantity > 0);
        const shipping = hasFreeShipping ? 0 : Math.ceil(totalBoxes) * ONGKIR_PER_BOX;
        
        const total = subtotal + shipping;
        
        cartSubtotalEl.textContent = formatRupiah(subtotal);
        cartShippingEl.textContent = shipping === 0 ? 'GRATIS' : formatRupiah(shipping);
        cartTotalEl.textContent = formatRupiah(total);
    }
    
    // --- CHECKOUT LOGIC ---
    function generateWhatsAppMessage() {
        const nama = document.getElementById('nama').value;
        const hp = document.getElementById('hp').value;
        const alamat = document.getElementById('alamat').value;

        let message = `Halo Amu Farm, saya ingin memesan PGM.\n\n`;
        message += `Berikut adalah detail pesanan saya:\n`;
        message += `---------------------------------------\n`;
        message += `*Nama:* ${nama}\n`;
        message += `*No. HP:* ${hp}\n`;
        message += `*Alamat:* ${alamat}\n`;
        message += `---------------------------------------\n\n`;
        message += `*Detail Pesanan:*\n`;

        cart.forEach(item => {
            message += `▪️ ${item.name} (x${item.quantity}) - ${formatRupiah(item.price * item.quantity)}\n`;
        });
        
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const totalBoxes = cart.reduce((sum, item) => sum + (item.boxes * item.quantity), 0);
        const hasFreeShipping = cart.some(item => item.freeShipping && item.quantity > 0);
        const shipping = hasFreeShipping ? 0 : Math.ceil(totalBoxes) * ONGKIR_PER_BOX;
        const total = subtotal + shipping;

        message += `\n---------------------------------------\n`;
        message += `*Subtotal:* ${formatRupiah(subtotal)}\n`;
        message += `*Ongkos Kirim:* ${shipping === 0 ? 'GRATIS' : formatRupiah(shipping)}\n`;
        message += `*TOTAL PESANAN:* *${formatRupiah(total)}*\n`;
        message += `---------------------------------------\n\n`;
        message += `Mohon segera diproses. Terima kasih!`;
        
        return encodeURIComponent(message);
    }

    // --- DUMMY NOTIFICATIONS ---
    function startDummyNotifications() {
        const notificationEl = document.getElementById('dummy-notification');
        
        function showNotification() {
            const randomName = dummyNames[Math.floor(Math.random() * dummyNames.length)];
            const randomProduct = products[Math.floor(Math.random() * products.length)];
            
            notificationEl.innerHTML = `🔥 ${randomName} baru saja memesan <strong>${randomProduct.name}</strong>`;
            notificationEl.classList.add('show');
            
            setTimeout(() => {
                notificationEl.classList.remove('show');
            }, 5000); // Tampil selama 5 detik
            
            // Jadwalkan notifikasi berikutnya
            const nextTime = Math.random() * (20000 - 8000) + 8000; // Antara 8-20 detik
            setTimeout(showNotification, nextTime);
        }
        
        setTimeout(showNotification, 7000); // Notifikasi pertama muncul setelah 7 detik
    }

    // --- EVENT LISTENERS ---
    productContainer.addEventListener('click', function(e) {
        if (e.target.classList.contains('add-to-cart-btn')) {
            const productId = parseInt(e.target.dataset.id);
            addToCart(productId);
            // Tampilkan notifikasi kecil
            const addedAlert = document.createElement('div');
            addedAlert.className = 'alert alert-success position-fixed bottom-0 end-0 m-3';
            addedAlert.textContent = 'Produk ditambahkan ke keranjang!';
            document.body.appendChild(addedAlert);
            setTimeout(() => addedAlert.remove(), 2000);
        }
    });

    cartItemsContainer.addEventListener('click', function(e) {
        if (e.target.closest('.remove-from-cart-btn')) {
            const productId = parseInt(e.target.closest('.remove-from-cart-btn').dataset.id);
            removeFromCart(productId);
        }
    });

    checkoutBtn.addEventListener('click', function() {
        if (!checkoutForm.checkValidity()) {
            checkoutForm.classList.add('was-validated');
        } else {
            const message = generateWhatsAppMessage();
            window.open(`https://wa.me/${NOMOR_WA_ADMIN}?text=${message}`, '_blank');
        }
    });
    
    // --- HELPER FUNCTIONS ---
    function formatRupiah(number) {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(number);
    }
});
document.addEventListener('DOMContentLoaded', function() {

    // --- KONFIGURASI ---
    const NOMOR_WA_ADMIN = '6285894448143'; 
    const ONGKIR_PER_BOX = 10000;
    // Atur tanggal akhir promo (Tahun, Bulan-1, Hari, Jam, Menit, Detik)
    const PROMO_END_DATE = new Date(2025, 9, 27, 23, 59, 59); 

    // --- DATABASE PRODUK & KONTEN ---
    const products = [
        { id: 1, name: 'PGM Sachet (22g)', price: 15000, image: 'assets/images/product-sachet.png', desc: 'Coba kebaikan PGM dalam kemasan sachet praktis. Mudah dibawa dan diseduh kapan saja.', type: 'item', boxes: 0.1 },
        { id: 2, name: 'PGM Box (Isi 10 Sachet)', price: 150000, image: 'assets/images/product-box.png', desc: 'Stok kesehatan untuk 10 hari. Lebih hemat dan praktis untuk konsumsi rutin keluarga.', type: 'item', boxes: 1 },
        { id: 3, name: 'Paket Sehat (2 Box)', price: 285000, originalPrice: 300000, image: 'assets/images/product-paket1.png', desc: 'Mulai hidup sehat dengan stok 20 hari. Harga lebih hemat, manfaat lebih terasa!', type: 'bundle', boxes: 2, badge: 'Hemat 15rb' },
        { id: 4, name: 'Paket Keluarga (4 Box)', price: 550000, originalPrice: 600000, image: 'assets/images/product-paket2.png', desc: 'Pilihan paling cerdas! Stok untuk seluruh keluarga dengan diskon maksimal dan gratis ongkir.', type: 'bundle', boxes: 4, badge: 'Best Seller', freeShipping: true }
    ];

    const testimonials = [
        { name: 'Andi Saputra', location: 'Jakarta', image: 'https://i.pravatar.cc/150?u=andi', comment: 'Badan jadi lebih enteng dan nggak gampang capek setelah rutin minum PGM. Rasanya juga enak, nggak prengus sama sekali. Recommended!' },
        { name: 'Siti Aminah', location: 'Tangerang', image: 'https://i.pravatar.cc/150?u=siti', comment: 'Anak saya yang tadinya susah minum susu, sekarang malah ketagihan PGM. Pencernaannya jadi lebih lancar. Terima kasih Amu Farm!' },
        { name: 'Bambang Wijoyo', location: 'Bekasi', image: 'https://i.pravatar.cc/150?u=bambang', comment: 'Sebagai pekerja kantoran, PGM ini booster stamina banget. Nggak gampang ngantuk dan lebih fokus kerja. Pengiriman juga cepat.' }
    ];
    
    const faqs = [
        { q: 'Apakah susu PGM aman untuk penderita asam lambung?', a: 'Sangat aman. Susu kambing etawa memiliki sifat basa (alkaline) yang dapat membantu menetralkan asam lambung dan nyaman bagi sistem pencernaan.' },
        { q: 'Berapa takaran penyajian yang ideal?', a: 'Untuk hasil optimal, seduh satu sachet PGM dengan 150ml air hangat. Minum 2 kali sehari, pagi sebelum sarapan dan malam sebelum tidur.' },
        { q: 'Apakah ada bau prengus (bau khas kambing)?', a: 'Tidak. PGM diolah dengan teknologi modern untuk menghilangkan bau prengus, sehingga menghasilkan rasa yang gurih dan nikmat untuk dikonsumsi.' },
        { q: 'Bolehkah dikonsumsi oleh anak-anak?', a: 'Tentu saja. Susu kambing etawa sangat baik untuk pertumbuhan dan perkembangan anak di atas usia 1 tahun karena nutrisinya yang kaya dan mudah dicerna.' }
    ];
    
    const dummyNames = ["Budi", "Citra", "Dewi", "Eko", "Fitri", "Gilang", "Hesti", "Indra", "Joko", "Kartika", "Lina", "Mira", "Nina", "Oscar", "Putri", "Rian", "Sari", "Tono", "Utami", "Vino", "Wati", "Yudi", "Zahra", "Agus", "Bella", "Chandra", "Dina", "Fajar", "Gita", "Hadi"];

    // --- DOM ELEMENTS ---
    const loadingScreen = document.getElementById('loading-screen');
    const heroSection = document.getElementById('hero');
    const productContainer = document.querySelector('#produk .row');
    const testimonialContainer = document.querySelector('#testimonialCarousel .carousel-inner');
    const faqContainer = document.getElementById('faqAccordion');
    const cartBadge = document.getElementById('cart-badge');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartEmptyMessage = document.getElementById('cart-empty-message');
    const cartSummary = document.getElementById('cart-summary');
    const cartSubtotalEl = document.getElementById('cart-subtotal');
    const cartShippingEl = document.getElementById('cart-shipping');
    const cartTotalEl = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');
    const checkoutForm = document.getElementById('checkout-form');
    const bantuanBtn = document.getElementById('bantuan-btn');
    
    let cart = [];

    // --- INITIALIZATION ---
    window.onload = () => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => loadingScreen.style.display = 'none', 500);
        AOS.init({ duration: 1000, once: true });
        
        // Jalankan semua fungsi
        renderProducts();
        renderTestimonials();
        renderFaqs();
        updateCart();
        startDummyNotifications();
        startCountdownTimer();
    };
    
    // --- EVENT LISTENERS ---
    window.addEventListener('scroll', handleParallax);
    bantuanBtn.href = `https://wa.me/${NOMOR_WA_ADMIN}?text=Halo%2C%20saya%20butuh%20bantuan%20mengenai%20produk%20PGM.`;

    // --- FITUR BARU: PARALLAX & COUNTDOWN ---
    function handleParallax() {
        const yPos = window.pageYOffset;
        heroSection.style.backgroundPosition = `center ${yPos * 0.5}px`;
    }

    function startCountdownTimer() {
        const daysEl = document.getElementById('days');
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');

        const timerInterval = setInterval(() => {
            const now = new Date().getTime();
            const distance = PROMO_END_DATE - now;

            if (distance < 0) {
                clearInterval(timerInterval);
                document.getElementById('countdown-timer').innerHTML = "<h4>Promo Telah Berakhir!</h4>";
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            daysEl.textContent = String(days).padStart(2, '0');
            hoursEl.textContent = String(hours).padStart(2, '0');
            minutesEl.textContent = String(minutes).padStart(2, '0');
            secondsEl.textContent = String(seconds).padStart(2, '0');

        }, 1000);
    }

    // --- FUNGSI RENDER (sisanya sama) ---
    function renderProducts() {
        productContainer.innerHTML = products.map(p => `
            <div class="col-lg-3 col-md-6 d-flex align-items-stretch mb-4" data-aos="zoom-in" data-aos-delay="${p.id * 100}">
                <div class="card product-card w-100">
                    ${p.badge ? `<span class="badge ${p.freeShipping ? 'bg-danger' : 'bg-success'}">${p.badge}</span>` : ''}
                    <img src="${p.image}" class="card-img-top" alt="${p.name}">
                    <div class="card-body">
                        <h5 class="card-title">${p.name}</h5>
                        <p class="card-text">${p.desc}</p>
                        <div class="mt-auto">
                           <div class="d-flex justify-content-between align-items-center mb-3">
                                <p class="price mb-0">${formatRupiah(p.price)}</p>
                                ${p.originalPrice ? `<p class="original-price mb-0">${formatRupiah(p.originalPrice)}</p>` : ''}
                           </div>
                            <button class="btn btn-primary w-100 add-to-cart-btn" data-id="${p.id}">
                                <i class="fas fa-cart-plus"></i> Tambah ke Keranjang
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    function renderTestimonials() { testimonialContainer.innerHTML = testimonials.map((t, index) => `<div class="carousel-item ${index === 0 ? 'active' : ''}"><div class="testimonial-card"><img src="${t.image}" class="testimonial-img" alt="${t.name}"><h3>${t.name}</h3><h4>${t.location}</h4><p class="testimonial-text"><i class="fas fa-quote-left quote-icon-left"></i>${t.comment}<i class="fas fa-quote-right quote-icon-right"></i></p></div></div>`).join(''); }
    function renderFaqs() { faqContainer.innerHTML = faqs.map((f, index) => `<div class="accordion-item"><h2 class="accordion-header" id="heading${index}"><button class="accordion-button ${index > 0 ? 'collapsed' : ''}" type="button" data-bs-toggle="collapse" data-bs-target="#collapse${index}">${f.q}</button></h2><div id="collapse${index}" class="accordion-collapse collapse ${index === 0 ? 'show' : ''}" data-bs-parent="#faqAccordion"><div class="accordion-body">${f.a}</div></div></div>`).join(''); }
    
    // --- LOGIKA KERANJANG (CART LOGIC) (tetap sama) ---
    function addToCart(productId) { const product = products.find(p => p.id === productId); const cartItem = cart.find(item => item.id === productId); if (cartItem) { cartItem.quantity++; } else { cart.push({ ...product, quantity: 1 }); } updateCart(); }
    function updateCart() { if (cart.length === 0) { cartEmptyMessage.classList.remove('d-none'); cartSummary.classList.add('d-none'); checkoutBtn.disabled = true; } else { cartEmptyMessage.classList.add('d-none'); cartSummary.classList.remove('d-none'); checkoutBtn.disabled = false; } cartItemsContainer.innerHTML = cart.map(item => `<div class="d-flex justify-content-between align-items-center mb-3"><div><h6 class="mb-0">${item.name}</h6><small>${formatRupiah(item.price)} x ${item.quantity}</small></div><div class="d-flex align-items-center"><strong>${formatRupiah(item.price * item.quantity)}</strong><button class="btn btn-sm btn-outline-danger ms-3 remove-from-cart-btn" data-id="${item.id}"><i class="fas fa-trash-alt"></i></button></div></div>`).join(''); cartBadge.textContent = cart.reduce((sum, item) => sum + item.quantity, 0); calculateTotal(); }
    function removeFromCart(productId) { cart = cart.filter(item => item.id !== productId); updateCart(); }
    function calculateTotal() { const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0); const totalBoxes = cart.reduce((sum, item) => sum + (item.boxes * item.quantity), 0); const hasFreeShipping = cart.some(item => item.freeShipping && item.quantity > 0); const shipping = hasFreeShipping ? 0 : Math.ceil(totalBoxes) * ONGKIR_PER_BOX; const total = subtotal + shipping; cartSubtotalEl.textContent = formatRupiah(subtotal); cartShippingEl.textContent = shipping === 0 ? 'GRATIS' : formatRupiah(shipping); cartTotalEl.textContent = formatRupiah(total); }
    
    // --- LOGIKA CHECKOUT (tetap sama) ---
    function generateWhatsAppMessage() { const nama = document.getElementById('nama').value; const hp = document.getElementById('hp').value; const alamat = document.getElementById('alamat').value; let message = `Halo Amu Farm, saya ingin memesan PGM.\n\n`; message += `Berikut adalah detail pesanan saya:\n`; message += `---------------------------------------\n`; message += `*Nama:* ${nama}\n`; message += `*No. HP:* ${hp}\n`; message += `*Alamat:* ${alamat}\n`; message += `---------------------------------------\n\n`; message += `*Detail Pesanan:*\n`; cart.forEach(item => { message += `▪️ ${item.name} (x${item.quantity}) - ${formatRupiah(item.price * item.quantity)}\n`; }); const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0); const totalBoxes = cart.reduce((sum, item) => sum + (item.boxes * item.quantity), 0); const hasFreeShipping = cart.some(item => item.freeShipping && item.quantity > 0); const shipping = hasFreeShipping ? 0 : Math.ceil(totalBoxes) * ONGKIR_PER_BOX; const total = subtotal + shipping; message += `\n---------------------------------------\n`; message += `*Subtotal:* ${formatRupiah(subtotal)}\n`; message += `*Ongkos Kirim:* ${shipping === 0 ? 'GRATIS' : formatRupiah(shipping)}\n`; message += `*TOTAL PESANAN:* *${formatRupiah(total)}*\n`; message += `---------------------------------------\n\n`; message += `Mohon segera diproses. Terima kasih!`; return encodeURIComponent(message); }
    
    // --- NOTIFIKASI DUMMY (tetap sama) ---
    function startDummyNotifications() { const notificationEl = document.getElementById('dummy-notification'); function showNotification() { const randomName = dummyNames[Math.floor(Math.random() * dummyNames.length)]; const randomProduct = products[Math.floor(Math.random() * products.length)]; notificationEl.innerHTML = `🔥 ${randomName} baru saja memesan <strong>${randomProduct.name}</strong>`; notificationEl.classList.add('show'); setTimeout(() => { notificationEl.classList.remove('show'); }, 5000); const nextTime = Math.random() * (20000 - 8000) + 8000; setTimeout(showNotification, nextTime); } setTimeout(showNotification, 7000); }
    
    // --- EVENT LISTENERS (tetap sama) ---
    productContainer.addEventListener('click', function(e) { if (e.target.classList.contains('add-to-cart-btn')) { const productId = parseInt(e.target.dataset.id); addToCart(productId); const addedAlert = document.createElement('div'); addedAlert.className = 'alert alert-success position-fixed bottom-0 end-0 m-3'; addedAlert.style.zIndex = '1056'; addedAlert.textContent = 'Produk ditambahkan ke keranjang!'; document.body.appendChild(addedAlert); setTimeout(() => addedAlert.remove(), 2000); } });
    cartItemsContainer.addEventListener('click', function(e) { if (e.target.closest('.remove-from-cart-btn')) { const productId = parseInt(e.target.closest('.remove-from-cart-btn').dataset.id); removeFromCart(productId); } });
    checkoutBtn.addEventListener('click', function() { if (!checkoutForm.checkValidity()) { checkoutForm.classList.add('was-validated'); } else { const message = generateWhatsAppMessage(); window.open(`https://wa.me/${NOMOR_WA_ADMIN}?text=${message}`, '_blank'); } });
    
    // --- HELPER FUNCTIONS (tetap sama) ---
    function formatRupiah(number) { return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(number); }
});