/* ==========================================================================
   MEDNASS STORE — Interactive Dress Book, Collection Filter & Shopping Bag
   ========================================================================== */

const GARMENTS = [
    {
        id: 'cobalt-pleated-midi',
        plate: 'Plate 01 / 06',
        edition: 'EDITION AW26-01',
        chapter: 'Chapter I · Sculptural Silk',
        category: 'dresses',
        categoryLabel: 'Dresses',
        title: 'Cobalt Pleated Midi Dress',
        price: 380,
        colorway: 'Royal Cobalt',
        fabric: '100% Mulberry Silk',
        fit: 'Fluid A-Line Midi',
        image: 'assets/dress-cobalt.jpg',
        tag: 'Signature',
        notes: 'Cut on the bias from luminous mulberry silk with hand-set waist pleats that catch light with every stride.'
    },
    {
        id: 'midnight-wool-suit',
        plate: 'Plate 02 / 06',
        edition: 'EDITION AW26-02',
        chapter: 'Chapter II · Nocturne Tailoring',
        category: 'tailoring',
        categoryLabel: 'Tailoring',
        title: 'Midnight Double-Breasted Ensemble',
        price: 540,
        colorway: 'Deep Midnight Indigo',
        fabric: 'High-Twist Virgin Wool',
        fit: 'Relaxed Architectural',
        image: 'assets/suit-midnight.jpg',
        tag: 'Atelier Cut',
        notes: 'Sharp peak lapels paired with fluid wide-leg trousers. Tailored with half-canvas chest structure for breathable drape.'
    },
    {
        id: 'champagne-bias-slip',
        plate: 'Plate 03 / 06',
        edition: 'EDITION AW26-03',
        chapter: 'Chapter III · Alabaster Light',
        category: 'dresses',
        categoryLabel: 'Dresses',
        title: 'Champagne Asymmetric Satin Gown',
        price: 420,
        colorway: 'Warm Champagne Ivory',
        fabric: 'Heavy Silk Charmeuse',
        fit: 'Bias-Cut Column',
        image: 'assets/dress-ivory.jpg',
        tag: 'New Arrival',
        notes: 'An understated asymmetric neckline cascades into a liquid satin skirt engineered to skim effortlessly over the frame.'
    },
    {
        id: 'slate-cashmere-trench',
        plate: 'Plate 04 / 06',
        edition: 'EDITION AW26-04',
        chapter: 'Chapter IV · Quiet Outerwear',
        category: 'outerwear',
        categoryLabel: 'Outerwear',
        title: 'Slate Double-Faced Cashmere Trench',
        price: 690,
        colorway: 'Slate Charcoal',
        fabric: '85% Wool · 15% Cashmere',
        fit: 'Belted Overcoat',
        image: 'assets/coat-slate.jpg',
        tag: 'Limited Run',
        notes: 'Hand-finished unlined seams allow this double-faced cashmere trench to layer cleanly over evening silks or knitwear.'
    },
    {
        id: 'plum-velvet-gown',
        plate: 'Plate 05 / 06',
        edition: 'EDITION AW26-05',
        chapter: 'Chapter V · Evening Velvet',
        category: 'evening',
        categoryLabel: 'Evening',
        title: 'Plum Off-Shoulder Velvet Gown',
        price: 610,
        colorway: 'Burnished Plum Violet',
        fabric: 'Silk-Blend Crushed Velvet',
        fit: 'Sculpted Bodice',
        image: 'assets/dress-plum.jpg',
        tag: 'Evening',
        notes: 'Richly pigmented silk-pile velvet framed by an architectural off-shoulder collar and concealed corset boning.'
    },
    {
        id: 'nocturne-exhibition-gown',
        plate: 'Plate 06 / 06',
        edition: 'EDITION AW26-06',
        chapter: 'Chapter VI · Atelier Archive',
        category: 'evening',
        categoryLabel: 'Evening',
        title: 'Obsidian Atelier Exhibition Gown',
        price: 780,
        colorway: 'Obsidian Indigo',
        fabric: 'Pleated Silk Organza',
        fit: 'Couture Volume',
        image: 'assets/hero-atelier.jpg',
        tag: 'Archive Piece',
        notes: 'Our flagship exhibition silhouette crafted in numbered runs of twenty. Features layered indigo silk organza pleats.'
    }
];

// State
let currentBookIndex = 0;
let selectedBookSize = 'S';
let selectedModalSize = 'S';
let activeModalGarment = GARMENTS[0];
let activeFilter = 'all';
const bag = [];

// DOM References
const bookSpread = document.getElementById('bookSpread');
const bookImage = document.getElementById('bookImage');
const bookBadge = document.getElementById('bookBadge');
const bookEdition = document.getElementById('bookEdition');
const bookColorway = document.getElementById('bookColorway');
const bookChapter = document.getElementById('bookChapter');
const bookTitle = document.getElementById('bookTitle');
const bookPrice = document.getElementById('bookPrice');
const bookNotes = document.getElementById('bookNotes');
const bookFabric = document.getElementById('bookFabric');
const bookFit = document.getElementById('bookFit');
const bookDots = document.getElementById('bookDots');
const prevPageBtn = document.getElementById('prevPageBtn');
const nextPageBtn = document.getElementById('nextPageBtn');
const bookAddBtn = document.getElementById('bookAddBtn');
const bookInspectBtn = document.getElementById('bookInspectBtn');

const productGrid = document.getElementById('productGrid');
const filterPills = document.querySelectorAll('.filter-pill');

const backdrop = document.getElementById('backdrop');
const bagDrawer = document.getElementById('bagDrawer');
const openBagBtn = document.getElementById('openBagBtn');
const closeBagBtn = document.getElementById('closeBagBtn');
const bagItemsEl = document.getElementById('bagItems');
const bagCountEl = document.getElementById('bagCount');
const bagSubtotalEl = document.getElementById('bagSubtotal');
const checkoutBtn = document.getElementById('checkoutBtn');

const quickModal = document.getElementById('quickModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalImage = document.getElementById('modalImage');
const modalCategory = document.getElementById('modalCategory');
const modalTitle = document.getElementById('modalTitle');
const modalPrice = document.getElementById('modalPrice');
const modalNotes = document.getElementById('modalNotes');
const modalFabric = document.getElementById('modalFabric');
const modalColorway = document.getElementById('modalColorway');
const modalAddBtn = document.getElementById('modalAddBtn');

const newsletterForm = document.getElementById('newsletterForm');
const newsletterEmail = document.getElementById('newsletterEmail');
const newsletterMsg = document.getElementById('newsletterMsg');
const toastEl = document.getElementById('toast');
const welcomeGate = document.getElementById('welcomeGate');
const authModal = document.getElementById('authModal');
const authForm = document.getElementById('authForm');
const authEmail = document.getElementById('authEmail');
const accountBtn = document.getElementById('accountBtn');
let pendingCheckout = false;

function openAuth() {
    authModal.classList.add('is-open');
    authModal.setAttribute('aria-hidden', 'false');
    setTimeout(() => authEmail.focus(), 30);
}

function closeAuth() {
    authModal.classList.remove('is-open');
    authModal.setAttribute('aria-hidden', 'true');
}

document.getElementById('browseAsGuestBtn').addEventListener('click', () => {
    welcomeGate.classList.add('is-dismissed');
});
document.getElementById('welcomeLoginBtn').addEventListener('click', () => {
    welcomeGate.classList.add('is-dismissed');
    openAuth();
});
document.getElementById('closeAuthBtn').addEventListener('click', closeAuth);
accountBtn.addEventListener('click', openAuth);
authForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = authEmail.value.trim();
    if (!email) return;
    sessionStorage.setItem('mednassSignedIn', email);
    accountBtn.textContent = 'Hisobim';
    closeAuth();
    showToast('Xush kelibsiz! Buyurtmangizni davom ettirishingiz mumkin.');
    if (pendingCheckout) {
        pendingCheckout = false;
        completeCheckout();
    }
});

let toastTimer = null;

function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toastEl.classList.remove('is-visible');
    }, 2800);
}

// ---------- Dress Book Logic ----------
function renderBookDots() {
    bookDots.innerHTML = '';
    GARMENTS.forEach((item, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'book-dot' + (idx === currentBookIndex ? ' is-active' : '');
        btn.textContent = String(idx + 1).padStart(2, '0');
        btn.setAttribute('aria-label', `Go to Look ${idx + 1}: ${item.title}`);
        btn.addEventListener('click', () => {
            if (idx === currentBookIndex) return;
            const dir = idx > currentBookIndex ? 'next' : 'prev';
            goToBookPage(idx, dir);
        });
        bookDots.appendChild(btn);
    });
}

function goToBookPage(index, direction = 'next') {
    currentBookIndex = (index + GARMENTS.length) % GARMENTS.length;
    const item = GARMENTS[currentBookIndex];

    bookSpread.classList.remove('is-turning-next', 'is-turning-prev');
    void bookSpread.offsetWidth; // restart animation cleanly
    bookSpread.classList.add(direction === 'next' ? 'is-turning-next' : 'is-turning-prev');

    bookImage.src = item.image;
    bookImage.alt = `${item.title} — ${item.colorway}`;
    bookBadge.textContent = item.plate;
    bookEdition.textContent = item.edition;
    bookColorway.textContent = `Colorway: ${item.colorway}`;
    bookChapter.textContent = item.chapter;
    bookTitle.textContent = item.title;
    bookPrice.textContent = `$${item.price}`;
    bookNotes.textContent = item.notes;
    bookFabric.textContent = item.fabric;
    bookFit.textContent = item.fit;

    renderBookDots();
}

prevPageBtn.addEventListener('click', () => goToBookPage(currentBookIndex - 1, 'prev'));
nextPageBtn.addEventListener('click', () => goToBookPage(currentBookIndex + 1, 'next'));

document.getElementById('bookSizePicker').addEventListener('click', (e) => {
    const chip = e.target.closest('.size-chip');
    if (!chip) return;
    selectedBookSize = chip.dataset.size;
    document.querySelectorAll('#bookSizePicker .size-chip').forEach((el) => {
        el.classList.toggle('is-active', el === chip);
    });
});

bookAddBtn.addEventListener('click', () => {
    addToBag(GARMENTS[currentBookIndex], selectedBookSize);
});

bookInspectBtn.addEventListener('click', () => {
    openQuickModal(GARMENTS[currentBookIndex]);
});

// ---------- Collection Grid ----------
function renderCollection() {
    const items = activeFilter === 'all'
        ? GARMENTS
        : GARMENTS.filter((g) => g.category === activeFilter);

    productGrid.innerHTML = '';
    items.forEach((item) => {
        const card = document.createElement('article');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-card__media">
                <img src="${item.image}" alt="${item.title}">
                <span class="product-card__tag">${item.tag}</span>
                <div class="product-card__overlay">
                    <button type="button" class="quick-btn" data-quick-add="${item.id}">Quick Add (S)</button>
                    <button type="button" class="quick-btn quick-btn--light" data-inspect="${item.id}">Inspect</button>
                </div>
            </div>
            <div class="product-card__body">
                <div class="product-card__cat">${item.categoryLabel}</div>
                <div class="product-card__title-row">
                    <h3 class="product-card__title">${item.title}</h3>
                    <span class="product-card__price">$${item.price}</span>
                </div>
                <p class="product-card__fabric">${item.fabric} &middot; ${item.colorway}</p>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

productGrid.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-quick-add]');
    if (addBtn) {
        const garment = GARMENTS.find((g) => g.id === addBtn.dataset.quickAdd);
        if (garment) addToBag(garment, 'S');
        return;
    }
    const inspectBtn = e.target.closest('[data-inspect]');
    if (inspectBtn) {
        const garment = GARMENTS.find((g) => g.id === inspectBtn.dataset.inspect);
        if (garment) openQuickModal(garment);
    }
});

filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
        activeFilter = pill.dataset.filter;
        filterPills.forEach((p) => p.classList.toggle('is-active', p === pill));
        renderCollection();
    });
});

// ---------- Quick View Modal ----------
function openQuickModal(garment) {
    activeModalGarment = garment;
    selectedModalSize = 'S';
    document.querySelectorAll('#modalSizePicker .size-chip').forEach((el) => {
        el.classList.toggle('is-active', el.dataset.size === 'S');
    });

    modalImage.src = garment.image;
    modalImage.alt = garment.title;
    modalCategory.textContent = garment.chapter;
    modalTitle.textContent = garment.title;
    modalPrice.textContent = `$${garment.price}`;
    modalNotes.textContent = garment.notes;
    modalFabric.textContent = garment.fabric;
    modalColorway.textContent = garment.colorway;

    backdrop.classList.add('is-open');
    quickModal.classList.add('is-open');
    quickModal.setAttribute('aria-hidden', 'false');
}

function closeQuickModal() {
    quickModal.classList.remove('is-open');
    quickModal.setAttribute('aria-hidden', 'true');
    if (!bagDrawer.classList.contains('is-open')) {
        backdrop.classList.remove('is-open');
    }
}

document.getElementById('modalSizePicker').addEventListener('click', (e) => {
    const chip = e.target.closest('.size-chip');
    if (!chip) return;
    selectedModalSize = chip.dataset.size;
    document.querySelectorAll('#modalSizePicker .size-chip').forEach((el) => {
        el.classList.toggle('is-active', el === chip);
    });
});

modalAddBtn.addEventListener('click', () => {
    addToBag(activeModalGarment, selectedModalSize);
    closeQuickModal();
});

closeModalBtn.addEventListener('click', closeQuickModal);

// ---------- Shopping Bag ----------
function openBag() {
    closeQuickModal();
    backdrop.classList.add('is-open');
    bagDrawer.classList.add('is-open');
    bagDrawer.setAttribute('aria-hidden', 'false');
}

function closeBag() {
    bagDrawer.classList.remove('is-open');
    bagDrawer.setAttribute('aria-hidden', 'true');
    if (!quickModal.classList.contains('is-open')) {
        backdrop.classList.remove('is-open');
    }
}

function addToBag(garment, size) {
    const existing = bag.find((item) => item.id === garment.id && item.size === size);
    if (existing) {
        existing.qty += 1;
    } else {
        bag.push({
            id: garment.id,
            title: garment.title,
            price: garment.price,
            image: garment.image,
            colorway: garment.colorway,
            size,
            qty: 1
        });
    }
    renderBag();
    showToast(`Added ${garment.title} (Size ${size}) to bag`);
}

function renderBag() {
    const totalCount = bag.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);

    bagCountEl.textContent = String(totalCount);
    bagSubtotalEl.textContent = `$${subtotal.toLocaleString()}`;

    if (bag.length === 0) {
        bagItemsEl.innerHTML = `
            <div class="bag-empty">
                Your MEDNASS bag is currently empty. Turn a page in the Dress Book or browse the seasonal range to select a piece.
            </div>
        `;
        return;
    }

    bagItemsEl.innerHTML = '';
    bag.forEach((item, idx) => {
        const row = document.createElement('div');
        row.className = 'bag-item';
        row.innerHTML = `
            <img src="${item.image}" alt="${item.title}">
            <div>
                <div class="bag-item__title">${item.title}</div>
                <div class="bag-item__meta">Size ${item.size} &middot; ${item.colorway} &middot; $${item.price}</div>
                <div class="bag-item__controls">
                    <div class="qty-box">
                        <button type="button" data-dec="${idx}" aria-label="Decrease quantity">&minus;</button>
                        <span>${item.qty}</span>
                        <button type="button" data-inc="${idx}" aria-label="Increase quantity">+</button>
                    </div>
                    <button type="button" class="remove-link" data-remove="${idx}">Remove</button>
                </div>
            </div>
        `;
        bagItemsEl.appendChild(row);
    });
}

bagItemsEl.addEventListener('click', (e) => {
    const dec = e.target.closest('[data-dec]');
    const inc = e.target.closest('[data-inc]');
    const rem = e.target.closest('[data-remove]');

    if (dec) {
        const idx = Number(dec.dataset.dec);
        if (bag[idx].qty > 1) {
            bag[idx].qty -= 1;
        } else {
            bag.splice(idx, 1);
        }
        renderBag();
    } else if (inc) {
        const idx = Number(inc.dataset.inc);
        bag[idx].qty += 1;
        renderBag();
    } else if (rem) {
        const idx = Number(rem.dataset.remove);
        bag.splice(idx, 1);
        renderBag();
    }
});

openBagBtn.addEventListener('click', openBag);
closeBagBtn.addEventListener('click', closeBag);
backdrop.addEventListener('click', () => {
    closeBag();
    closeQuickModal();
});

checkoutBtn.addEventListener('click', () => {
    if (bag.length === 0) {
        showToast('Select at least one garment before checkout.');
        return;
    }
    if (!sessionStorage.getItem('mednassSignedIn')) {
        pendingCheckout = true;
        closeBag();
        openAuth();
        return;
    }
    completeCheckout();
});

function completeCheckout() {
    const count = bag.reduce((s, i) => s + i.qty, 0);
    bag.length = 0;
    renderBag();
    closeBag();
    showToast(`Atelier reservation confirmed for ${count} piece${count > 1 ? 's' : ''}.`);
}

// Keyboard Escape & Book Arrow Navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeBag();
        closeQuickModal();
    }
});

// Newsletter
newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = newsletterEmail.value.trim();
    if (!email) return;
    newsletterMsg.textContent = `Welcome to the MEDNASS Private List (${email}).`;
    newsletterEmail.value = '';
});

// Init
goToBookPage(0, 'next');
renderCollection();
renderBag();
if (sessionStorage.getItem('mednassSignedIn')) accountBtn.textContent = 'Hisobim';
