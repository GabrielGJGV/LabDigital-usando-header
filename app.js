/**
 * ApexChem - Lógica de Aplicación (SPA & Calculadoras)
 * Gestiona el catálogo, carrito, navegación y herramientas de laboratorio.
 */

// 1. Estado Global de la Aplicación
const state = {
  cart: [],
  activeView: 'home',
  filters: {
    search: '',
    category: 'all',
    hazards: new Set(),
    purity: new Set()
  },
  sortBy: 'default',
  currentSelectedProduct: null
};

// 2. Inicialización de la Aplicación al Cargar el DOM
document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initShopFilters();
  initCalculators();
  initSDS();
  initModals();
  renderProducts();
});

// ==========================================
// A. ENRUTAMIENTO Y NAVEGACIÓN (SPA)
// ==========================================
function initNavigation() {
  const navLinks = document.querySelectorAll(".nav-link");
  
  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = link.getAttribute("data-target");
      navigateTo(target);
    });
  });

  // Logo redirige a Inicio
  document.getElementById("nav-logo").addEventListener("click", (e) => {
    e.preventDefault();
    navigateTo('home');
  });
}

function navigateTo(viewId) {
  state.activeView = viewId;
  
  // Actualizar clases activas en Navbar
  document.querySelectorAll(".nav-link").forEach(link => {
    if (link.getAttribute("data-target") === viewId) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  // Intercambiar visibilidad de secciones con animación
  document.querySelectorAll(".view-section").forEach(section => {
    if (section.id === `view-${viewId}`) {
      section.classList.add("active");
    } else {
      section.classList.remove("active");
    }
  });

  // Ejecutar refrescos específicos de la vista si es necesario
  if (viewId === 'shop') {
    renderProducts();
  } else if (viewId === 'sds') {
    renderSDSTable();
  }

  // Scroll al inicio
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Para redirección rápida desde categorías del home
function selectCategory(categoryName) {
  state.filters.category = categoryName;
  
  // Sincronizar el input de la barra lateral
  const radioInput = document.querySelector(`input[name="category-filter"][value="${categoryName}"]`);
  if (radioInput) radioInput.checked = true;

  navigateTo('shop');
}

// ==========================================
// B. RENDERIZADO DEL CATÁLOGO & VECTORES SVG
// ==========================================

// Retorna un dibujo SVG personalizado según el producto para evitar placeholders
function getProductSVG(product) {
  const category = product.category;
  
  if (category === 'reactivos' || category === 'solventes') {
    // Definición de colores del líquido según la sustancia química
    let liquidColor = "var(--secondary)"; // Azul por defecto
    let bubblesCount = 3;
    let solidPhase = "";

    if (product.id === 'chem-001') liquidColor = "#c5ff33"; // Ácido clorhídrico (amarillo verdoso)
    if (product.id === 'chem-002') liquidColor = "rgba(0, 210, 255, 0.4)"; // Acetona (transparente-celeste)
    if (product.id === 'chem-003') liquidColor = "rgba(0, 255, 102, 0.3)"; // Etanol (verde claro transparente)
    if (product.id === 'chem-004') {
      liquidColor = "rgba(255,255,255,0.1)"; // Hidróxido de sodio (sólido blanco en el fondo)
      solidPhase = `
        <circle cx="40" cy="78" r="4" fill="#ffffff" opacity="0.9" />
        <circle cx="50" cy="80" r="3" fill="#ffffff" opacity="0.9" />
        <circle cx="60" cy="79" r="4" fill="#ffffff" opacity="0.9" />
        <circle cx="45" cy="81" r="3.5" fill="#e2e2e2" opacity="0.9" />
        <circle cx="55" cy="82" r="4" fill="#e2e2e2" opacity="0.9" />
      `;
      bubblesCount = 0;
    }
    if (product.id === 'chem-005') {
      liquidColor = "rgba(180, 200, 220, 0.3)"; // Nitrato de Plata (cristalino grisáceo)
      solidPhase = `
        <polygon points="40,80 44,74 48,80" fill="#c0c0c0" />
        <polygon points="50,82 55,75 58,82" fill="#e6e6e6" />
        <polygon points="44,81 48,77 52,81" fill="#8c8c8c" />
      `;
      bubblesCount = 0;
    }
    if (product.id === 'chem-006') liquidColor = "#0055ff"; // Sulfato de cobre (azul cobalto intenso)
    if (product.id === 'chem-007') liquidColor = "rgba(0, 210, 255, 0.2)"; // Agua desionizada (azul muy claro)

    let bubblesSVG = "";
    if (bubblesCount > 0) {
      bubblesSVG = `
        <circle cx="42" cy="65" r="2" fill="#fff" opacity="0.6" class="bubble b1" />
        <circle cx="58" cy="58" r="2.5" fill="#fff" opacity="0.6" class="bubble b2" />
        <circle cx="50" cy="70" r="1.5" fill="#fff" opacity="0.6" class="bubble b3" />
      `;
    }

    return `
      <svg viewBox="0 0 100 100" class="product-svg-drawing">
        <!-- Bottle Body -->
        <path d="M40,25 L40,35 L25,75 C21,83 27,90 35,90 L65,90 C73,90 79,83 75,75 L60,35 L60,25 Z" fill="none" stroke="rgba(255, 255, 255, 0.2)" stroke-width="3" />
        <!-- Cap -->
        <rect x="36" y="16" width="28" height="9" fill="var(--bg-dark-secondary)" stroke="rgba(255,255,255,0.4)" stroke-width="2" rx="2" />
        <!-- Liquid Level -->
        <path d="M30,68 Q50,64 70,68 L74,76 C76,81 72,85 67,85 L33,85 C28,85 24,81 26,76 Z" fill="${liquidColor}" />
        ${solidPhase}
        ${bubblesSVG}
        <!-- Bottle Glass Highlight -->
        <path d="M31,65 L41,38" stroke="rgba(255,255,255,0.15)" stroke-width="2" stroke-linecap="round" />
      </svg>
    `;
  }
  
  if (category === 'equipamiento') {
    return `
      <svg viewBox="0 0 100 100" class="product-svg-drawing">
        <!-- Stirrer Base -->
        <rect x="18" y="55" width="64" height="25" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)" stroke-width="3" rx="4" />
        <!-- Top Plate -->
        <rect x="14" y="48" width="72" height="7" fill="#e2e2e2" stroke="#fff" stroke-width="1.5" rx="1.5" />
        <!-- Knobs and LCD Screen -->
        <rect x="26" y="62" width="18" height="10" fill="#000" stroke="var(--secondary)" stroke-width="1" />
        <circle cx="56" cy="67" r="4" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.4)" stroke-width="1.5" />
        <circle cx="70" cy="67" r="4" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.4)" stroke-width="1.5" />
        <!-- Mini LED Beep -->
        <circle cx="21" cy="67" r="2" fill="var(--primary)" />
        <!-- Glass Beaker on top -->
        <path d="M35,18 L35,48 L65,48 L65,18" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="2" />
        <!-- Water in Beaker -->
        <rect x="36" y="32" width="28" height="15" fill="rgba(0, 210, 255, 0.2)" />
        <!-- Stirring Vortex lines -->
        <path d="M46,38 Q50,42 54,38" fill="none" stroke="var(--secondary)" stroke-width="1.5" stroke-linecap="round" />
      </svg>
    `;
  }
  
  if (category === 'vidriaria') {
    let waterHeight = "20";
    let scaleLines = `
      <line x1="60" y1="35" x2="65" y2="35" stroke="rgba(255,255,255,0.4)" stroke-width="1" />
      <line x1="60" y1="48" x2="65" y2="48" stroke="rgba(255,255,255,0.4)" stroke-width="1" />
      <line x1="60" y1="62" x2="65" y2="62" stroke="rgba(255,255,255,0.4)" stroke-width="1" />
    `;
    
    if (product.id === 'eq-103') { // Probeta
      return `
        <svg viewBox="0 0 100 100" class="product-svg-drawing">
          <!-- Hexagonal Base -->
          <polygon points="30,90 70,90 60,82 40,82" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.3)" stroke-width="2" />
          <!-- Cylinder tube -->
          <rect x="42" y="10" width="16" height="72" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="3" />
          <!-- Pouring Lip -->
          <path d="M40,11 L42,10 L44,14" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="2" />
          <!-- Water inside -->
          <rect x="43.5" y="45" width="13" height="36" fill="rgba(0, 210, 255, 0.15)" />
          <!-- Graduation scales -->
          <line x1="50" y1="20" x2="55" y2="20" stroke="rgba(255,255,255,0.4)" stroke-width="1" />
          <line x1="50" y1="30" x2="55" y2="30" stroke="rgba(255,255,255,0.4)" stroke-width="1" />
          <line x1="50" y1="40" x2="55" y2="40" stroke="rgba(255,255,255,0.4)" stroke-width="1" />
          <line x1="50" y1="50" x2="55" y2="50" stroke="rgba(255,255,255,0.4)" stroke-width="1" />
          <line x1="50" y1="60" x2="55" y2="60" stroke="rgba(255,255,255,0.4)" stroke-width="1" />
          <line x1="50" y1="70" x2="55" y2="70" stroke="rgba(255,255,255,0.4)" stroke-width="1" />
        </svg>
      `;
    }

    return `
      <svg viewBox="0 0 100 100" class="product-svg-drawing">
        <!-- Erlenmeyer Outline -->
        <path d="M43,20 L43,35 L20,80 C18,85 22,90 28,90 L72,90 C78,90 82,85 80,80 L57,35 L57,20 Z" fill="none" stroke="rgba(255, 255, 255, 0.2)" stroke-width="3" />
        <!-- Rim -->
        <line x1="38" y1="20" x2="62" y2="20" stroke="rgba(255,255,255,0.4)" stroke-width="3" stroke-linecap="round" />
        <!-- Fluid -->
        <path d="M28,68 Q50,64 72,68 L77,78 C79,82 76,85 71,85 L29,85 C24,85 21,82 23,78 Z" fill="rgba(255, 255, 255, 0.05)" stroke="rgba(255,255,255,0.1)" stroke-width="1" />
        <!-- Scale lines -->
        ${scaleLines}
      </svg>
    `;
  }
}

// Retorna el pictograma GHS en HTML
function getGhsHTML(hazardName, sizeClass = '') {
  let innerSVG = "";
  if (hazardName === 'flammable') {
    innerSVG = `<path d="M25 65 C25 65 27 50 35 45 C38 42 42 45 42 48 C42 40 47 30 55 25 C55 35 62 42 62 50 C62 58 55 65 45 65 C35 65 25 65 25 65 Z" />
                <path d="M35 70 Q50 62 65 70" stroke="black" stroke-width="3" fill="none"/>`;
  } else if (hazardName === 'corrosive') {
    innerSVG = `<!-- Hands and Metal corrosion -->
                <path d="M20 50 L40 50 L35 55 L22 55 Z" />
                <path d="M25 35 Q30 45 32 50" stroke="black" stroke-width="2" fill="none"/>
                <path d="M38 35 Q32 45 35 50" stroke="black" stroke-width="2" fill="none"/>
                <!-- Tubes pouring -->
                <line x1="22" y1="25" x2="28" y2="35" stroke="black" stroke-width="3"/>
                <line x1="42" y1="25" x2="36" y2="35" stroke="black" stroke-width="3"/>
                <!-- Drops -->
                <circle cx="32" cy="46" r="2" />
                <circle cx="35" cy="46" r="2" />`;
  } else if (hazardName === 'toxic') {
    innerSVG = `<!-- Skull shape -->
                <rect x="40" y="32" width="20" height="18" rx="8" />
                <rect x="44" y="45" width="12" height="12" rx="2" />
                <!-- Eyes -->
                <circle cx="45" cy="40" r="3" fill="white" />
                <circle cx="55" cy="40" r="3" fill="white" />
                <!-- Teeth lines -->
                <line x1="47" y1="52" x2="47" y2="56" stroke="black" stroke-width="1.5"/>
                <line x1="50" y1="52" x2="50" y2="56" stroke="black" stroke-width="1.5"/>
                <line x1="53" y1="52" x2="53" y2="56" stroke="black" stroke-width="1.5"/>
                <!-- Crossed bones -->
                <line x1="25" y1="65" x2="75" y2="25" stroke="black" stroke-width="4" stroke-linecap="round"/>
                <line x1="25" y1="25" x2="75" y2="65" stroke="black" stroke-width="4" stroke-linecap="round"/>`;
  } else if (hazardName === 'environment') {
    innerSVG = `<!-- Dead tree -->
                <path d="M35 60 L35 30 L42 24 M35 45 L45 38" stroke="black" stroke-width="3" stroke-linecap="round"/>
                <!-- Dead fish -->
                <path d="M48 60 Q58 54 68 60 Q58 66 48 60 Z" />
                <polygon points="68,60 74,56 74,64" />
                <line x1="54" y1="60" x2="54" y2="57" stroke="white" stroke-width="1"/>
                <circle cx="51" cy="59" r="1" fill="white" />`;
  } else if (hazardName === 'oxidizer') {
    innerSVG = `<!-- O with flame -->
                <circle cx="50" cy="58" r="12" fill="none" stroke="black" stroke-width="3" />
                <path d="M42 45 C42 45 44 32 50 28 C53 26 56 28 56 30 C56 25 59 18 64 15 C64 22 68 26 68 31 C68 36 64 40 58 40" fill="black" />`;
  } else if (hazardName === 'exclamation') {
    innerSVG = `<!-- Bold exclamation mark -->
                <rect x="47" y="25" width="6" height="25" rx="3" />
                <circle cx="50" cy="62" r="3.5" />`;
  }

  return `
    <div class="ghs-diamond ${sizeClass}">
      <svg viewBox="0 0 100 100">
        ${innerSVG}
      </svg>
    </div>
  `;
}

// Renderizar las tarjetas en la grilla del catálogo
function renderProducts() {
  const grid = document.getElementById("product-grid");
  const noProductsMsg = document.getElementById("no-products-message");
  grid.innerHTML = "";

  // Filtrar
  let filtered = PRODUCTS.filter(p => {
    // 1. Buscador texto (Nombre, fórmula, cas)
    if (state.filters.search) {
      const q = state.filters.search.toLowerCase();
      const matchName = p.name.toLowerCase().includes(q);
      const matchFormula = p.formula.toLowerCase().includes(q);
      const matchCas = p.cas.toLowerCase().includes(q);
      if (!matchName && !matchFormula && !matchCas) return false;
    }
    
    // 2. Categoría
    if (state.filters.category !== 'all') {
      if (p.category !== state.filters.category) return false;
    }
    
    // 3. Peligrosidad
    if (state.filters.hazards.size > 0) {
      // Si el producto no tiene alguno de los peligros seleccionados, lo descarta
      const hasSelectedHazard = p.hazards.some(h => state.filters.hazards.has(h));
      if (!hasSelectedHazard) return false;
    }
    
    // 4. Pureza
    if (state.filters.purity.size > 0) {
      const matchPurity = Array.from(state.filters.purity).some(pur => p.purity.toUpperCase().includes(pur));
      if (!matchPurity) return false;
    }

    return true;
  });

  // Ordenar
  if (state.sortBy === 'price-asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (state.sortBy === 'price-desc') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (state.sortBy === 'name-asc') {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  // Comprobar si hay resultados
  if (filtered.length === 0) {
    noProductsMsg.classList.remove("hidden");
    grid.classList.add("hidden");
    return;
  } else {
    noProductsMsg.classList.add("hidden");
    grid.classList.remove("hidden");
  }

  // Generar HTML de las tarjetas
  filtered.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";
    
    // GHS badges
    let ghsBadgesHTML = "";
    if (p.ghsIcons && p.ghsIcons.length > 0) {
      ghsBadgesHTML = p.ghsIcons.map(icon => getGhsHTML(icon)).join("");
    }

    // Stock warning label
    const stockHTML = p.stock <= 15 
      ? `<span class="card-stock-warning"><i class="fa-solid fa-triangle-exclamation"></i> Stock Bajo: ${p.stock}</span>` 
      : "";

    card.innerHTML = `
      <span class="card-purity-tag">${p.category}</span>
      ${stockHTML}
      <div class="product-visual-container">
        ${getProductSVG(p)}
      </div>
      <div class="product-meta">
        <div class="product-formula-cas">
          <span>${p.formula !== 'N/A' ? p.formula : ''}</span>
          <span>${p.cas !== 'N/A' ? 'CAS: ' + p.cas : ''}</span>
        </div>
        <h3 onclick="openProductDetails('${p.id}')">${p.name}</h3>
      </div>
      <div class="card-ghs-badges">
        ${ghsBadgesHTML}
      </div>
      <div class="price-row">
        <div class="price-wrapper">
          <span class="price-amount">$${p.price.toFixed(2)}</span>
          <span class="price-unit">${p.unit}</span>
        </div>
        <button class="btn btn-outline" onclick="addProductDirect('${p.id}')" aria-label="Añadir al carrito">
          <i class="fa-solid fa-cart-plus"></i>
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ==========================================
// C. BÚSQUEDA Y FILTRADO (INTERACTION)
// ==========================================
function initShopFilters() {
  // Buscador de texto
  const searchInput = document.getElementById("shop-search");
  searchInput.addEventListener("input", (e) => {
    state.filters.search = e.target.value;
    renderProducts();
  });

  // Categorías de radio buttons
  const categoryRadios = document.querySelectorAll('input[name="category-filter"]');
  categoryRadios.forEach(radio => {
    radio.addEventListener("change", (e) => {
      state.filters.category = e.target.value;
      renderProducts();
    });
  });

  // Peligrosidad (Pill buttons)
  const hazardPillBtns = document.querySelectorAll(".hazard-pill-btn");
  hazardPillBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const hazard = btn.getAttribute("data-hazard");
      if (state.filters.hazards.has(hazard)) {
        state.filters.hazards.delete(hazard);
        btn.classList.remove("active");
      } else {
        state.filters.hazards.add(hazard);
        btn.classList.add("active");
      }
      renderProducts();
    });
  });

  // Pureza (Checkboxes)
  const purityCheckboxes = document.querySelectorAll('input[name="purity-filter"]');
  purityCheckboxes.forEach(cb => {
    cb.addEventListener("change", () => {
      const val = cb.value;
      if (cb.checked) {
        state.filters.purity.add(val);
      } else {
        state.filters.purity.delete(val);
      }
      renderProducts();
    });
  });

  // Ordenador
  const sortSelect = document.getElementById("shop-sort");
  sortSelect.addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderProducts();
  });

  // Botón Limpiar Filtros
  document.getElementById("clear-filters-btn").addEventListener("click", () => {
    state.filters.search = '';
    state.filters.category = 'all';
    state.filters.hazards.clear();
    state.filters.purity.clear();
    state.sortBy = 'default';

    // Resetear controles en el DOM
    searchInput.value = '';
    document.querySelector('input[name="category-filter"][value="all"]').checked = true;
    hazardPillBtns.forEach(btn => btn.classList.remove("active"));
    purityCheckboxes.forEach(cb => cb.checked = false);
    sortSelect.value = 'default';

    renderProducts();
  });
}

// ==========================================
// D. GESTIÓN DEL CARRITO Y COMPRA
// ==========================================

// Añadir directamente desde la grilla
function addProductDirect(productId) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;
  addToCart(prod, 1);
  
  // Retroalimentación visual: Cambiar el icono del carrito brevemente
  const btn = document.querySelector(`button[onclick="addProductDirect('${productId}')"]`);
  if (btn) {
    const originalHTML = btn.innerHTML;
    btn.innerHTML = `<i class="fa-solid fa-check" style="color: var(--primary);"></i>`;
    btn.style.borderColor = "var(--primary)";
    setTimeout(() => {
      btn.innerHTML = originalHTML;
      btn.style.borderColor = "";
    }, 1200);
  }
}

// Añadir al Carrito con cantidades
function addToCart(product, quantity) {
  const existing = state.cart.find(item => item.product.id === product.id);
  
  if (existing) {
    existing.quantity += quantity;
  } else {
    state.cart.push({ product, quantity });
  }

  updateCart();
  toggleCart(true); // Abrir cajón del carrito
}

function updateCart() {
  const countBadge = document.getElementById("cart-count");
  const container = document.getElementById("cart-items-container");
  const subtotalLabel = document.getElementById("cart-subtotal");
  const checkoutTotalLabel = document.getElementById("checkout-total-price");
  
  // 1. Contador del Navbar
  const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  countBadge.textContent = totalItems;
  
  // 2. Subtotal monetario
  const subtotal = state.cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  subtotalLabel.textContent = `$${subtotal.toFixed(2)}`;
  if (checkoutTotalLabel) checkoutTotalLabel.textContent = `$${subtotal.toFixed(2)}`;

  // 3. Renderizar items en el Drawer
  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="empty-cart-message">
        <i class="fa-solid fa-dolly"></i>
        <p>Tu carrito científico está vacío.</p>
        <button class="btn btn-outline" onclick="navigateTo('shop'); toggleCart(false);">Ir a Catálogo</button>
      </div>
    `;
    return;
  }

  container.innerHTML = "";
  state.cart.forEach(item => {
    const p = item.product;
    const itemEl = document.createElement("div");
    itemEl.className = "cart-item";
    itemEl.innerHTML = `
      <div class="cart-item-visual">
        ${getProductSVG(p)}
      </div>
      <div class="cart-item-info">
        <h4>${p.name}</h4>
        <span class="cart-item-subtext">${p.purity}</span>
        <span class="cart-item-price">$${(p.price * item.quantity).toFixed(2)}</span>
      </div>
      <div class="cart-item-actions">
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="modifyCartQty('${p.id}', -1)">-</button>
          <input type="number" readonly value="${item.quantity}">
          <button class="qty-btn" onclick="modifyCartQty('${p.id}', 1)">+</button>
        </div>
        <button class="remove-item-btn" onclick="removeCartItem('${p.id}')">
          <i class="fa-solid fa-trash-can"></i> Quitar
        </button>
      </div>
    `;
    container.appendChild(itemEl);
  });
}

function modifyCartQty(productId, amount) {
  const item = state.cart.find(item => item.product.id === productId);
  if (!item) return;

  item.quantity += amount;
  if (item.quantity <= 0) {
    removeCartItem(productId);
  } else {
    updateCart();
  }
}

function removeCartItem(productId) {
  state.cart = state.cart.filter(item => item.product.id !== productId);
  updateCart();
}

function toggleCart(isOpen) {
  const overlay = document.getElementById("cart-drawer-overlay");
  if (isOpen) {
    overlay.classList.add("active");
  } else {
    overlay.classList.remove("active");
  }
}

// Enviar Pedido (Checkout)
function submitOrder(e) {
  e.preventDefault();
  
  const institution = document.getElementById("chk-institution").value;
  const license = document.getElementById("chk-license").value;
  const address = document.getElementById("chk-address").value;
  const purpose = document.getElementById("chk-purpose").options[document.getElementById("chk-purpose").selectedIndex].text;
  
  // Generar ID de pedido aleatorio
  const orderId = "ORD-" + Math.floor(10000 + Math.random() * 90000);
  document.getElementById("success-order-id").textContent = orderId;
  
  // Detallar recibo
  const receiptContainer = document.getElementById("success-receipt-details");
  receiptContainer.innerHTML = `
    <div class="receipt-row"><strong>Institución:</strong> <span>${institution}</span></div>
    <div class="receipt-row"><strong>Licencia de Manejo:</strong> <span>${license}</span></div>
    <div class="receipt-row"><strong>Destino:</strong> <span>${address}</span></div>
    <div class="receipt-row"><strong>Propósito Declarado:</strong> <span>${purpose}</span></div>
    <div class="receipt-total">Monto de Pedido: <span>$${state.cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0).toFixed(2)}</span></div>
  `;

  // Cerrar checkout, limpiar carrito y abrir modal de éxito
  document.getElementById("checkout-modal").classList.remove("active");
  state.cart = [];
  updateCart();
  
  document.getElementById("success-modal").classList.add("active");
}

// ==========================================
// E. HERRAMIENTAS DE CALCULO DE LABORATORIO
// ==========================================
function initCalculators() {
  // Manejo de Tabs de la Calculadora
  const tabs = document.querySelectorAll(".calc-tab-btn");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      
      const calcType = tab.getAttribute("data-calc");
      document.querySelectorAll(".calc-content").forEach(content => {
        if (content.id === `calc-${calcType}`) {
          content.classList.add("active");
        } else {
          content.classList.remove("active");
        }
      });
    });
  });

  // --- CALCULADORA DE DILUCIÓN ---
  const btnCalcDilution = document.getElementById("btn-calculate-dilution");
  const btnResetDilution = document.getElementById("btn-reset-dilution");

  btnCalcDilution.addEventListener("click", () => {
    // Tomar inputs numéricos
    const c1 = parseFloat(document.getElementById("dil-c1").value);
    const v1 = parseFloat(document.getElementById("dil-v1").value);
    const c2 = parseFloat(document.getElementById("dil-c2").value);
    const v2 = document.getElementById("dil-v2");
    const v2_val = parseFloat(v2.value);

    const c1Unit = document.getElementById("dil-c1-unit").value;
    const v1Unit = document.getElementById("dil-v1-unit").value;
    const c2Unit = document.getElementById("dil-c2-unit").value;
    const v2Unit = document.getElementById("dil-v2-unit").value;

    const resultBox = document.getElementById("dilution-result-box");
    const resultPlaceholder = resultBox.querySelector(".result-placeholder");
    const resultReal = resultBox.querySelector(".result-real");
    
    // Contar cuántas variables están vacías
    const inputs = [c1, v1, c2, v2_val];
    const emptyCount = inputs.filter(val => isNaN(val)).length;

    if (emptyCount !== 1) {
      alert("Por favor, ingrese exactamente TRES de los cuatro valores para poder calcular la variable restante.");
      return;
    }

    let resultValue = 0;
    let computedVar = "";
    let steps = [];

    // Resolver C1*V1 = C2*V2
    if (isNaN(c1)) {
      // c1 = (c2 * v2) / v1 (Considerando conversión de volumen si las unidades difieren)
      const v1Converted = convertVolume(v1, v1Unit, v2Unit);
      resultValue = (c2 * v2_val) / v1Converted;
      computedVar = `Concentración Inicial (C₁)`;
      document.getElementById("dil-c1").value = resultValue.toFixed(4);
      steps = [
        `Identificando fórmula: C₁ = (C₂ × V₂) / V₁`,
        `Ajustando unidades de volumen a una escala común (${v2Unit}).`,
        `Multiplicando C₂ (${c2} ${c2Unit}) por V₂ (${v2_val} ${v2Unit}) = ${c2 * v2_val}`,
        `Dividiendo entre V₁ equivalente (${v1Converted} ${v2Unit})`,
        `Resultado final: Concentración C₁ = ${resultValue.toFixed(4)} ${c1Unit}`
      ];
    } else if (isNaN(v1)) {
      // v1 = (c2 * v2) / c1 (Considerando conversión si difieren unidades de concentración)
      if (c1Unit !== c2Unit) {
        alert("Las unidades de concentración C₁ y C₂ deben coincidir para este cálculo automático.");
        return;
      }
      resultValue = (c2 * v2_val) / c1;
      computedVar = `Volumen Inicial (V₁)`;
      document.getElementById("dil-v1").value = resultValue.toFixed(4);
      steps = [
        `Identificando fórmula: V₁ = (C₂ × V₂) / C₁`,
        `Multiplicando C₂ (${c2} ${c2Unit}) por V₂ (${v2_val} ${v2Unit}) = ${c2 * v2_val}`,
        `Dividiendo entre C₁ (${c1} ${c1Unit})`,
        `Volumen a medir: V₁ = ${resultValue.toFixed(4)} ${v1Unit}`
      ];
    } else if (isNaN(c2)) {
      // c2 = (c1 * v1) / v2
      const v1Converted = convertVolume(v1, v1Unit, v2Unit);
      resultValue = (c1 * v1Converted) / v2_val;
      computedVar = `Concentración Final (C₂)`;
      document.getElementById("dil-c2").value = resultValue.toFixed(4);
      steps = [
        `Identificando fórmula: C₂ = (C₁ × V₁) / V₂`,
        `Homogeneizando volúmenes al factor de destino (${v2Unit}).`,
        `Multiplicando C₁ (${c1} ${c1Unit}) por V₁ equivalente (${v1Converted} ${v2Unit})`,
        `Dividiendo por el volumen total diluido V₂ (${v2_val} ${v2Unit})`,
        `Resultado: Concentración obtenida C₂ = ${resultValue.toFixed(4)} ${c2Unit}`
      ];
    } else if (isNaN(v2_val)) {
      // v2 = (c1 * v1) / c2
      if (c1Unit !== c2Unit) {
        alert("Las unidades de concentración C₁ y C₂ deben coincidir para este cálculo automático.");
        return;
      }
      resultValue = (c1 * v1) / c2;
      computedVar = `Volumen Final Total (V₂)`;
      v2.value = resultValue.toFixed(4);
      
      const vDilAdded = resultValue - convertVolume(v1, v1Unit, v2Unit);
      steps = [
        `Identificando fórmula: V₂ = (C₁ × V₁) / C₂`,
        `Multiplicando C₁ (${c1} ${c1Unit}) por V₁ (${v1} ${v1Unit}) = ${c1 * v1}`,
        `Dividiendo por la concentración objetivo C₂ (${c2} ${c2Unit})`,
        `Volumen final requerido V₂ = ${resultValue.toFixed(4)} ${v2Unit}`,
        `Protocolo: Medir ${v1} ${v1Unit} de la solución madre y aforar con disolvente hasta completar un total de ${resultValue.toFixed(2)} ${v2Unit} (Añadir aprox. ${vDilAdded.toFixed(2)} ${v2Unit} de solvente puro).`
      ];
    }

    // Mostrar caja de resultado
    resultPlaceholder.classList.add("hidden");
    resultReal.classList.remove("hidden");
    
    document.getElementById("dil-result-val").textContent = `${resultValue.toFixed(3)} ${computedVar.includes("Volumen") ? v2Unit : c1Unit}`;
    document.getElementById("dil-result-desc").innerHTML = `Se calculó correctamente el parámetro: <strong>${computedVar}</strong>`;
    
    const stepsList = document.getElementById("dilution-steps-list");
    stepsList.innerHTML = steps.map(s => `<li>${s}</li>`).join("");
  });

  btnResetDilution.addEventListener("click", () => {
    document.getElementById("dil-c1").value = "";
    document.getElementById("dil-v1").value = "";
    document.getElementById("dil-c2").value = "";
    document.getElementById("dil-v2").value = "";
    
    const resultBox = document.getElementById("dilution-result-box");
    resultBox.querySelector(".result-placeholder").classList.remove("hidden");
    resultBox.querySelector(".result-real").classList.add("hidden");
  });


  // --- CALCULADORA DE MOLARIDAD ---
  const presetDropdown = document.getElementById("molar-solute-preset");
  const mwInput = document.getElementById("molar-mw");
  const purityInput = document.getElementById("molar-purity");
  
  // Cargar presets de reactivos que poseen peso molecular real
  PRODUCTS.forEach(p => {
    if (p.molecularWeight) {
      const opt = document.createElement("option");
      opt.value = p.id;
      opt.textContent = `${p.name} (${p.formula}) - ${p.molecularWeight} g/mol`;
      presetDropdown.appendChild(opt);
    }
  });

  // Al cambiar la sustancia seleccionada
  presetDropdown.addEventListener("change", (e) => {
    const val = e.target.value;
    if (val === 'custom') {
      mwInput.value = "";
      mwInput.removeAttribute("readonly");
      purityInput.value = "100";
    } else {
      const prod = PRODUCTS.find(p => p.id === val);
      if (prod) {
        mwInput.value = prod.molecularWeight;
        mwInput.setAttribute("readonly", true);
        
        // Auto detectar pureza si está indicada en el texto (ej: 37%, 98%)
        let matchPurity = prod.purity.match(/(\d+)%/);
        if (matchPurity) {
          purityInput.value = matchPurity[1];
        } else {
          purityInput.value = "100";
        }
      }
    }
  });

  const btnCalcMolarity = document.getElementById("btn-calculate-molarity");
  const btnResetMolarity = document.getElementById("btn-reset-molarity");

  btnCalcMolarity.addEventListener("click", () => {
    const mw = parseFloat(mwInput.value);
    const purity = parseFloat(purityInput.value);
    const targetConc = parseFloat(document.getElementById("molar-target-conc").value);
    const targetVol = parseFloat(document.getElementById("molar-target-vol").value);
    const targetVolUnit = document.getElementById("molar-target-vol-unit").value;

    const resultBox = document.getElementById("molarity-result-box");
    const resultPlaceholder = resultBox.querySelector(".result-placeholder");
    const resultReal = resultBox.querySelector(".result-real");

    if (isNaN(mw) || isNaN(purity) || isNaN(targetConc) || isNaN(targetVol)) {
      alert("Por favor, rellene todos los campos numéricos de la preparación molar.");
      return;
    }

    if (purity <= 0 || purity > 100) {
      alert("El porcentaje de pureza debe ser un valor mayor a 0 y menor o igual a 100.");
      return;
    }

    // Convertir volumen a Litros
    const volLiters = targetVolUnit === 'mL' ? targetVol / 1000 : targetVol;
    
    // Masa teórica requerida (m = M * V * MW)
    const theoreticalMass = targetConc * volLiters * mw;
    
    // Masa real ajustada por pureza (masa_real = masa_teorica / (pureza/100))
    const realMass = theoreticalMass / (purity / 100);

    resultPlaceholder.classList.add("hidden");
    resultReal.classList.remove("hidden");

    document.getElementById("molar-result-val").textContent = `${realMass.toFixed(3)} g`;
    
    let soluteLabel = presetDropdown.value === 'custom' ? 'del soluto' : presetDropdown.options[presetDropdown.selectedIndex].text.split(" (")[0];
    
    document.getElementById("molar-result-desc").innerHTML = `
      Masa requerida de <strong>${soluteLabel}</strong> ajustada para un volumen de ${targetVol} ${targetVolUnit} a una concentración de ${targetConc} M.
    `;

    const steps = [
      `Fórmula base: Masa Teórica (g) = Molaridad (mol/L) × Volumen (L) × Peso Molecular (g/mol)`,
      `Masa Teórica = ${targetConc} M × ${volLiters} L × ${mw} g/mol = ${theoreticalMass.toFixed(3)} g de reactivo puro.`,
      `Ajuste por pureza (${purity}%): Dado que el frasco no es 100% puro, aplicamos: Masa Real = ${theoreticalMass.toFixed(3)} g / (${purity} / 100).`,
      `Masa real a pesar en la balanza analítica: <strong>${realMass.toFixed(3)} g</strong>.`,
      `Protocolo: Pesar exactamente ${realMass.toFixed(4)} g de la sustancia. Disolver en aprox. 60% del volumen final con solvente. Transferir a un matraz aforado de ${targetVol} ${targetVolUnit} y completar (aforar) cuidadosamente con solvente hasta la marca de calibración.`
    ];

    const stepsList = document.getElementById("molarity-steps-list");
    stepsList.innerHTML = steps.map(s => `<li>${s}</li>`).join("");
  });

  btnResetMolarity.addEventListener("click", () => {
    presetDropdown.value = "custom";
    mwInput.value = "";
    mwInput.removeAttribute("readonly");
    purityInput.value = "100";
    document.getElementById("molar-target-conc").value = "";
    document.getElementById("molar-target-vol").value = "";
    
    const resultBox = document.getElementById("molarity-result-box");
    resultBox.querySelector(".result-placeholder").classList.remove("hidden");
    resultBox.querySelector(".result-real").classList.add("hidden");
  });
}

// Ayudante de conversión de volúmenes
function convertVolume(val, fromUnit, toUnit) {
  if (fromUnit === toUnit) return val;
  if (fromUnit === 'mL' && toUnit === 'L') return val / 1000;
  if (fromUnit === 'L' && toUnit === 'mL') return val * 1000;
  return val;
}

// ==========================================
// F. SECCIÓN Y BUSCADOR SDS (SAFETY DATA SHEETS)
// ==========================================
function initSDS() {
  const sdsSearch = document.getElementById("sds-search-input");
  sdsSearch.addEventListener("input", () => {
    renderSDSTable();
  });
}

function renderSDSTable() {
  const tbody = document.getElementById("sds-table-body");
  const query = document.getElementById("sds-search-input").value.toLowerCase();
  
  tbody.innerHTML = "";

  // Filtrar productos químicos reactivos únicamente (excluyendo equipos/vidrio sin SDS aplicable)
  const chemicalProducts = PRODUCTS.filter(p => p.category === 'reactivos' || p.category === 'solventes');

  const filtered = chemicalProducts.filter(p => {
    return p.name.toLowerCase().includes(query) || p.cas.includes(query);
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="text-center text-muted">No se encontraron hojas SDS para la búsqueda efectuada.</td></tr>`;
    return;
  }

  filtered.forEach(p => {
    const tr = document.createElement("tr");
    
    let hazardsHTML = p.ghsIcons.map(icon => getGhsHTML(icon)).join("");
    if (p.ghsIcons.length === 0) hazardsHTML = `<span class="badge">Sin Peligros</span>`;

    tr.innerHTML = `
      <td><span class="chemical-sds-name">${p.name}</span></td>
      <td><code>${p.formula}</code></td>
      <td><code>${p.cas}</code></td>
      <td>
        <div style="display: flex; gap: 4px;">
          ${hazardsHTML}
        </div>
      </td>
      <td class="text-center">
        <div class="sds-actions-cell">
          <button class="sds-btn sds-btn-view" onclick="viewSds('${p.id}')">
            <i class="fa-solid fa-eye"></i> Visualizar
          </button>
          <button class="sds-btn sds-btn-download" id="dl-btn-${p.id}" onclick="downloadSds('${p.id}')">
            <i class="fa-solid fa-file-arrow-down"></i> Descargar
          </button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

// Abre el modal visualizador con una ficha SDS ficticia hiper-realista
function viewSds(productId) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;

  const contentContainer = document.getElementById("sds-viewer-content");
  
  // Renderizar la ficha técnica de seguridad estilo PDF
  contentContainer.innerHTML = `
    <h1>FICHA DE DATOS DE SEGURIDAD (SDS)</h1>
    <p style="font-size:0.85rem; text-align:right;"><strong>Fecha de revisión:</strong> 30 de Mayo de 2026 | Versión: 4.1</p>
    
    <h2>SECCIÓN 1: Identificación del producto y de la compañía</h2>
    <table class="sds-meta-table">
      <tr>
        <td><strong>Nombre comercial</strong></td>
        <td>${prod.name}</td>
        <td><strong>Fórmula Química</strong></td>
        <td>${prod.formula}</td>
      </tr>
      <tr>
        <td><strong>Número CAS</strong></td>
        <td>${prod.cas}</td>
        <td><strong>Peso Molecular</strong></td>
        <td>${prod.molecularWeight ? prod.molecularWeight + ' g/mol' : 'N/A'}</td>
      </tr>
      <tr>
        <td><strong>Proveedor</strong></td>
        <td colspan="3">ApexChem Solutions S.A. | Zona Industrial Científica | Tel: +56 2 9900 1122</td>
      </tr>
    </table>

    <h2>SECCIÓN 2: Identificación de los peligros</h2>
    <div style="display:flex; gap:16px; align-items:center; margin-bottom:16px;">
      <div style="display:flex; gap:10px;">
        ${prod.ghsIcons.map(icon => getGhsHTML(icon, 'ghs-diamond-lg')).join("")}
      </div>
      <div>
        <p style="font-weight:bold; color:#d9383a; font-size:1.1rem; margin-bottom:4px;">PALABRA DE ADVERTENCIA: PELIGRO</p>
        <p style="font-size:0.85rem; color:#444;">Cumple con el reglamento SGA (GHS) de las Naciones Unidas.</p>
      </div>
    </div>
    <div style="font-size:0.88rem; background:#f9f9f9; padding:12px; border-radius:4px; margin-bottom:16px;">
      <p><strong>Indicaciones de peligro (Frases H):</strong></p>
      <p style="color:#d9383a; margin-top:4px;">${prod.details.dangerPhrases}</p>
    </div>
    <div style="font-size:0.88rem; background:#f9f9f9; padding:12px; border-radius:4px;">
      <p><strong>Consejos de prudencia (Frases P):</strong></p>
      <p style="color:#333; margin-top:4px;">${prod.details.cautionPhrases}</p>
    </div>

    <h2>SECCIÓN 3: Composición y propiedades físicas</h2>
    <ul class="sds-bullets">
      <li><strong>Purity:</strong> ${prod.purity}</li>
      <li><strong>Densidad relativa:</strong> ${prod.details.density}</li>
      <li><strong>Punto de ebullición:</strong> ${prod.details.boilingPoint}</li>
      <li><strong>Apariencia:</strong> Líquido o sólido reactivo según especificación en el frasco primario.</li>
    </ul>

    <h2>SECCIÓN 4: Medidas de primeros auxilios</h2>
    <ol class="sds-bullets">
      <li><strong>Inhalación:</strong> Transportar a la persona al aire libre y mantenerla en una posición que facilite la respiración. Solicitar atención médica.</li>
      <li><strong>Contacto cutáneo:</strong> Lavar con agua y jabón abundantes. Quitar inmediatamente prendas contaminadas.</li>
      <li><strong>Contacto ocular:</strong> Enjuagar con agua cuidadosamente durante varios minutos. Quitar lentes de contacto si lleva y resulta fácil.</li>
      <li><strong>Ingestión:</strong> Enjuagar la boca. NO provocar el vómito sin asistencia médica.</li>
    </ol>

    <h2>SECCIÓN 5: Instrucciones para Almacenamiento Seguro</h2>
    <p style="font-size:0.88rem;">${prod.details.storage}</p>
  `;

  document.getElementById("sds-modal").classList.add("active");
}

// Descarga ficticia simulada que genera un archivo de texto con el SDS
function downloadSds(productId) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;

  const btn = document.getElementById(`dl-btn-${productId}`);
  const originalHTML = btn.innerHTML;
  btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Preparando...`;
  btn.style.opacity = "0.7";

  setTimeout(() => {
    // Generar archivo de texto plano simulando el PDF
    const textContent = `
============================================================
           HOJA DE DATOS DE SEGURIDAD (SDS) - APEXCHEM
============================================================
PRODUCTO: ${prod.name}
FÓRMULA: ${prod.formula}
CAS: ${prod.cas}
PUREZA: ${prod.purity}
PROVEEDOR: ApexChem Solutions S.A.
------------------------------------------------------------
INDICACIONES DE PELIGRO:
${prod.details.dangerPhrases}
------------------------------------------------------------
CONSEJOS DE PRUDENCIA:
${prod.details.cautionPhrases}
------------------------------------------------------------
INDICACIONES DE ALMACENAMIENTO:
${prod.details.storage}
------------------------------------------------------------
Ficha técnica emitida de conformidad con GHS de la ONU.
============================================================
    `;

    const blob = new Blob([textContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `SDS_${prod.name.replace(/\s+/g, "_")}.txt`;
    document.body.appendChild(link);
    link.click();
    
    // Cleanup
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    // Restaurar botón
    btn.innerHTML = `<i class="fa-solid fa-check"></i> Descargado`;
    btn.style.opacity = "1";
    btn.style.background = "var(--primary)";
    btn.style.color = "var(--bg-dark)";

    setTimeout(() => {
      btn.innerHTML = originalHTML;
      btn.style.background = "";
      btn.style.color = "";
    }, 2000);

  }, 1200);
}

// ==========================================
// G. CONTROL DE VENTANAS MODALES
// ==========================================
function initModals() {
  const prodModal = document.getElementById("product-modal");
  const checkoutModal = document.getElementById("checkout-modal");
  const successModal = document.getElementById("success-modal");
  const sdsModal = document.getElementById("sds-modal");

  // Closes genéricos al hacer click en la cruz
  document.getElementById("close-product-modal").addEventListener("click", () => prodModal.classList.remove("active"));
  document.getElementById("close-checkout-modal").addEventListener("click", () => checkoutModal.classList.remove("active"));
  document.getElementById("close-success-btn").addEventListener("click", () => successModal.classList.remove("remove", "active"));
  document.getElementById("close-sds-modal").addEventListener("click", () => sdsModal.classList.remove("active"));

  // Closes genéricos al hacer click fuera de la tarjeta modal
  window.addEventListener("click", (e) => {
    if (e.target === prodModal) prodModal.classList.remove("active");
    if (e.target === checkoutModal) checkoutModal.classList.remove("active");
    if (e.target === successModal) successModal.classList.remove("active");
    if (e.target === sdsModal) sdsModal.classList.remove("active");
    
    // Para el cajón del carrito
    const cartOverlay = document.getElementById("cart-drawer-overlay");
    if (e.target === cartOverlay) toggleCart(false);
  });

  // Cajonera Carrito lateral
  document.getElementById("open-cart-btn").addEventListener("click", () => toggleCart(true));
  document.getElementById("close-cart-btn").addEventListener("click", () => toggleCart(false));

  // Botón proceder al Checkout en el carrito
  document.getElementById("go-to-checkout-btn").addEventListener("click", () => {
    if (state.cart.length === 0) {
      alert("Agregue productos al carrito antes de proceder a la compra.");
      return;
    }
    toggleCart(false);
    checkoutModal.classList.add("active");
  });

  // --- COMPORTAMIENTO TÉCNICO INTERNO DEL MODAL DE DETALLE DE PRODUCTO ---
  const techTabs = document.querySelectorAll(".tech-tab-btn");
  techTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      techTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      const panelId = tab.getAttribute("data-tab");
      document.querySelectorAll(".tab-panel").forEach(panel => {
        if (panel.id === panelId) {
          panel.classList.add("active");
        } else {
          panel.classList.remove("active");
        }
      });
    });
  });

  // Controladores de cantidad del modal de detalle
  const qtyMinus = document.getElementById("modal-qty-minus");
  const qtyPlus = document.getElementById("modal-qty-plus");
  const qtyInput = document.getElementById("modal-qty-input");

  qtyMinus.addEventListener("click", () => {
    let val = parseInt(qtyInput.value);
    if (val > 1) qtyInput.value = val - 1;
  });

  qtyPlus.addEventListener("click", () => {
    let val = parseInt(qtyInput.value);
    qtyInput.value = val + 1;
  });

  // Agregar al carrito desde el modal
  document.getElementById("modal-add-to-cart").addEventListener("click", () => {
    if (state.currentSelectedProduct) {
      const qty = parseInt(qtyInput.value);
      addToCart(state.currentSelectedProduct, qty);
      prodModal.classList.remove("active");
    }
  });
}

// Abre el modal detallado de producto cargando el JSON correspondiente
function openProductDetails(productId) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;

  state.currentSelectedProduct = prod;

  // Llenar Modal DOM
  document.getElementById("modal-product-purity").textContent = prod.purity;
  document.getElementById("modal-product-name").textContent = prod.name;
  document.getElementById("modal-product-formula").textContent = prod.formula;
  document.getElementById("modal-product-cas").textContent = prod.cas;
  document.getElementById("modal-product-mw").textContent = prod.molecularWeight ? `${prod.molecularWeight} g/mol` : "N/A";
  document.getElementById("modal-product-desc").textContent = prod.description;
  document.getElementById("modal-product-price").textContent = `$${prod.price.toFixed(2)}`;
  document.getElementById("modal-product-unit").textContent = `por ${prod.unit.split(" de ")[1] || prod.unit}`;

  // Cargar visuales
  document.getElementById("modal-product-icon").innerHTML = getProductSVG(prod);

  // Pictogramas GHS
  const ghsContainer = document.getElementById("modal-ghs-labels");
  ghsContainer.innerHTML = "";
  if (prod.ghsIcons && prod.ghsIcons.length > 0) {
    prod.ghsIcons.forEach(icon => {
      ghsContainer.innerHTML += getGhsHTML(icon, 'ghs-diamond-lg');
    });
  } else {
    ghsContainer.innerHTML = `<span class="badge">Sustancia no peligrosa</span>`;
  }

  // Pestañas técnicas
  document.getElementById("modal-storage-info").textContent = prod.details.storage;
  document.getElementById("modal-density-info").textContent = prod.details.density;
  document.getElementById("modal-boiling-info").textContent = prod.details.boilingPoint;
  document.getElementById("modal-h-phrases").textContent = prod.details.dangerPhrases;
  document.getElementById("modal-p-phrases").textContent = prod.details.cautionPhrases;

  // Resetear cantidad a comprar
  document.getElementById("modal-qty-input").value = "1";

  // Mostrar modal
  document.getElementById("product-modal").classList.add("active");
}
