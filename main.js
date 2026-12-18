// ============================================
// Sukma Art Shop - Main Application Script
// ============================================

// Fallback data jika halaman dibuka langsung via file:// (tanpa HTTP server)
const DEFAULT_DATA = {
    store: {
        name: 'Sukma Art Shop',
        tagline: '100% Kerajinan Tangan',
        address: 'Jl. Raya Basangkasa No. 101X, Seminyak, Kec. Kuta, Kab. Badung, Bali 80361',
        phone: '+62 878-4297-1732',
        whatsapp: '6287842971732',
        email: 'sukmaartshop@gmail.com',
        hours: [
            'Senin - Jumat: 09.00 - 17.00 WITA',
            'Sabtu: 09.00 - 16.00 WITA',
            'Minggu: 09.00 - 15.00 WITA'
        ],
        promoCode: 'SUKMASHOP',
        freeShippingMin: 300000
    },
    shippingMethods: [
        { name: 'JNE', cost: 18000 },
        { name: 'J&T Express', cost: 16000 },
        { name: 'Ambil di Galeri', cost: 0 }
    ],
    paymentMethods: ['QRIS', 'Virtual Account', 'Transfer BRI', 'Transfer BCA', 'COD'],
    infoModals: {
        eco: {
            title: 'Material Ramah Lingkungan',
            body: 'Kami menggunakan rotan alami terbarukan, aluminium daur ulang, serta kayu jati legal bersertifikat agar produk tetap berkelanjutan.'
        },
        quality: {
            title: 'Kualitas Ekspor',
            body: 'Setiap produk melewati proses kurasi dan finishing rapi sehingga awet digunakan untuk hunian, kafe, maupun villa.'
        },
        fairtrade: {
            title: 'Fair Trade Bali',
            body: 'Sukma Art Shop bekerja sama langsung dengan 40+ pengrajin lokal di Bali dengan skema harga yang adil dan transparan.'
        },
        shipping: {
            title: 'Pengiriman Aman',
            body: 'Seluruh pesanan dikemas dengan perlindungan ekstra dan gratis ongkir untuk wilayah Denpasar & Badung min. belanja Rp 300.000 dengan kode SUKMASHOP.'
        }
    },
    products: [
        // Kerajinan Rotan
        { id: 1, name: 'Bathroom Laundry Basket', category: 'Kerajinan Rotan', price: 500000, img: 'c:/Users/Hype AMD/Pictures/Saved Pictures/Bathroom Laundry Basket.jpg', desc: 'Keranjang laundry rotan alami anyaman tangan yang kokoh dan rapi dipadukan dengan tutup berpegangan. Cocok untuk pakaian kotor, handuk bersih, hingga selimut—pas banget untuk rumah, kos, maupun villa.' },
        { id: 2, name: 'Round Rattan Crossbody Bag', category: 'Kerajinan Rotan', price: 450000, img: 'c:/Users/Hype AMD/Pictures/Saved Pictures/f36b20b9c6bb0caa124c35f6ba87352f.jpg', desc: 'Tas rotan bulat dengan motif anyaman kerawang melingkar dan kancing pita rotan yang manis.' },
        { id: 3, name: 'Round Rattan Bag – Classic Woven', category: 'Kerajinan Rotan', price: 350000, img: 'c:/Users/Hype AMD/Pictures/Saved Pictures/tasrotan.jpg', desc: 'Tas rotan bulat beranyaman penuh yang rapat dan rapi dengan pengait kancing kulit cokelat. Desainnya simpel dan klasik.' },
        { id: 4, name: 'Rattan Coaster', category: 'Kerajinan Rotan', price: 95000, img: 'c:/Users/Hype AMD/Pictures/Saved Pictures/coastr.jpg', desc: 'Set tatakan gelas rotan anyaman tangan lengkap dengan wadah penyimpanan yang rapi. Tahan panas dan estetik untuk melindungi meja makan, kafe, maupun villa Anda.' },
        { id: 5, name: 'Woven Lidded Basket', category: 'Kerajinan Rotan', price: 350000, img: 'c:/Users/Hype AMD/Pictures/Saved Pictures/KENDI.jpg', desc: 'Wadah penyimpanan anyaman tangan bertutup dengan motif hitam putih yang modern dan estetik. Cocok untuk menyimpan perhiasan, aksesoris, atau pernak-pernik kecil agar meja tetap rapi.' },
        { id: 6, name: 'Round Rattan Serving Tray Set', category: 'Kerajinan Rotan', price: 550000, img: 'c:/Users/Hype AMD/Pictures/Saved Pictures/tray.jpg', desc: 'Set nampan rotan bulat anyaman tangan dengan pegangan samping yang kokoh. Praktis dan estetik untuk menyajikan makanan, minuman, atau dekorasi meja.' },

        // Aluminium
        { id: 7, name: 'Set Bokoran Aluminium Ukir Bali', category: 'Aluminium', price: 300000, img: 'c:/Users/Hype AMD/Pictures/Saved Pictures/box.jpg', desc: 'Set bokoran aluminium bermotif ukir khas Bali, ringan, anti karat, dan elegan.' },
        { id: 8, name: 'Classic Aluminum Ashtray', category: 'Aluminium', price: 150000, img: 'c:/Users/Hype AMD/Pictures/Saved Pictures/asbak.jpg', desc: 'Asbak aluminium dengan tutup motif jaring timbul untuk meja teras atau ruang tamu.' },
        { id: 9, name: 'Tissue Box', category: 'Aluminium', price: 300000, img: 'c:/Users/Hype AMD/Pictures/Saved Pictures/tisau.jpg', desc: 'Kotak tisu warna perak dengan ukiran motif timbul dan kaki penyangga yang mewah. Cocok untuk mempercantik meja ruang tamu, meja makan, maupun villa.' },
        { id: 10, name: 'Carved Aluminum Mirror', category: 'Aluminium', price: 400000, img: 'c:/Users/Hype AMD/Pictures/Saved Pictures/cermin.jpg', desc: 'Cermin dinding dengan bingkai aluminium berukir motif klasik yang mewah dan elegan.' },
        { id: 11, name: 'Silver Tin Scented Candle', category: 'Aluminium', price: 115000, img: 'c:/Users/Hype AMD/Pictures/Saved Pictures/LILIN.jpg', desc: 'Lilin aromaterapi dalam wadah kotak logam berukir motif timbul warna perak yang elegan. Dilengkapi tutup sehingga praktis dibawa dan cocok dijadikan dekorasi maupun suvenir.' },

        // Kerajinan Kayu Jati
        { id: 12, name: 'Wooden Tray Set', category: 'Kerajinan Kayu Jati', price: 400000, img: 'c:/Users/Hype AMD/Pictures/Saved Pictures/traykayu.jpg', desc: 'Nampan saji kayu jati food-grade dengan serat alami yang eksotis.' },
        { id: 13, name: 'Wood Spatula', category: 'Kerajinan Kayu Jati', price: 50000, img: 'c:/Users/Hype AMD/Pictures/Saved Pictures/spatula.jpg', desc: 'Spatula kayu dengan serat yang cantik dan permukaan halus. Aman untuk wajan antilengket, tahan panas, dan bikin tampilan dapur jadi lebih estetik.' },
        { id: 14, name: 'Round Wooden Plate', category: 'Kerajinan Kayu Jati', price: 140000, img: 'c:/Users/Hype AMD/Pictures/Saved Pictures/piring.jpg', desc: 'Piring saji dari kayu jati tua pilihan, kuat dan tahan lama.' },
        { id: 15, name: 'Wooden Spoon & Fork Set', category: 'Kerajinan Kayu Jati', price: 40000, img: 'c:/Users/Hype AMD/Pictures/Saved Pictures/setsendok.jpg', desc: 'Set sendok dan garpu kayu alami dengan finishing cokelat tua yang halus dan estetik.' },
        { id: 16, name: 'Wooden Coaster', category: 'Kerajinan Kayu Jati', price: 55000, img: 'c:/Users/Hype AMD/Pictures/Saved Pictures/COASTERKAYU.jpg', desc: 'Tatakan gelas bulat kayu jati untuk melindungi permukaan meja dari panas dan noda, cocok untuk rumah, kafe, maupun villa.' },
        { id: 17, name: 'Wooden Bowl', category: 'Kerajinan Kayu Jati', price: 150000, img: 'c:/Users/Hype AMD/Pictures/Saved Pictures/MANGKUK.jpg', desc: 'Mangkuk kayu jati serbaguna untuk salad, buah, maupun dekorasi meja makan.' }
    ],
    orders: [
        {
            id: 'SKS-1001',
            name: 'Made Wirawan',
            phone: '081234567891',
            address: 'Jl. Dewi Sri No. 12, Kuta, Badung',
            shippingMethod: 'JNE',
            payment: 'QRIS',
            paymentMethod: 'QRIS',
            note: '',
            total: 380000,
            status: 'Dikirim',
            items: [
                { name: 'Keranjang Laundry Rotan Tutup', qty: 1, price: 245000 },
                { name: 'Tray Saji Rotan Bulat', qty: 1, price: 135000 }
            ]
        }
    ]
};

// ===== STATE =====
let storeConfig = { ...DEFAULT_DATA.store };
let shippingMethods = [...DEFAULT_DATA.shippingMethods];
let paymentMethods = [...DEFAULT_DATA.paymentMethods];
let infoModalsData = { ...DEFAULT_DATA.infoModals };
let products = DEFAULT_DATA.products.map(p => ({ ...p }));
let orders = DEFAULT_DATA.orders.map(o => ({ ...o, items: o.items.map(i => ({ ...i })) }));

let currentCategory = 'all';
let currentOwnerTab = 'beranda';
let storeOnline = true;
let cart = [];
let promoApplied = false;

const formatRp = (num) => 'Rp ' + num.toLocaleString('id-ID');

const refreshIcons = () => {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
    }
};

// ===== DATA LOADER =====
async function loadData() {
    if (!window.location.protocol.startsWith('http')) {
        return;
    }
    try {
        const res = await fetch('./data.json', { cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();

        if (data.store && typeof data.store === 'object') {
            storeConfig = { ...storeConfig, ...data.store };
        }
        if (Array.isArray(data.shippingMethods) && data.shippingMethods.length > 0) {
            shippingMethods = data.shippingMethods;
        }
        if (Array.isArray(data.paymentMethods) && data.paymentMethods.length > 0) {
            paymentMethods = data.paymentMethods;
        }
        if (data.infoModals && typeof data.infoModals === 'object') {
            infoModalsData = { ...infoModalsData, ...data.infoModals };
        }
        if (Array.isArray(data.products) && data.products.length > 0) {
            products = data.products;
        }
        if (Array.isArray(data.orders)) {
            orders = data.orders;
        }
    } catch (err) {
        console.warn('Menggunakan data default (data.json tidak dapat dimuat):', err);
    }
}

// ===== NAVIGATION & ROLE =====
function showPage(pageName) {
    document.querySelectorAll('.page-view').forEach(sec => sec.classList.add('hidden'));
    const target = document.getElementById(`page-${pageName}`);
    if (target) {
        target.classList.remove('hidden');
    }

    document.querySelectorAll('#customer-nav .nav-link').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.page === pageName);
    });

    if (pageName === 'keranjang') renderCart();
    if (pageName === 'checkout') renderCheckoutSummary();
    if (pageName === 'katalog') renderProducts();

    window.scrollTo({ top: 0, behavior: 'smooth' });
    refreshIcons();
}

function getSelectedShipping() {
    const el = document.querySelector('input[name="shipping"]:checked');
    return el ? el.value : 'JNE';
}

function getCartTotals() {
    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const shippingMethod = getSelectedShipping();
    const minFree = Number(storeConfig.freeShippingMin) || 300000;
    let ongkir = 0;

    if (subtotal > 0 && shippingMethod !== 'Ambil di Galeri') {
        if (subtotal >= minFree || promoApplied) {
            ongkir = 0;
        } else {
            const matched = shippingMethods.find(m => m.name === shippingMethod);
            ongkir = matched ? Number(matched.cost) : (shippingMethod === 'J&T Express' ? 16000 : 18000);
        }
    }
    return { subtotal, ongkir, total: subtotal + ongkir, shippingMethod };
}

function switchRole(role) {
    const custView = document.getElementById('customer-view');
    const ownerView = document.getElementById('owner-view');
    const custNav = document.getElementById('customer-nav');
    const mobileNav = document.getElementById('mobile-menu');
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const cartBtn = document.getElementById('header-cart-btn');
    const btnCust = document.getElementById('btn-role-customer');
    const btnOwner = document.getElementById('btn-role-owner');

    if (role === 'owner') {
        custView.classList.add('hidden');
        custNav.classList.add('hidden');
        if (mobileNav) mobileNav.classList.add('hidden');
        if (mobileBtn) mobileBtn.classList.add('hidden');
        cartBtn.classList.add('hidden');
        ownerView.classList.remove('hidden');
        btnOwner.className = 'relative px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-bold transition bg-wood-900 text-white shadow-sm flex items-center gap-1.5';
        btnCust.className = 'px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-bold transition text-wood-800 hover:text-wood-900 flex items-center gap-1.5';
        showOwnerTab(currentOwnerTab);
        renderOwnerDashboard();
    } else {
        ownerView.classList.add('hidden');
        custView.classList.remove('hidden');
        custNav.classList.remove('hidden');
        if (mobileBtn) mobileBtn.classList.remove('hidden');
        cartBtn.classList.remove('hidden');
        btnCust.className = 'px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-bold transition bg-wood-900 text-white shadow-sm flex items-center gap-1.5';
        btnOwner.className = 'relative px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-bold transition text-wood-800 hover:text-wood-900 flex items-center gap-1.5';
    }
    refreshIcons();
}

function showOwnerTab(tabName) {
    currentOwnerTab = tabName;
    document.querySelectorAll('.owner-tab-panel').forEach(panel => panel.classList.add('hidden'));
    const activePanel = document.getElementById(`owner-tab-${tabName}`);
    if (activePanel) activePanel.classList.remove('hidden');

    document.querySelectorAll('#owner-tabs .owner-tab-btn').forEach(btn => {
        const isActive = btn.dataset.ownerTab === tabName;
        btn.className = isActive
            ? 'owner-tab-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition bg-wood-900 text-white shadow-sm'
            : 'owner-tab-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition text-wood-800 hover:bg-cream-100';
    });
    refreshIcons();
}

function toggleStoreStatus() {
    storeOnline = !storeOnline;
    syncStoreStatusUI();
    showToast(storeOnline ? 'Status toko diubah menjadi Online.' : 'Status toko diubah menjadi Offline.');
}

function syncStoreStatusUI() {
    const dot = document.getElementById('owner-store-dot');
    const label = document.getElementById('owner-store-label');
    const stat = document.getElementById('owner-stat-store');
    if (dot) dot.className = `w-2.5 h-2.5 rounded-full ${storeOnline ? 'bg-emerald-400' : 'bg-red-400'}`;
    if (label) label.textContent = storeOnline ? 'Status Toko: Online & Menerima Pesanan' : 'Status Toko: Offline (Sementara Tutup)';
    if (stat) stat.textContent = storeOnline ? 'Aktif' : 'Offline';
    refreshIcons();
}

function toggleMobileMenu() {
    document.getElementById('mobile-menu').classList.toggle('hidden');
}

// ===== CATALOG =====
function jumpToCategory(cat) {
    showPage('katalog');
    filterCategory(cat);
}

function filterCategory(cat) {
    currentCategory = cat;
    document.querySelectorAll('.cat-btn').forEach(btn => {
        if (btn.dataset.cat === cat) {
            btn.className = 'cat-btn active px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition bg-wood-900 text-white';
        } else {
            btn.className = 'cat-btn px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition bg-cream-100 text-wood-800 hover:bg-cream-200';
        }
    });
    renderProducts();
}

function resetFilters() {
    document.getElementById('search-input').value = '';
    filterCategory('all');
}

function renderProducts() {
    const grid = document.getElementById('product-grid');
    const empty = document.getElementById('empty-state');
    const heroStat = document.getElementById('hero-stat-products');
    const query = (document.getElementById('search-input').value || '').toLowerCase();

    if (heroStat) heroStat.textContent = products.length;

    const filtered = products.filter(p => {
        const matchCat = currentCategory === 'all' || p.category === currentCategory;
        const matchQ = p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query);
        return matchCat && matchQ;
    });

    if (filtered.length === 0) {
        grid.innerHTML = '';
        empty.classList.remove('hidden');
        return;
    }
    empty.classList.add('hidden');

    grid.innerHTML = filtered.map(p => `
        <div class="bg-white rounded-3xl overflow-hidden border border-cream-200 shadow-sm hover:shadow-xl transition flex flex-col group">
            <button onclick="openProductModal(${p.id})" class="relative aspect-square overflow-hidden bg-cream-100 text-left">
                <img src="${p.img}" alt="${p.name}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    onerror="this.src='https://placehold.co/600x600/e5d5c0/4a3525?text=${encodeURIComponent(p.category)}'">
                <span class="absolute top-3 left-3 bg-white/90 backdrop-blur px-2.5 py-1 rounded-full text-[10px] font-bold text-wood-800">${p.category}</span>
            </button>
            <div class="p-4 flex-1 flex flex-col">
                <h3 class="font-serif font-bold text-base text-wood-900 line-clamp-2">${p.name}</h3>
                <p class="text-terracotta-600 font-bold text-sm mt-1">${formatRp(p.price)}</p>
                <div class="mt-auto pt-3 flex items-center gap-1.5">
                    <button onclick="openProductModal(${p.id})" class="px-2.5 py-2 rounded-full border border-cream-200 text-xs font-semibold hover:bg-cream-100 transition">Detail</button>
                    <button onclick="addToCart(${p.id})" class="flex-1 py-2 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-white text-xs font-semibold transition">+ Keranjang</button>
                    <button onclick="buyNow(${p.id})" class="px-2.5 py-2 rounded-full bg-wood-900 hover:bg-wood-800 text-white text-xs font-semibold transition">Checkout</button>
                </div>
            </div>
        </div>
    `).join('');
    refreshIcons();
}

// ===== CART =====
function addToCart(id, silent = false) {
    const prod = products.find(p => p.id === id);
    if (!prod) return;
    const existing = cart.find(i => i.id === id);
    if (existing) existing.qty++;
    else cart.push({ ...prod, qty: 1 });
    updateBadges();
    if (!silent) showToast(`"${prod.name}" ditambahkan ke keranjang.`);
}

function buyNow(id) {
    const prod = products.find(p => p.id === id);
    if (!prod) return;
    addToCart(id, true);
    showPage('checkout');
    showToast(`"${prod.name}" siap di-checkout.`);
}

function updateQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
    updateBadges();
    renderCart();
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    updateBadges();
    renderCart();
}

function updateBadges() {
    const totalQty = cart.reduce((s, i) => s + i.qty, 0);
    document.getElementById('cart-badge').textContent = totalQty;
    const pendingCount = orders.filter(o => o.status === 'Menunggu').length;
    const ownerBadge = document.getElementById('owner-nav-badge');
    ownerBadge.textContent = pendingCount;
    ownerBadge.classList.toggle('hidden', pendingCount === 0);
}

function applyPromo() {
    const validPromo = (storeConfig.promoCode || 'SUKMASHOP').toUpperCase();
    const code = (document.getElementById('promo-input')?.value || '').trim().toUpperCase();
    if (code === validPromo) {
        promoApplied = true;
        showToast(`Kode promo ${validPromo} berhasil diterapkan!`);
    } else {
        promoApplied = false;
        showToast('Kode promo tidak valid.');
    }
    renderCart();
}

function renderCart() {
    const container = document.getElementById('cart-content');
    const validPromo = (storeConfig.promoCode || 'SUKMASHOP').toUpperCase();

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="lg:col-span-12 bg-white rounded-3xl p-12 text-center border border-cream-200">
                <i data-lucide="shopping-bag" class="w-12 h-12 text-terracotta-500/60 mx-auto mb-3"></i>
                <h3 class="font-serif text-xl font-bold text-wood-900">Keranjang Anda masih kosong</h3>
                <p class="text-sm text-wood-800/70 mt-1">Yuk jelajahi ${products.length} koleksi kerajinan tangan ${storeConfig.name}.</p>
                <button onclick="showPage('katalog')" class="mt-5 px-6 py-2.5 rounded-full bg-terracotta-500 text-white text-sm font-semibold hover:bg-terracotta-600 transition">Belanja Sekarang</button>
            </div>`;
        refreshIcons();
        return;
    }

    const { subtotal, ongkir, total } = getCartTotals();
    container.innerHTML = `
        <div class="lg:col-span-8 space-y-3">
            ${cart.map(i => `
                <div class="bg-white rounded-2xl p-4 border border-cream-200 flex items-center gap-4">
                    <img src="${i.img}" alt="${i.name}" class="w-20 h-20 rounded-xl object-cover shrink-0"
                        onerror="this.src='https://placehold.co/200x200/e5d5c0/4a3525?text=${encodeURIComponent(i.category)}'">
                    <div class="flex-1 min-w-0">
                        <h4 class="font-serif font-bold text-sm sm:text-base text-wood-900 truncate">${i.name}</h4>
                        <p class="text-xs text-terracotta-600 font-bold">${formatRp(i.price)}</p>
                    </div>
                    <div class="flex items-center gap-2">
                        <button onclick="updateQty(${i.id}, -1)" class="w-7 h-7 rounded-full bg-cream-100 hover:bg-cream-200 font-bold text-sm">-</button>
                        <span class="text-sm font-bold w-5 text-center">${i.qty}</span>
                        <button onclick="updateQty(${i.id}, 1)" class="w-7 h-7 rounded-full bg-cream-100 hover:bg-cream-200 font-bold text-sm">+</button>
                    </div>
                    <button onclick="removeFromCart(${i.id})" class="p-2 text-red-500 hover:bg-red-50 rounded-full"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
                </div>
            `).join('')}
        </div>
        <div class="lg:col-span-4 bg-white rounded-3xl p-6 border border-cream-200 space-y-4 h-fit">
            <h3 class="font-serif text-lg font-bold text-wood-900">Ringkasan Belanja</h3>
            <div class="flex gap-2">
                <input id="promo-input" type="text" placeholder="Kode: ${validPromo}" value="${promoApplied ? validPromo : ''}" class="flex-1 px-3 py-2 rounded-xl bg-cream-50 border border-cream-200 text-xs">
                <button onclick="applyPromo()" class="px-3.5 py-2 rounded-xl bg-wood-900 text-white text-xs font-semibold">Pakai</button>
            </div>
            <div class="space-y-2 text-sm border-t border-cream-200 pt-3">
                <div class="flex justify-between"><span>Subtotal</span><span>${formatRp(subtotal)}</span></div>
                <div class="flex justify-between"><span>Ongkir</span><span>${ongkir === 0 ? '<strong class="text-sage-700">GRATIS</strong>' : formatRp(ongkir)}</span></div>
                <div class="flex justify-between font-bold text-base pt-2 border-t border-cream-200"><span>Total</span><span class="text-terracotta-600">${formatRp(total)}</span></div>
            </div>
            <button onclick="showPage('checkout')" class="w-full py-3 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-white font-bold text-sm transition">Lanjut ke Checkout →</button>
        </div>`;
    refreshIcons();
}

// ===== CHECKOUT =====
function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text)
            .then(() => showToast(`${label} berhasil disalin!`))
            .catch(() => fallbackCopyText(text, label));
        return;
    }
    fallbackCopyText(text, label);
}

function fallbackCopyText(text, label) {
    const temp = document.createElement('textarea');
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    try {
        document.execCommand('copy');
        showToast(`${label} berhasil disalin!`);
    } catch (err) {
        showToast(`Gagal menyalin ${label}.`);
    }
    document.body.removeChild(temp);
}

function renderPaymentDetail() {
    const panel = document.getElementById('payment-detail-panel');
    if (!panel) return;
    const selected = document.querySelector('input[name="payment"]:checked')?.value || 'QRIS';
    const { total } = getCartTotals();

    if (selected === 'QRIS') {
        panel.innerHTML = `
            <div class="flex flex-col sm:flex-row items-center gap-5">
                <div class="bg-white p-3 rounded-2xl border border-cream-200 shadow-sm shrink-0 text-center">
                    <svg class="w-36 h-36 mx-auto" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="QR Code QRIS Sukma Art Shop">
                        <rect width="120" height="120" fill="#ffffff"/>
                        <rect x="8" y="8" width="28" height="28" fill="#332318"/><rect x="13" y="13" width="18" height="18" fill="#ffffff"/><rect x="17" y="17" width="10" height="10" fill="#332318"/>
                        <rect x="84" y="8" width="28" height="28" fill="#332318"/><rect x="89" y="13" width="18" height="18" fill="#ffffff"/><rect x="93" y="17" width="10" height="10" fill="#332318"/>
                        <rect x="8" y="84" width="28" height="28" fill="#332318"/><rect x="13" y="89" width="18" height="18" fill="#ffffff"/><rect x="17" y="93" width="10" height="10" fill="#332318"/>
                        <rect x="44" y="10" width="6" height="6" fill="#332318"/><rect x="54" y="10" width="6" height="6" fill="#332318"/><rect x="68" y="10" width="6" height="6" fill="#332318"/>
                        <rect x="44" y="22" width="12" height="6" fill="#332318"/><rect x="62" y="22" width="6" height="12" fill="#332318"/><rect x="72" y="28" width="6" height="6" fill="#332318"/>
                        <rect x="10" y="44" width="6" height="12" fill="#332318"/><rect x="22" y="44" width="12" height="6" fill="#332318"/><rect x="44" y="44" width="10" height="10" fill="#c06c4c"/>
                        <rect x="58" y="44" width="12" height="6" fill="#332318"/><rect x="76" y="44" width="12" height="6" fill="#332318"/><rect x="96" y="44" width="14" height="6" fill="#332318"/>
                        <rect x="10" y="64" width="12" height="6" fill="#332318"/><rect x="28" y="60" width="6" height="12" fill="#332318"/><rect x="44" y="60" width="6" height="12" fill="#332318"/>
                        <rect x="56" y="56" width="14" height="14" fill="#332318"/><rect x="76" y="62" width="6" height="10" fill="#332318"/><rect x="90" y="58" width="20" height="6" fill="#332318"/>
                        <rect x="44" y="84" width="12" height="6" fill="#332318"/><rect x="62" y="84" width="6" height="12" fill="#332318"/><rect x="74" y="84" width="12" height="12" fill="#332318"/>
                        <rect x="94" y="84" width="16" height="6" fill="#332318"/><rect x="44" y="96" width="6" height="14" fill="#332318"/><rect x="56" y="102" width="16" height="8" fill="#332318"/>
                        <rect x="80" y="102" width="10" height="8" fill="#332318"/><rect x="96" y="96" width="14" height="14" fill="#332318"/>
                    </svg>
                    <p class="text-[10px] font-bold text-wood-900 mt-1">SUKMA ART SHOP</p>
                    <p class="text-[9px] text-wood-800/60">NMID: ID1026000012345</p>
                </div>
                <div class="space-y-2 text-center sm:text-left">
                    <p class="text-xs font-bold uppercase tracking-wider text-terracotta-600">Scan QRIS untuk Membayar</p>
                    <p class="text-xl font-serif font-bold text-wood-900">${formatRp(total)}</p>
                    <p class="text-xs text-wood-800/80 leading-relaxed">Buka aplikasi e-wallet atau mobile banking Anda (GoPay, OVO, DANA, ShopeePay, BCA/BRI Mobile), lalu scan kode QR di samping.</p>
                </div>
            </div>`;
    } else if (selected === 'Virtual Account') {
        const vaNum = '8801 0812 3456 7890';
        panel.innerHTML = `
            <div class="space-y-3">
                <p class="text-xs font-bold uppercase tracking-wider text-terracotta-600">Nomor Virtual Account</p>
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-cream-200">
                    <div>
                        <p class="font-mono text-lg font-bold text-wood-900 tracking-wider">${vaNum}</p>
                        <p class="text-xs text-wood-800/70">Sukma Art Shop VA • Total: <strong class="text-terracotta-600">${formatRp(total)}</strong></p>
                    </div>
                    <button type="button" onclick="copyText('${vaNum.replace(/\s+/g, '')}', 'Nomor VA')"
                        class="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-wood-900 hover:bg-wood-800 text-white text-xs font-semibold transition shrink-0">
                        <i data-lucide="copy" class="w-3.5 h-3.5"></i>
                        Salin Nomor VA
                    </button>
                </div>
                <p class="text-xs text-wood-800/75">Pembayaran akan diverifikasi secara otomatis 24 jam setelah transfer berhasil.</p>
            </div>`;
    } else if (selected === 'Transfer BCA') {
        const rek = '7680 1234 5678';
        panel.innerHTML = `
            <div class="space-y-3">
                <p class="text-xs font-bold uppercase tracking-wider text-terracotta-600">Transfer Bank BCA</p>
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-cream-200">
                    <div>
                        <p class="font-mono text-lg font-bold text-wood-900 tracking-wider">${rek}</p>
                        <p class="text-xs text-wood-800/70">a.n. <strong>Sukma Art Shop</strong> • Total: <strong class="text-terracotta-600">${formatRp(total)}</strong></p>
                    </div>
                    <button type="button" onclick="copyText('${rek.replace(/\s+/g, '')}', 'Rekening BCA')"
                        class="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-wood-900 hover:bg-wood-800 text-white text-xs font-semibold transition shrink-0">
                        <i data-lucide="copy" class="w-3.5 h-3.5"></i>
                        Salin Rekening
                    </button>
                </div>
                <p class="text-xs text-wood-800/75">Mohon transfer sesuai total bayar dan simpan bukti transfer Anda.</p>
            </div>`;
    } else if (selected === 'Transfer BRI') {
        const rek = '0017 0100 1234 567';
        panel.innerHTML = `
            <div class="space-y-3">
                <p class="text-xs font-bold uppercase tracking-wider text-terracotta-600">Transfer Bank BRI</p>
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-cream-200">
                    <div>
                        <p class="font-mono text-lg font-bold text-wood-900 tracking-wider">${rek}</p>
                        <p class="text-xs text-wood-800/70">a.n. <strong>Sukma Art Shop</strong> • Total: <strong class="text-terracotta-600">${formatRp(total)}</strong></p>
                    </div>
                    <button type="button" onclick="copyText('${rek.replace(/\s+/g, '')}', 'Rekening BRI')"
                        class="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-wood-900 hover:bg-wood-800 text-white text-xs font-semibold transition shrink-0">
                        <i data-lucide="copy" class="w-3.5 h-3.5"></i>
                        Salin Rekening
                    </button>
                </div>
                <p class="text-xs text-wood-800/75">Mohon transfer sesuai total bayar dan simpan bukti transfer Anda.</p>
            </div>`;
    } else {
        panel.innerHTML = `
            <div class="flex items-start gap-3">
                <div class="w-9 h-9 rounded-xl bg-sage-100 text-sage-700 flex items-center justify-center shrink-0">
                    <i data-lucide="banknote" class="w-4 h-4"></i>
                </div>
                <div class="space-y-1">
                    <p class="text-sm font-bold text-wood-900">Bayar di Tempat (COD)</p>
                    <p class="text-xs text-wood-800/80 leading-relaxed">Siapkan uang tunai sejumlah <strong class="text-terracotta-600">${formatRp(total)}</strong> saat kurir tiba di alamat Anda (khusus wilayah Denpasar, Badung &amp; Gianyar).</p>
                </div>
            </div>`;
    }
    refreshIcons();
}

function renderCheckoutSummary() {
    const box = document.getElementById('checkout-summary');
    if (cart.length === 0) {
        box.innerHTML = `<p class="text-wood-800/70 text-xs">Keranjang masih kosong. Tambahkan produk dari Katalog terlebih dahulu.</p>`;
        renderPaymentDetail();
        return;
    }
    const { subtotal, ongkir, total, shippingMethod } = getCartTotals();
    box.innerHTML = `
        <div class="space-y-2 max-h-56 overflow-y-auto pr-1">
            ${cart.map(i => `<div class="flex justify-between text-xs"><span>${i.name} x${i.qty}</span><span class="font-semibold">${formatRp(i.price * i.qty)}</span></div>`).join('')}
        </div>
        <div class="border-t border-cream-200 pt-3 space-y-1.5 text-sm">
            <div class="flex justify-between"><span>Subtotal</span><span>${formatRp(subtotal)}</span></div>
            <div class="flex justify-between"><span>Pengiriman</span><span class="font-medium text-wood-900">${shippingMethod}</span></div>
            <div class="flex justify-between"><span>Ongkir</span><span>${ongkir === 0 ? '<strong class="text-sage-700">GRATIS</strong>' : formatRp(ongkir)}</span></div>
            <div class="flex justify-between font-bold text-base pt-2 border-t border-cream-200"><span>Total Bayar</span><span class="text-terracotta-600">${formatRp(total)}</span></div>
        </div>`;
    renderPaymentDetail();
}

function submitCheckout(e) {
    e.preventDefault();
    if (cart.length === 0) {
        showToast('Keranjang masih kosong!');
        return;
    }
    const { total, shippingMethod } = getCartTotals();
    const payment = document.querySelector('input[name="payment"]:checked').value;
    const note = (document.getElementById('cust-note')?.value || '').trim();
    const orderId = 'SKS-' + Math.floor(1002 + Math.random() * 8990);
    orders.unshift({
        id: orderId,
        name: document.getElementById('cust-name').value,
        phone: document.getElementById('cust-phone').value,
        address: document.getElementById('cust-address').value,
        shippingMethod,
        payment,
        paymentMethod: payment,
        note,
        total,
        status: 'Menunggu',
        items: cart.map(i => ({ name: i.name, qty: i.qty, price: i.price }))
    });
    cart = [];
    promoApplied = false;
    updateBadges();
    e.target.reset();
    showToast(`Pesanan ${orderId} berhasil dibuat! Terima kasih telah berbelanja.`);
    showPage('beranda');
}

// ===== TRACKING =====
function trackOrder() {
    const code = (document.getElementById('track-input').value || '').trim().toUpperCase();
    const res = document.getElementById('track-result');
    const order = orders.find(o => o.id === code);
    res.classList.remove('hidden');

    if (!order) {
        res.innerHTML = `<p class="text-sm text-red-600 font-medium">Pesanan dengan kode <strong>${code || '-'}</strong> tidak ditemukan. Coba kode <strong>SKS-1001</strong>.</p>`;
        return;
    }

    const steps = ['Menunggu', 'Diproses', 'Dikirim', 'Selesai'];
    const idx = steps.indexOf(order.status);
    res.innerHTML = `
        <div class="space-y-4">
            <div class="flex flex-wrap justify-between gap-2 text-sm">
                <div>
                    <p class="font-bold text-wood-900">${order.id} — ${order.name}</p>
                    <p class="text-xs text-wood-800/70">${order.address}</p>
                    <p class="text-xs text-wood-800/80 mt-1">Pengiriman: <strong>${order.shippingMethod || 'JNE'}</strong> • Pembayaran: <strong>${order.paymentMethod || order.payment}</strong></p>
                    ${order.note ? `<p class="text-xs text-wood-800/80 mt-1 italic">Catatan: "${order.note}"</p>` : ''}
                </div>
                <span class="px-3 py-1 rounded-full text-xs font-bold bg-sage-100 text-sage-700 h-fit">${order.status}</span>
            </div>
            <div class="grid grid-cols-4 gap-2 pt-2">
                ${steps.map((s, i) => `
                    <div class="text-center">
                        <div class="h-2 rounded-full ${i <= idx ? 'bg-terracotta-500' : 'bg-cream-200'}"></div>
                        <p class="text-[11px] mt-1.5 font-semibold ${i <= idx ? 'text-terracotta-600' : 'text-wood-800/50'}">${s}</p>
                    </div>
                `).join('')}
            </div>
        </div>`;
}

// ===== OWNER DASHBOARD =====
function getOrderSubtotal(order) {
    if (Array.isArray(order.items) && order.items.length > 0) {
        return order.items.reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.qty) || 0), 0);
    }
    const shipping = Number(order.shippingCost ?? order.ongkir) || 0;
    return Math.max(0, (Number(order.total) || 0) - shipping);
}

function renderOwnerDashboard() {
    const totalRev = orders.reduce((s, o) => s + getOrderSubtotal(o), 0);
    const pending = orders.filter(o => o.status === 'Menunggu').length;
    const categoriesCount = new Set(products.map(p => p.category)).size;

    const elOrders = document.getElementById('owner-stat-orders');
    const elRev = document.getElementById('owner-stat-revenue');
    const elPending = document.getElementById('owner-stat-pending');
    const elProds = document.getElementById('owner-stat-products');
    const elCats = document.getElementById('owner-stat-categories');
    const elHeroStat = document.getElementById('hero-stat-products');
    const elCatalogCount = document.getElementById('owner-catalog-count');

    if (elOrders) elOrders.textContent = orders.length;
    if (elRev) elRev.textContent = formatRp(totalRev);
    if (elPending) elPending.textContent = pending;
    if (elProds) elProds.textContent = products.length;
    if (elCats) elCats.textContent = `Dalam ${categoriesCount} kategori utama`;
    if (elHeroStat) elHeroStat.textContent = products.length;
    if (elCatalogCount) elCatalogCount.textContent = `${products.length} Produk`;
    syncStoreStatusUI();

    // Payment breakdown
    const breakdown = document.getElementById('owner-payment-breakdown');
    if (breakdown) {
        breakdown.innerHTML = paymentMethods.map(m => {
            const sum = orders.filter(o => (o.paymentMethod || o.payment) === m).reduce((s, o) => s + getOrderSubtotal(o), 0);
            return `
                <div class="rounded-2xl bg-cream-50 border border-cream-200 p-4">
                    <p class="text-xs text-wood-800/70">${m}</p>
                    <p class="font-serif text-lg font-bold text-wood-900 mt-1">${formatRp(sum)}</p>
                </div>`;
        }).join('');
    }

    // Orders table
    const body = document.getElementById('owner-orders-body');
    if (body) {
        body.innerHTML = orders.map(o => `
            <tr>
                <td class="px-6 py-4">
                    <p class="text-[11px] font-bold text-wood-800/60 mb-1">${o.id}</p>
                    <ul class="text-xs font-semibold text-wood-900 space-y-0.5">
                        ${(Array.isArray(o.items) && o.items.length > 0
                ? o.items.map(item => `<li>• ${item.name} <span class="text-wood-800/60 font-normal">x${item.qty}</span></li>`).join('')
                : '<li>• -</li>')}
                    </ul>
                </td>
                <td class="px-6 py-4">
                    <p class="font-semibold">${o.name}</p>
                    <p class="text-xs text-wood-800/60">${o.phone}</p>
                    ${o.note ? `<p class="text-[11px] text-wood-800/75 italic mt-0.5">"${o.note}"</p>` : ''}
                </td>
                <td class="px-6 py-4 text-xs">
                    <p class="font-semibold text-wood-900">${o.paymentMethod || o.payment}</p>
                    <p class="text-[11px] text-wood-800/65">${o.shippingMethod || 'JNE'}</p>
                </td>
                <td class="px-6 py-4 font-semibold text-terracotta-600">${formatRp(o.total)}</td>
                <td class="px-6 py-4"><span class="px-2.5 py-1 rounded-full text-xs font-bold bg-cream-100 text-wood-900">${o.status}</span></td>
                <td class="px-6 py-4">
                    <select onchange="updateOrderStatus('${o.id}', this.value)" class="px-2.5 py-1.5 rounded-lg border border-cream-200 bg-cream-50 text-xs font-medium">
                        ${['Menunggu', 'Diproses', 'Dikirim', 'Selesai'].map(st => `<option value="${st}" ${o.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                    </select>
                </td>
            </tr>
        `).join('');
    }

    // Catalog table
    const prodBody = document.getElementById('owner-products-body');
    if (prodBody) {
        prodBody.innerHTML = products.map(p => `
            <tr>
                <td class="px-6 py-3.5 font-semibold text-wood-900">${p.name}</td>
                <td class="px-6 py-3.5 text-xs text-wood-800/80">${p.category}</td>
                <td class="px-6 py-3.5 font-semibold text-terracotta-600">${formatRp(p.price)}</td>
                <td class="px-6 py-3.5 flex items-center gap-2">
                    <button type="button" onclick="editOwnerProduct(${p.id})" class="px-3 py-1.5 rounded-lg bg-cream-100 hover:bg-cream-200 text-xs font-semibold text-wood-900">Edit</button>
                    <button type="button" onclick="deleteOwnerProduct(${p.id})" class="px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-xs font-semibold text-red-600">Hapus</button>
                </td>
            </tr>
        `).join('');
    }
}

function saveOwnerProduct(e) {
    e.preventDefault();
    const idVal = document.getElementById('owner-prod-id').value;
    const name = document.getElementById('owner-prod-name').value.trim();
    const category = document.getElementById('owner-prod-category').value;
    const price = Number(document.getElementById('owner-prod-price').value);
    if (!name || !price) return;

    if (idVal) {
        const prod = products.find(p => p.id === Number(idVal));
        if (prod) {
            prod.name = name;
            prod.category = category;
            prod.price = price;
            showToast(`Produk "${name}" diperbarui.`);
        }
    } else {
        const nextId = products.length ? Math.max(...products.map(p => p.id)) + 1 : 1;
        products.push({
            id: nextId,
            name,
            category,
            price,
            img: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80',
            desc: `Produk kerajinan ${category} pilihan Sukma Art Shop.`
        });
        showToast(`Produk "${name}" ditambahkan ke katalog.`);
    }
    resetOwnerProductForm();
    renderProducts();
    renderOwnerDashboard();
}

function editOwnerProduct(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;
    document.getElementById('owner-prod-id').value = p.id;
    document.getElementById('owner-prod-name').value = p.name;
    document.getElementById('owner-prod-category').value = p.category;
    document.getElementById('owner-prod-price').value = p.price;
    document.getElementById('owner-product-form-title').textContent = 'Edit Produk';
    document.getElementById('owner-prod-submit-btn').textContent = 'Simpan Perubahan';
    document.getElementById('owner-cancel-edit-btn').classList.remove('hidden');
}

function resetOwnerProductForm() {
    document.getElementById('owner-prod-id').value = '';
    document.getElementById('owner-prod-name').value = '';
    document.getElementById('owner-prod-price').value = '';
    document.getElementById('owner-product-form-title').textContent = 'Tambah Produk Baru';
    document.getElementById('owner-prod-submit-btn').textContent = '+ Simpan Produk';
    document.getElementById('owner-cancel-edit-btn').classList.add('hidden');
}

function deleteOwnerProduct(id) {
    const idx = products.findIndex(p => p.id === id);
    if (idx === -1) return;
    const removed = products[idx].name;
    products.splice(idx, 1);
    cart = cart.filter(i => i.id !== id);
    updateBadges();
    renderProducts();
    renderOwnerDashboard();
    showToast(`Produk "${removed}" dihapus dari katalog.`);
}

function updateOrderStatus(id, newStatus) {
    const order = orders.find(o => o.id === id);
    if (order) {
        order.status = newStatus;
        updateBadges();
        renderOwnerDashboard();
        showToast(`Status pesanan ${id} diubah ke "${newStatus}".`);
    }
}

// ===== MODALS & TOAST =====
function openProductModal(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;
    document.getElementById('product-modal-content').innerHTML = `
        <div class="grid sm:grid-cols-2">
            <img src="${p.img}" alt="${p.name}" class="w-full h-64 sm:h-full object-cover"
                onerror="this.src='https://placehold.co/600x600/e5d5c0/4a3525?text=${encodeURIComponent(p.category)}'">
            <div class="p-6 flex flex-col justify-between space-y-4">
                <div class="space-y-2">
                    <div class="flex justify-between items-start">
                        <span class="text-[11px] font-bold uppercase tracking-wider text-terracotta-600">${p.category}</span>
                        <button onclick="closeProductModal()" class="p-1 rounded-full hover:bg-cream-100"><i data-lucide="x" class="w-5 h-5"></i></button>
                    </div>
                    <h3 class="font-serif text-2xl font-bold text-wood-900">${p.name}</h3>
                    <p class="text-lg font-bold text-terracotta-600">${formatRp(p.price)}</p>
                    <p class="text-xs sm:text-sm text-wood-800/80 leading-relaxed pt-2">${p.desc}</p>
                </div>
                <div class="flex flex-col sm:flex-row gap-2">
                    <button onclick="addToCart(${p.id}); closeProductModal();" class="flex-1 py-3 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-white font-bold text-sm transition">
                        + Keranjang
                    </button>
                    <button onclick="closeProductModal(); buyNow(${p.id});" class="flex-1 py-3 rounded-full bg-wood-900 hover:bg-wood-800 text-white font-bold text-sm transition">
                        Checkout
                    </button>
                </div>
            </div>
        </div>`;
    document.getElementById('product-modal').classList.remove('hidden');
    refreshIcons();
}

function closeProductModal() {
    document.getElementById('product-modal').classList.add('hidden');
}

function openInfoModal(type) {
    const info = infoModalsData[type];
    if (!info) return;
    document.getElementById('info-modal-title').textContent = info.title;
    document.getElementById('info-modal-body').textContent = info.body;
    document.getElementById('info-modal').classList.remove('hidden');
    refreshIcons();
}

function closeInfoModal() {
    document.getElementById('info-modal').classList.add('hidden');
}

function submitContact(e) {
    e.preventDefault();
    e.target.reset();
    showToast('Pesan Anda telah terkirim! Tim kami akan segera membalas.');
}

let toastTimer;
function showToast(msg) {
    const toast = document.getElementById('toast');
    document.getElementById('toast-msg').textContent = msg;
    toast.classList.remove('hidden');
    refreshIcons();
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add('hidden'), 3000);
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', async () => {
    await loadData();
    renderProducts();
    updateBadges();
    refreshIcons();
});
