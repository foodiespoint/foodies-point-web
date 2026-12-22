// ==========================================================================
// 1. FIREBASE & RENDER VAPID CONFIGURATION (v24 - LIVE PRODUCTION)
// ==========================================================================
const CURRENT_APP_VERSION = "v24";
const VAPID_PUBLIC_KEY = "BCYZCGMueIWWUU7cA2m4-fmHK0gEbmwqfSMHyzXr4AGdyhDi53mct0OoEfnPttK-1D3LV8guB3-RtfFYABa82bo";
const RENDER_BACKEND_URL = "https://foodies-backend-9vvj.onrender.com";

let db = null;
let currentAppView = 'dashboard';
let previousCustomerView = 'dashboard';

try {
  const firebaseConfig = {
    apiKey: "AIzaSyDu-pEongNewYbzc9-FG477NRVW2izilzM",
    authDomain: "foodiespoint-6760.firebaseapp.com",
    databaseURL: "https://foodiespoint-6760-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "foodiespoint-6760",
    storageBucket: "foodiespoint-6760.firebasestorage.app",
    messagingSenderId: "160661145433",
    appId: "1:160661145433:web:616afe0d7ca7cdf0faae48"
  };

  if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
  }
  db = firebase.database();
  console.log(`[Firebase ${CURRENT_APP_VERSION} Live] Initialized successfully.`);
} catch (error) {
  console.error(`[Firebase ${CURRENT_APP_VERSION} Live] Initialization error:`, error);
}

const DOM_SAFE_IDS = [
  'app-root', 'install-gate-overlay', 'app-splash-screen',
  'app-dropdown', 'app-dropdown-backdrop', 'add-item-modal', 'edit-item-modal', 
  'order-options-modal', 'delivery-charge-modal', 'profile-modal', 
  'notification-permission-modal', 'pin-modal', 'rename-section-modal',
  'festive-theme-modal'
];

// ==========================================================================
// 1B. MULTI-MENU CONFIGURATION, SECTION SETTINGS & FESTIVE THEMES
// ==========================================================================
const MENU_CONFIGS = {
  daily: {
    key: 'daily',
    icon: '🍲',
    label: 'Daily Live Menu',
    defaultDesc: 'Fresh meals, updated daily',
    headerTitle: 'Daily Menu',
    sectionTitle: "Today's Live Menu",
    dbPath: 'dailyMenu',
    catalogPath: 'menu_catalog',
    cardId: 'dash-card-daily',
    badgeId: 'dash-badge-daily'
  },
  festive: {
    key: 'festive',
    icon: '🎉',
    label: 'Festive Special',
    defaultDesc: 'Exclusive combos & sweets',
    headerTitle: 'Festive Special',
    sectionTitle: 'Festive Special Menu',
    dbPath: 'menus/festive',
    catalogPath: 'section_catalogs/festive',
    cardId: 'dash-card-festive',
    badgeId: 'dash-badge-festive'
  },
  party: {
    key: 'party',
    icon: '🎊',
    label: 'Bulk / Party Orders',
    defaultDesc: 'For your special events',
    headerTitle: 'Bulk / Party Orders',
    sectionTitle: 'Bulk & Party Menu',
    dbPath: 'menus/party',
    catalogPath: 'section_catalogs/party',
    cardId: 'dash-card-party',
    badgeId: 'dash-badge-party'
  },
  preserved: {
    key: 'preserved',
    icon: '🫙',
    label: 'Preserved Food and Condiments',
    defaultDesc: 'Homemade pickles, chutneys & spreads',
    headerTitle: 'Preserved & Condiments',
    sectionTitle: 'Preserved Food & Condiments',
    dbPath: 'menus/preserved',
    catalogPath: 'section_catalogs/preserved',
    cardId: 'dash-card-preserved',
    badgeId: 'dash-badge-preserved',
    isWeightBased: true
  },
  bakery: {
    key: 'bakery',
    icon: '🥐',
    label: 'Bakery Products',
    defaultDesc: 'Fresh cakes, cupcakes & baked treats',
    headerTitle: 'Bakery Products',
    sectionTitle: 'Fresh Bakery Menu',
    dbPath: 'menus/bakery',
    catalogPath: 'section_catalogs/bakery',
    cardId: 'dash-card-bakery',
    badgeId: 'dash-badge-bakery'
  }
};

const DEFAULT_FESTIVE_ITEMS = [
  { id: 'fest-001', category: '', name: 'Tutty-Fruity Cup', price: 18 },
  { id: 'fest-002', category: '', name: 'Chocolate Cup Cake', price: 22 },
  { id: 'fest-003', category: '', name: 'Choco-Lava Cup Cake', price: 38 },
  { id: 'fest-004', category: '', name: 'Fruit n Nuts Sponge Cup Cake', price: 40 },
  { id: 'fest-005', category: '', name: 'Donut', price: 28 },
  { id: 'fest-006', category: '', name: 'Croissant', price: 48 },
  { id: 'fest-007', category: '', name: 'Triangle Mini Pizza', price: 50 },
  { id: 'fest-008', category: '', name: 'Veg. Burger', price: 50 }
];

function mergeDefaultFestiveItems(remoteCatalog) {
  const remoteList = Array.isArray(remoteCatalog)
    ? remoteCatalog.filter(Boolean)
    : (remoteCatalog && typeof remoteCatalog === 'object' ? Object.values(remoteCatalog).filter(Boolean) : []);

  const deletedDefaults = sectionSettings.festive?.deletedDefaults || {};
  const merged = [...remoteList];
  const existingIds = new Set(merged.map(i => i.id));
  const existingNames = new Set(merged.map(i => (i.name || '').trim().toLowerCase()));

  DEFAULT_FESTIVE_ITEMS.forEach((defItem) => {
    if (deletedDefaults[defItem.id]) return;
    const normName = defItem.name.trim().toLowerCase();
    if (!existingIds.has(defItem.id) && !existingNames.has(normName)) {
      merged.push({ ...defItem });
    }
  });

  return merged;
}

const FESTIVE_THEMES = {
  default: {
    key: 'default',
    name: 'Classic (Default)',
    pillLabel: '',
    icon: '🎉',
    motif: '',
    bannerTitle: '',
    bannerSub: '',
    accent: '#D9534F',
    accentSoft: '#E8F5E9',
    cardBorder: '#EAEAEA',
    iconBg: '#E8F5E9',
    iconColor: '#2E7D32',
    bannerBg: '',
    bannerText: '',
    menuBg: '#F8F9FA',
    dotColor: 'rgba(217, 83, 79, 0.08)',
    btnBg: '#D9534F'
  },
  newyear: {
    key: 'newyear',
    name: 'New Year',
    pillLabel: 'New Year',
    icon: '🥂',
    motif: '✨ 🥂 🎆',
    bannerTitle: 'Happy New Year Specials',
    bannerSub: 'Celebrate the new year with freshly made treats!',
    accent: '#1E3A5F',
    accentSoft: '#EDF2FA',
    cardBorder: '#C5D5EA',
    iconBg: '#EDF2FA',
    iconColor: '#1E3A5F',
    bannerBg: 'linear-gradient(135deg, #162238 0%, #2A4370 100%)',
    bannerText: '#FFE082',
    menuBg: '#F4F7FC',
    dotColor: 'rgba(30, 58, 95, 0.09)',
    btnBg: '#1E3A5F'
  },
  sankranti: {
    key: 'sankranti',
    name: 'Makar Sankranti / Lohri',
    pillLabel: 'Sankranti & Lohri',
    icon: '🪁',
    motif: '🪁 🔥 🌾',
    bannerTitle: 'Makar Sankranti & Lohri Specials',
    bannerSub: 'Warm seasonal sweets & festive delicacies',
    accent: '#D96B00',
    accentSoft: '#FFF3E0',
    cardBorder: '#FFD180',
    iconBg: '#FFF3E0',
    iconColor: '#D96B00',
    bannerBg: 'linear-gradient(135deg, #E65100 0%, #FB8C00 100%)',
    bannerText: '#FFFFFF',
    menuBg: '#FFFBF4',
    dotColor: 'rgba(217, 107, 0, 0.10)',
    btnBg: '#D96B00'
  },
  patriotic: {
    key: 'patriotic',
    name: 'Republic / Independence Day',
    pillLabel: 'Tricolor Special',
    icon: '🇮🇳',
    motif: '🇮🇳 ✨ 🕊️',
    bannerTitle: 'Tricolor Festive Specials',
    bannerSub: 'Celebrating together with homemade flavours',
    accent: '#137333',
    accentSoft: '#EEF7F0',
    cardBorder: '#FFCC80',
    iconBg: '#FFF3E0',
    iconColor: '#E65100',
    bannerBg: 'linear-gradient(135deg, #E67E22 0%, #1E8449 100%)',
    bannerText: '#FFFFFF',
    menuBg: '#F9FCF9',
    dotColor: 'rgba(19, 115, 51, 0.09)',
    btnBg: '#137333'
  },
  holi: {
    key: 'holi',
    name: 'Holi',
    pillLabel: 'Holi Special',
    icon: '🎨',
    motif: '🎨 🌈 ✨',
    bannerTitle: 'Happy Holi Specials',
    bannerSub: 'Gujiya, chaat & colourful festive favourites',
    accent: '#C2185B',
    accentSoft: '#FCE4EC',
    cardBorder: '#F48FB1',
    iconBg: '#FCE4EC',
    iconColor: '#C2185B',
    bannerBg: 'linear-gradient(135deg, #D81B60 0%, #8E24AA 55%, #00ACC1 100%)',
    bannerText: '#FFFFFF',
    menuBg: '#FFF8FB',
    dotColor: 'rgba(194, 24, 91, 0.09)',
    btnBg: '#C2185B'
  },
  navratri: {
    key: 'navratri',
    name: 'Navratri / Durga Puja',
    pillLabel: 'Navratri Special',
    icon: '🔱',
    motif: '🔱 🌺 🪔',
    bannerTitle: 'Shubh Navratri & Puja Specials',
    bannerSub: 'Pure satvik, falahaar & festive bhog',
    accent: '#B71C1C',
    accentSoft: '#FFEBEE',
    cardBorder: '#EF9A9A',
    iconBg: '#FFEBEE',
    iconColor: '#B71C1C',
    bannerBg: 'linear-gradient(135deg, #B71C1C 0%, #E65100 100%)',
    bannerText: '#FFF8E1',
    menuBg: '#FFF9F7',
    dotColor: 'rgba(183, 28, 28, 0.09)',
    btnBg: '#B71C1C'
  },
  eid: {
    key: 'eid',
    name: 'Eid',
    pillLabel: 'Eid Mubarak',
    icon: '🌙',
    motif: '🌙 ⭐ ✨',
    bannerTitle: 'Eid Mubarak Specials',
    bannerSub: 'Royal feasts, kebabs & sweet celebrations',
    accent: '#0F5C45',
    accentSoft: '#E8F5F0',
    cardBorder: '#A7D7C5',
    iconBg: '#E8F5F0',
    iconColor: '#0F5C45',
    bannerBg: 'linear-gradient(135deg, #0D3B2E 0%, #1B6E55 100%)',
    bannerText: '#FFE082',
    menuBg: '#F4FAF7',
    dotColor: 'rgba(15, 92, 69, 0.09)',
    btnBg: '#0F5C45'
  },
  rakhi: {
    key: 'rakhi',
    name: 'Raksha Bandhan',
    pillLabel: 'Rakhi Special',
    icon: '🧵',
    motif: '🧵 🎁 🍬',
    bannerTitle: 'Happy Raksha Bandhan Specials',
    bannerSub: 'Homemade sweets & festive gift treats',
    accent: '#AD1457',
    accentSoft: '#FCE4EC',
    cardBorder: '#F48FB1',
    iconBg: '#FCE4EC',
    iconColor: '#AD1457',
    bannerBg: 'linear-gradient(135deg, #C2185B 0%, #EF6C00 100%)',
    bannerText: '#FFFFFF',
    menuBg: '#FFF8FA',
    dotColor: 'rgba(173, 20, 87, 0.09)',
    btnBg: '#AD1457'
  },
  janmashtami: {
    key: 'janmashtami',
    name: 'Janmashtami',
    pillLabel: 'Janmashtami',
    icon: '🦚',
    motif: '🦚 ✨ 🪈',
    bannerTitle: 'Happy Janmashtami Specials',
    bannerSub: 'Traditional prasad, sweets & vrat treats',
    accent: '#00695C',
    accentSoft: '#E0F2F1',
    cardBorder: '#80CBC4',
    iconBg: '#E0F2F1',
    iconColor: '#00695C',
    bannerBg: 'linear-gradient(135deg, #00695C 0%, #1565C0 100%)',
    bannerText: '#FFF59D',
    menuBg: '#F4FBFA',
    dotColor: 'rgba(0, 105, 92, 0.09)',
    btnBg: '#00695C'
  },
  ganesh: {
    key: 'ganesh',
    name: 'Ganesh Chaturthi',
    pillLabel: 'Ganesh Chaturthi',
    icon: '🪔',
    motif: '🪔 🌼 🍬',
    bannerTitle: 'Ganesh Chaturthi Specials',
    bannerSub: 'Fresh modaks, laddus & auspicious treats',
    accent: '#D84315',
    accentSoft: '#FFF3E0',
    cardBorder: '#FFCC80',
    iconBg: '#FFF3E0',
    iconColor: '#D84315',
    bannerBg: 'linear-gradient(135deg, #D84315 0%, #F57C00 100%)',
    bannerText: '#FFFFFF',
    menuBg: '#FFFBF5',
    dotColor: 'rgba(216, 67, 21, 0.09)',
    btnBg: '#D84315'
  },
  diwali: {
    key: 'diwali',
    name: 'Diwali',
    pillLabel: 'Diwali Special',
    icon: '🪔',
    motif: '🪔 ✨ 🎇',
    bannerTitle: 'Shubh Deepavali Specials',
    bannerSub: 'Handcrafted mithai, namkeen & festive hampers',
    accent: '#8E244D',
    accentSoft: '#FDF1F5',
    cardBorder: '#F2C97D',
    iconBg: '#FFF8E1',
    iconColor: '#C65D00',
    bannerBg: 'linear-gradient(135deg, #4A1230 0%, #8E244D 58%, #C65D00 100%)',
    bannerText: '#FFE082',
    menuBg: '#FFFBF5',
    dotColor: 'rgba(198, 93, 0, 0.10)',
    btnBg: '#8E244D'
  },
  christmas: {
    key: 'christmas',
    name: 'Christmas',
    pillLabel: 'Christmas Special',
    icon: '🎄',
    motif: '🎄 ❄️ 🎁',
    bannerTitle: 'Merry Christmas Specials',
    bannerSub: 'Freshly baked cakes, treats & holiday cheer',
    accent: '#1B5E20',
    accentSoft: '#E8F5E9',
    cardBorder: '#A5D6A7',
    iconBg: '#E8F5E9',
    iconColor: '#1B5E20',
    bannerBg: 'linear-gradient(135deg, #B71C1C 0%, #1B5E20 100%)',
    bannerText: '#FFFFFF',
    menuBg: '#F6FBF7',
    dotColor: 'rgba(27, 94, 32, 0.09)',
    btnBg: '#B71C1C'
  },
  valentine: {
    key: 'valentine',
    name: "Valentine's / Special Day",
    pillLabel: 'Special Day',
    icon: '❤️',
    motif: '❤️ ✨ 🧁',
    bannerTitle: 'Special Day Treats',
    bannerSub: 'Sweet surprises & celebratory delights',
    accent: '#C2185B',
    accentSoft: '#FCE4EC',
    cardBorder: '#F48FB1',
    iconBg: '#FCE4EC',
    iconColor: '#C2185B',
    bannerBg: 'linear-gradient(135deg, #AD1457 0%, #E91E63 100%)',
    bannerText: '#FFFFFF',
    menuBg: '#FFF7FA',
    dotColor: 'rgba(194, 24, 91, 0.09)',
    btnBg: '#C2185B'
  }
};

const DROPDOWN_WEIGHT_STEPS_GRAMS = [
  100, 150, 200, 250, 300, 350, 400, 450, 500,
  550, 600, 650, 700, 750, 800, 850, 900, 950, 1000
];

const MAX_STEPPER_WEIGHT_GRAMS = 2500;

function formatWeightLabel(grams) {
  if (!grams || grams <= 0) return '0';
  if (grams >= 1000) {
    return `${Number((grams / 1000).toFixed(2))}kg`;
  }
  return `${grams}gm`;
}

function calculateWeightPrice(perKgPrice, grams) {
  if (!grams || grams <= 0) return 0;
  return Number(((perKgPrice * grams) / 1000).toFixed(2));
}

let activeCustomerMenuKey = 'daily';
let activeKitchenMenuKey = 'daily';
const menuSnapshotsByKey = {
  daily: null,
  festive: null,
  party: null,
  preserved: null,
  bakery: null
};

const sectionCatalogsByKey = {
  festive: [...DEFAULT_FESTIVE_ITEMS],
  party: [],
  preserved: [],
  bakery: []
};

let sectionSettings = {};

function isSectionEnabled(menuKey) {
  const s = sectionSettings[menuKey];
  return !(s && s.enabled === false);
}

function getSectionLabel(menuKey) {
  const cfg = MENU_CONFIGS[menuKey] || MENU_CONFIGS.daily;
  const custom = sectionSettings[menuKey]?.customName;
  return (custom && custom.trim()) ? custom.trim() : cfg.label;
}

function getSectionDesc(menuKey) {
  const cfg = MENU_CONFIGS[menuKey] || MENU_CONFIGS.daily;
  const custom = sectionSettings[menuKey]?.customDesc;
  return (custom && custom.trim()) ? custom.trim() : cfg.defaultDesc;
}

function getFestiveTheme() {
  const themeKey = sectionSettings.festive?.theme || 'default';
  return FESTIVE_THEMES[themeKey] || FESTIVE_THEMES.default;
}

function loadSectionSettings() {
  if (!db) return;
  db.ref('section_settings').on('value', (snap) => {
    sectionSettings = snap.val() || {};
    applySectionSettingsToUI();
  });
}

function applySectionSettingsToUI() {
  const festiveTheme = getFestiveTheme();

  Object.keys(MENU_CONFIGS).forEach((menuKey) => {
    const cfg = MENU_CONFIGS[menuKey];
    const enabled = isSectionEnabled(menuKey);
    const label = getSectionLabel(menuKey);
    const desc = getSectionDesc(menuKey);

    const custCard = document.getElementById(cfg.cardId);
    if (custCard) {
      const titleEl = custCard.querySelector('.dash-text h3');
      const descEl = custCard.querySelector('.dash-text p');
      const iconEl = custCard.querySelector('.dash-icon');
      const arrowEl = custCard.querySelector('.dash-arrow');
      const statusPill = document.getElementById(`cust-disabled-pill-${menuKey}`);

      if (titleEl) titleEl.textContent = label;
      if (descEl) descEl.textContent = desc;

      if (enabled) {
        custCard.classList.remove('section-disabled');
        if (statusPill) statusPill.style.display = 'none';
      } else {
        custCard.classList.add('section-disabled');
        if (statusPill) statusPill.style.display = 'inline-block';
      }

      if (menuKey === 'festive') {
        const themePill = document.getElementById('festive-card-theme-pill');
        if (festiveTheme.key !== 'default' && enabled) {
          custCard.classList.add('festive-card-accented');
          custCard.style.background = '#FFFFFF';
          custCard.style.borderColor = festiveTheme.cardBorder;
          custCard.style.borderLeft = `6px solid ${festiveTheme.accent}`;
          custCard.style.boxShadow = '0 5px 14px rgba(0, 0, 0, 0.06)';
          if (iconEl) {
            iconEl.textContent = festiveTheme.icon;
            iconEl.style.background = festiveTheme.iconBg;
            iconEl.style.color = festiveTheme.iconColor;
          }
          if (arrowEl) {
            arrowEl.style.color = festiveTheme.accent;
          }
          if (themePill) {
            themePill.textContent = `${festiveTheme.icon} ${festiveTheme.pillLabel}`;
            themePill.style.background = festiveTheme.accentSoft;
            themePill.style.color = festiveTheme.accent;
            themePill.style.borderColor = festiveTheme.cardBorder;
            themePill.style.display = 'inline-flex';
          }
        } else {
          custCard.classList.remove('festive-card-accented');
          custCard.style.background = '';
          custCard.style.borderColor = '';
          custCard.style.borderLeft = '';
          custCard.style.boxShadow = '';
          if (iconEl) {
            iconEl.textContent = cfg.icon;
            iconEl.style.background = '#E8F5E9';
            iconEl.style.color = '#2E7D32';
          }
          if (arrowEl) {
            arrowEl.style.color = '';
          }
          if (themePill) {
            themePill.style.display = 'none';
          }
        }
      }
    }

    const kitchenCard = document.getElementById(`kitchen-card-${menuKey}`);
    if (kitchenCard) {
      const kTitleEl = kitchenCard.querySelector('.dash-text h3');
      const kDescEl = kitchenCard.querySelector('.dash-text p');
      const kToggleBtn = document.getElementById(`kitchen-toggle-btn-${menuKey}`);
      const kIconEl = kitchenCard.querySelector('.dash-icon');

      if (kTitleEl) kTitleEl.textContent = label;
      if (kDescEl) kDescEl.textContent = desc;

      if (enabled) {
        kitchenCard.classList.remove('kitchen-card-disabled');
        if (kToggleBtn) {
          kToggleBtn.className = 'btn-section-ctrl btn-section-active';
          kToggleBtn.textContent = '🟢 Active';
        }
      } else {
        kitchenCard.classList.add('kitchen-card-disabled');
        if (kToggleBtn) {
          kToggleBtn.className = 'btn-section-ctrl btn-section-disabled';
          kToggleBtn.textContent = '🔴 Disabled';
        }
      }

      if (menuKey === 'festive') {
        const themeBtn = document.getElementById('kitchen-festive-theme-btn');
        if (themeBtn) {
          themeBtn.textContent = festiveTheme.key === 'default'
            ? '🎨 Theme'
            : `🎨 ${festiveTheme.name}`;
        }
        if (kIconEl) {
          kIconEl.textContent = festiveTheme.icon;
          kIconEl.style.background = festiveTheme.iconBg;
          kIconEl.style.color = festiveTheme.iconColor;
        }
      }
    }

    updateDashboardMenuHighlight(menuKey);
  });

  if (!isKitchenMode && currentAppView === 'live-menu') {
    const activeLabel = getSectionLabel(activeCustomerMenuKey);
    document.getElementById('main-app-title-text').textContent = activeLabel;
    const sectionTitleEl = document.getElementById('customer-menu-section-title');
    if (sectionTitleEl) sectionTitleEl.textContent = activeLabel;
    applyFestiveMenuDecoration(activeCustomerMenuKey);
    renderCustomerMenuFromSnapshot(menuSnapshotsByKey[activeCustomerMenuKey]);
  }

  if (isKitchenMode) {
    const kSectionTitle = document.getElementById('kitchen-section-title');
    if (kSectionTitle) {
      kSectionTitle.textContent = `Kitchen Console - ${getSectionLabel(activeKitchenMenuKey)}`;
    }
    if (activeKitchenMenuKey === 'festive') {
      renderKitchenMenu();
    }
    renderKitchenOrdersAccordion();
  }
}

function applyFestiveMenuDecoration(menuKey) {
  const customerView = document.getElementById('customer-view');
  const banner = document.getElementById('festive-theme-banner');
  const upperHalf = document.getElementById('customer-upper-half');
  const sectionTitleEl = document.getElementById('customer-menu-section-title');
  if (!customerView || !banner || !upperHalf) return;

  if (menuKey === 'festive' && isSectionEnabled('festive')) {
    const theme = getFestiveTheme();
    if (theme.key !== 'default') {
      customerView.classList.add('festive-themed-active');
      customerView.style.setProperty('--festive-accent', theme.accent);
      customerView.style.setProperty('--festive-accent-soft', theme.accentSoft);
      customerView.style.setProperty('--festive-card-border', theme.cardBorder);
      customerView.style.setProperty('--festive-btn-bg', theme.btnBg);
      customerView.style.setProperty('--festive-dot', theme.dotColor);

      banner.style.display = 'block';
      banner.style.background = theme.bannerBg;
      banner.style.color = theme.bannerText;
      banner.innerHTML = `
        <div class="festive-banner-motif">${theme.motif}</div>
        <div class="festive-banner-title">${theme.bannerTitle}</div>
        <div class="festive-banner-sub">${theme.bannerSub}</div>
      `;

      upperHalf.style.backgroundColor = theme.menuBg;
      if (sectionTitleEl) {
        sectionTitleEl.innerHTML = `<span style="margin-right:6px;">${theme.icon}</span>${getSectionLabel('festive')}`;
      }
      requestAnimationFrame(updateCustomMenuScrollbar);
      return;
    }
  }

  customerView.classList.remove('festive-themed-active');
  customerView.style.removeProperty('--festive-accent');
  customerView.style.removeProperty('--festive-accent-soft');
  customerView.style.removeProperty('--festive-card-border');
  customerView.style.removeProperty('--festive-btn-bg');
  customerView.style.removeProperty('--festive-dot');

  banner.style.display = 'none';
  banner.innerHTML = '';
  upperHalf.style.backgroundColor = '';
  if (sectionTitleEl) {
    sectionTitleEl.textContent = getSectionLabel(menuKey);
  }
  requestAnimationFrame(updateCustomMenuScrollbar);
}

function toggleSectionEnabled(menuKey) {
  if (!db) return alert("Database connection is not ready.");
  const currentlyEnabled = isSectionEnabled(menuKey);
  const nextEnabled = !currentlyEnabled;
  const label = getSectionLabel(menuKey);

  const actionWord = nextEnabled ? 'enable' : 'disable';
  if (!confirm(`Are you sure you want to ${actionWord} "${label}" for customers?`)) return;

  db.ref(`section_settings/${menuKey}/enabled`).set(nextEnabled)
    .catch((err) => console.error("Error toggling section:", err));
}

function openRenameSectionModal(menuKey) {
  const cfg = MENU_CONFIGS[menuKey];
  if (!cfg) return;

  document.getElementById('rename-section-key').value = menuKey;
  document.getElementById('rename-section-name-input').value = getSectionLabel(menuKey);
  document.getElementById('rename-section-desc-input').value = getSectionDesc(menuKey);
  document.getElementById('rename-section-modal').style.display = 'flex';
}

function closeRenameSectionModal() {
  document.getElementById('rename-section-modal').style.display = 'none';
}

function saveRenamedSection() {
  if (!db) return alert("Database connection is not ready.");
  const menuKey = document.getElementById('rename-section-key').value;
  const newName = document.getElementById('rename-section-name-input').value.trim();
  const newDesc = document.getElementById('rename-section-desc-input').value.trim();

  if (!newName) {
    alert("Please enter a valid section name.");
    return;
  }

  db.ref(`section_settings/${menuKey}`).update({
    customName: newName,
    customDesc: newDesc
  }).then(() => {
    closeRenameSectionModal();
  }).catch((err) => console.error("Error renaming section:", err));
}

function resetSectionNameToDefault() {
  if (!db) return;
  const menuKey = document.getElementById('rename-section-key').value;
  const cfg = MENU_CONFIGS[menuKey];
  if (!cfg) return;

  db.ref(`section_settings/${menuKey}`).update({
    customName: null,
    customDesc: null
  }).then(() => {
    closeRenameSectionModal();
  }).catch((err) => console.error("Error resetting section name:", err));
}

function openFestiveThemeModal() {
  const listContainer = document.getElementById('festive-theme-options-list');
  if (!listContainer) return;

  const activeThemeKey = getFestiveTheme().key;
  listContainer.innerHTML = '';

  Object.values(FESTIVE_THEMES).forEach((theme) => {
    const isSelected = (theme.key === activeThemeKey);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `theme-option-btn${isSelected ? ' is-selected' : ''}`;
    btn.onclick = () => selectFestiveTheme(theme.key);

    const swatchBg = theme.key === 'default' ? '#E8F5E9' : theme.bannerBg;
    btn.innerHTML = `
      <span class="theme-option-swatch" style="background: ${swatchBg};">${theme.icon}</span>
      <span class="theme-option-name">${theme.name}</span>
      ${isSelected ? '<span class="theme-selected-check">✓</span>' : ''}
    `;
    listContainer.appendChild(btn);
  });

  document.getElementById('festive-theme-modal').style.display = 'flex';
}

function closeFestiveThemeModal() {
  document.getElementById('festive-theme-modal').style.display = 'none';
}

function selectFestiveTheme(themeKey) {
  if (!db) return alert("Database connection is not ready.");
  if (!FESTIVE_THEMES[themeKey]) return;

  db.ref('section_settings/festive/theme').set(themeKey)
    .then(() => {
      closeFestiveThemeModal();
    })
    .catch((err) => console.error("Error saving festive theme:", err));
}

function getCatalogForMenu(menuKey) {
  if (menuKey === 'daily') return activeMenuItems;
  if (menuKey === 'festive') return mergeDefaultFestiveItems(sectionCatalogsByKey.festive);
  return sectionCatalogsByKey[menuKey] || [];
}

function getSeenMenuItemIds(menuKey) {
  try {
    return JSON.parse(localStorage.getItem(`fp_seen_items_${menuKey}`) || '[]');
  } catch (e) {
    return [];
  }
}

function markMenuItemsAsSeen(menuKey) {
  const snapshot = menuSnapshotsByKey[menuKey];
  const currentIds = snapshot ? Object.keys(snapshot) : [];
  localStorage.setItem(`fp_seen_items_${menuKey}`, JSON.stringify(currentIds));
  updateDashboardMenuHighlight(menuKey);
}

function updateDashboardMenuHighlight(menuKey) {
  const cfg = MENU_CONFIGS[menuKey];
  if (!cfg) return;

  const card = document.getElementById(cfg.cardId);
  if (!card) return;

  if (!isSectionEnabled(menuKey)) {
    card.classList.remove('has-new-items');
    return;
  }

  const snapshot = menuSnapshotsByKey[menuKey];
  const currentIds = snapshot ? Object.keys(snapshot) : [];

  if (currentIds.length === 0) {
    card.classList.remove('has-new-items');
    return;
  }

  const seenIds = getSeenMenuItemIds(menuKey);
  const newItemIds = currentIds.filter(id => !seenIds.includes(id));

  if (newItemIds.length > 0) {
    card.classList.add('has-new-items');
  } else {
    card.classList.remove('has-new-items');
  }
}

// ==========================================================================
// 1C. ALWAYS-VISIBLE CUSTOM MENU SCROLLBAR WITH UP & DOWN ARROWS
// ==========================================================================
function updateCustomMenuScrollbar() {
  const scrollEl = document.getElementById('customer-menu-scroll-area');
  const rail = document.getElementById('menu-custom-scrollbar');
  const track = document.getElementById('menu-scroll-track');
  const thumb = document.getElementById('menu-scroll-thumb');
  const upBtn = document.getElementById('menu-scroll-up-btn');
  const downBtn = document.getElementById('menu-scroll-down-btn');

  if (!scrollEl || !rail || !track || !thumb) return;

  const clientH = scrollEl.clientHeight;
  const scrollH = scrollEl.scrollHeight;

  if (scrollH > clientH + 2) {
    rail.style.display = 'flex';
    const trackH = track.clientHeight;
    if (trackH <= 0) return;

    const thumbH = Math.max(28, (clientH / scrollH) * trackH);
    const maxScroll = scrollH - clientH;
    const scrollRatio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollEl.scrollTop / maxScroll)) : 0;
    const maxThumbTop = Math.max(0, trackH - thumbH);

    thumb.style.height = `${thumbH}px`;
    thumb.style.transform = `translateY(${scrollRatio * maxThumbTop}px)`;

    if (upBtn) upBtn.disabled = (scrollEl.scrollTop <= 1);
    if (downBtn) downBtn.disabled = (scrollEl.scrollTop >= maxScroll - 1);
  } else {
    rail.style.display = 'none';
  }
}

function scrollCustomerMenu(deltaY) {
  const scrollEl = document.getElementById('customer-menu-scroll-area');
  if (!scrollEl) return;
  scrollEl.scrollBy({ top: deltaY, behavior: 'smooth' });
}

function initCustomMenuScrollbar() {
  const scrollEl = document.getElementById('customer-menu-scroll-area');
  const track = document.getElementById('menu-scroll-track');
  const thumb = document.getElementById('menu-scroll-thumb');
  if (!scrollEl || !track || !thumb) return;

  scrollEl.addEventListener('scroll', updateCustomMenuScrollbar, { passive: true });
  window.addEventListener('resize', updateCustomMenuScrollbar);

  let isDragging = false;
  let dragStartY = 0;
  let dragStartScrollTop = 0;

  const startDrag = (clientY) => {
    isDragging = true;
    dragStartY = clientY;
    dragStartScrollTop = scrollEl.scrollTop;
    thumb.classList.add('is-dragging');
  };

  const moveDrag = (clientY) => {
    if (!isDragging) return;
    const trackH = track.clientHeight;
    const thumbH = thumb.offsetHeight;
    const maxThumbTop = Math.max(1, trackH - thumbH);
    const maxScroll = Math.max(0, scrollEl.scrollHeight - scrollEl.clientHeight);
    const deltaY = clientY - dragStartY;
    scrollEl.scrollTop = dragStartScrollTop + (deltaY / maxThumbTop) * maxScroll;
  };

  const endDrag = () => {
    if (!isDragging) return;
    isDragging = false;
    thumb.classList.remove('is-dragging');
  };

  thumb.addEventListener('touchstart', (e) => {
    if (e.touches.length > 0) {
      e.preventDefault();
      startDrag(e.touches[0].clientY);
    }
  }, { passive: false });

  window.addEventListener('touchmove', (e) => {
    if (isDragging && e.touches.length > 0) {
      e.preventDefault();
      moveDrag(e.touches[0].clientY);
    }
  }, { passive: false });

  window.addEventListener('touchend', endDrag);

  thumb.addEventListener('mousedown', (e) => {
    e.preventDefault();
    startDrag(e.clientY);
  });

  window.addEventListener('mousemove', (e) => {
    if (isDragging) moveDrag(e.clientY);
  });

  window.addEventListener('mouseup', endDrag);

  track.addEventListener('click', (e) => {
    if (e.target === thumb) return;
    const rect = track.getBoundingClientRect();
    const clickRatio = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    const maxScroll = Math.max(0, scrollEl.scrollHeight - scrollEl.clientHeight);
    scrollEl.scrollTo({ top: clickRatio * maxScroll, behavior: 'smooth' });
  });
}

// ==========================================================================
// 2. SPLASH AUTH & LOADING SCREEN (ADS TEMPORARILY COMMENTED OUT)
// ==========================================================================
function executeAppLogin() {
  warmUpPushServer();

  const loginBtn = document.getElementById('splash-login-btn');
  const loaderBox = document.getElementById('splash-loader-box');
  const headerBox = document.getElementById('splash-header-box');
  const splash = document.getElementById('app-splash-screen');

  if (loginBtn) loginBtn.style.display = 'none';
  if (headerBox) headerBox.style.display = 'none';
  if (loaderBox) loaderBox.style.display = 'flex';

  if (splash) {
    splash.style.setProperty('background', '#FFFFFF', 'important');
    splash.style.setProperty('opacity', '1', 'important');
  }

  let appRevealed = false;

  const enterApp = () => {
    if (appRevealed) return;
    appRevealed = true;

    /* --- ADS PAUSED: UNCOMMENT WHEN RE-ENABLING ADS ---
    purgeAllAds();
    let purgeCount = 0;
    const purgeInterval = setInterval(() => {
      purgeAllAds();
      purgeCount++;
      if (purgeCount > 20) clearInterval(purgeInterval);
    }, 100);
    --- */

    if (splash) {
      splash.classList.add('fade-out');
      setTimeout(() => {
        splash.style.display = 'none';
        checkAppOnboarding();
        showDashboard();
      }, 400);
    }
  };

  // Fake loading screen for 4 seconds while ads are paused
  setTimeout(enterApp, 4000);

  /* --- ADS PAUSED: UNCOMMENT THIS BLOCK TO RE-ENABLE MONETAG VIGNETTE ADS ---
  let adDetected = false;

  const stripAdOverlays = () => {
    Array.from(document.body.children).forEach(child => {
      if (!DOM_SAFE_IDS.includes(child.id) && child.tagName === 'DIV') {
        const st = window.getComputedStyle(child);
        if (st.position === 'fixed' || st.position === 'absolute') {
          child.style.setProperty('backdrop-filter', 'none', 'important');
          child.style.setProperty('-webkit-backdrop-filter', 'none', 'important');
          if (st.backgroundColor && st.backgroundColor !== 'rgba(0, 0, 0, 0)' && st.backgroundColor !== 'transparent') {
            child.style.setProperty('background', 'transparent', 'important');
            child.style.setProperty('background-color', 'transparent', 'important');
          }
        }
      }
    });
  };

  const purgeAllAds = () => {
    Array.from(document.body.children).forEach(child => {
      if (!DOM_SAFE_IDS.includes(child.id) && child.tagName !== 'SCRIPT' && child.tagName !== 'STYLE') {
        child.remove();
      }
    });
    Array.from(document.documentElement.children).forEach(child => {
      if (child.tagName !== 'HEAD' && child.tagName !== 'BODY') {
        child.remove();
      }
    });
  };

  const trackerInterval = setInterval(() => {
    stripAdOverlays();

    if (adDetected) return;

    const checkNodes = (parent) => {
      Array.from(parent.children).forEach(child => {
        if (!DOM_SAFE_IDS.includes(child.id) && child.tagName === 'DIV') {
          const st = window.getComputedStyle(child);
          if ((st.position === 'fixed' || st.position === 'absolute') && parseInt(st.zIndex || 0) > 9000) {
            adDetected = true;
          }
        }
      });
    };

    checkNodes(document.body);
    checkNodes(document.documentElement);

    if (adDetected) {
      clearInterval(trackerInterval);
      setTimeout(enterApp, 3500);
    }
  }, 100);

  const inlineVignette = document.createElement('script');
  inlineVignette.id = 'monetag-vignette-live-login';
  inlineVignette.innerHTML = `(function(s){s.dataset.zone='12066248',s.src='https://n6wxm.com/vignette.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))`;
  document.body.appendChild(inlineVignette);

  setTimeout(() => {
    if (!adDetected) {
      clearInterval(trackerInterval);
      enterApp();
    }
  }, 8000);
  --- END ADS BLOCK --- */
}

// ==========================================================================
// 2B. CUSTOMER DASHBOARD, MENU & ORDER HISTORY ROUTING ENGINE
// ==========================================================================
function syncCustomerHeaderOrdersBtn() {
  const ordersBtn = document.getElementById('header-customer-orders-btn');
  if (!ordersBtn) return;

  if (!isKitchenMode && (currentAppView === 'dashboard' || currentAppView === 'live-menu')) {
    ordersBtn.style.display = 'inline-flex';
  } else {
    ordersBtn.style.display = 'none';
  }
}

function showDashboard(pushToHistory = true) {
  currentAppView = 'dashboard';
  previousCustomerView = 'dashboard';
  
  document.getElementById('customer-view').style.display = 'none';
  document.getElementById('customer-orders-view').style.display = 'none';
  document.getElementById('kitchen-dashboard-view').style.display = 'none';
  document.getElementById('kitchen-view').style.display = 'none';
  document.getElementById('home-dashboard-view').style.display = 'flex';
  
  document.getElementById('header-back-btn').style.display = 'none';
  document.getElementById('main-app-title-text').textContent = 'Foodies Point';
  syncCustomerHeaderOrdersBtn();

  applySectionSettingsToUI();

  if (pushToHistory) history.pushState({ page: 'dashboard' }, '', '#dashboard');
}

function openMenuCategory(menuKey = 'daily', pushToHistory = true) {
  const cfg = MENU_CONFIGS[menuKey] || MENU_CONFIGS.daily;

  if (!isSectionEnabled(cfg.key)) {
    return;
  }

  activeCustomerMenuKey = cfg.key;
  currentAppView = 'live-menu';
  previousCustomerView = 'live-menu';

  markMenuItemsAsSeen(cfg.key);

  document.getElementById('home-dashboard-view').style.display = 'none';
  document.getElementById('customer-orders-view').style.display = 'none';
  document.getElementById('kitchen-dashboard-view').style.display = 'none';
  document.getElementById('kitchen-view').style.display = 'none';
  document.getElementById('customer-view').style.display = 'flex';
  
  const activeLabel = getSectionLabel(cfg.key);
  document.getElementById('header-back-btn').style.display = 'inline-flex';
  document.getElementById('main-app-title-text').textContent = activeLabel;
  syncCustomerHeaderOrdersBtn();

  const sectionTitleEl = document.getElementById('customer-menu-section-title');
  if (sectionTitleEl) sectionTitleEl.textContent = activeLabel;

  const scrollEl = document.getElementById('customer-menu-scroll-area');
  if (scrollEl) scrollEl.scrollTop = 0;

  applyFestiveMenuDecoration(cfg.key);
  renderCustomerMenuFromSnapshot(menuSnapshotsByKey[cfg.key]);

  if (pushToHistory) history.pushState({ page: 'live-menu', menuKey: cfg.key }, '', `#menu-${cfg.key}`);
}

function openCustomerOrdersPage(pushToHistory = true) {
  if (isKitchenMode) return;

  if (currentAppView === 'live-menu' || currentAppView === 'dashboard') {
    previousCustomerView = currentAppView;
  }
  currentAppView = 'customer-orders';

  document.getElementById('home-dashboard-view').style.display = 'none';
  document.getElementById('customer-view').style.display = 'none';
  document.getElementById('kitchen-dashboard-view').style.display = 'none';
  document.getElementById('kitchen-view').style.display = 'none';
  document.getElementById('customer-orders-view').style.display = 'flex';

  document.getElementById('header-back-btn').style.display = 'inline-flex';
  document.getElementById('main-app-title-text').textContent = 'My Orders';
  syncCustomerHeaderOrdersBtn();

  renderCustomerOrderHistory();

  if (pushToHistory) {
    history.pushState(
      { page: 'customer-orders', from: previousCustomerView, menuKey: activeCustomerMenuKey },
      '',
      '#orders'
    );
  }
}

function openLiveMenu(pushToHistory = true) {
  openMenuCategory('daily', pushToHistory);
}

function openFestiveSpecial() {
  openMenuCategory('festive', true);
}

function openPreservedFoods() {
  openMenuCategory('preserved', true);
}

function openBakeryProducts() {
  openMenuCategory('bakery', true);
}

// ==========================================================================
// 3. SECRET SLIDE-TO-UNLOCK TITLE ENGINE
// ==========================================================================
function initSecretTitleSlider() {
  const titleElement = document.getElementById('main-app-title');
  let startX = 0;
  let currentX = 0;

  titleElement.addEventListener('touchstart', (e) => {
    if (isKitchenMode) return;
    startX = e.touches[0].clientX;
    titleElement.style.transition = 'none';
  }, { passive: true });

  titleElement.addEventListener('touchmove', (e) => {
    if (isKitchenMode) return;
    const deltaX = e.touches[0].clientX - startX;
    
    if (deltaX > 0) {
      currentX = Math.min(deltaX, 85);
      titleElement.style.transform = `translateX(calc(-50% + ${currentX}px))`;
    }
  }, { passive: true });

  titleElement.addEventListener('touchend', () => {
    if (isKitchenMode) return;
    
    if (currentX >= 75) {
      openKitchenPINModal();
    }
    
    titleElement.style.transition = 'transform 0.35s cubic-bezier(0.25, 1, 0.5, 1)';
    titleElement.style.transform = `translateX(-50%)`;
    currentX = 0;
  });
}

// ==========================================================================
// 4. TIME-BOUND OPERATING WINDOW & 6:00 PM AUTOMATIC RESET (DAILY MENU ONLY)
// ==========================================================================
function isDuringBreakWindow() {
  const now = new Date();
  const hour = now.getHours();
  return (hour >= 18 && hour < 21);
}

function checkDaily6PMReset() {
  const now = new Date();
  const hour = now.getHours();
  const todayStr = now.toDateString();
  const lastResetDate = localStorage.getItem('fp_last_reset_date');

  if (hour >= 18 && hour < 21 && lastResetDate !== todayStr) {
    localStorage.setItem('fp_last_reset_date', todayStr);
    menuSnapshotsByKey.daily = null;

    if (activeKitchenMenuKey === 'daily') {
      kitchenCheckedState = {};
    }

    if (db) {
      db.ref(MENU_CONFIGS.daily.dbPath).remove()
        .then(() => {
          console.log(`[${CURRENT_APP_VERSION}] 6:00 PM reached: Daily Live Menu cleared.`);
          if (isKitchenMode && activeKitchenMenuKey === 'daily') {
            renderKitchenMenu();
          }
        })
        .catch((err) => console.error("Error clearing daily menu at 6 PM:", err));
    } else if (isKitchenMode && activeKitchenMenuKey === 'daily') {
      renderKitchenMenu();
    }
  }
}

// ==========================================================================
// 5. MANDATORY APP ONBOARDING & FAIL-PROOF PUSH ENGINE
// ==========================================================================
function warmUpPushServer() {
  fetch(`${RENDER_BACKEND_URL}/ping`, { method: "GET", cache: "no-store" }).catch(() => {});
}

function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - base64String.length % 4) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

function checkAppOnboarding() {
  const splash = document.getElementById('app-splash-screen');
  if (splash && splash.style.display !== 'none' && !splash.classList.contains('fade-out')) return; 

  if (isKitchenMode) {
     document.getElementById('profile-modal').style.display = 'none';
     document.getElementById('notification-permission-modal').style.display = 'none';
     return;
  }

  const profileStr = localStorage.getItem('fp_customer_profile');
  if (!profileStr) {
     document.getElementById('profile-modal').style.display = 'flex';
     document.getElementById('notification-permission-modal').style.display = 'none';
     return;
  }

  if ('Notification' in window && Notification.permission === 'default') {
     document.getElementById('profile-modal').style.display = 'none';
     document.getElementById('notification-permission-modal').style.display = 'flex';
     return;
  }

  document.getElementById('profile-modal').style.display = 'none';
  document.getElementById('notification-permission-modal').style.display = 'none';
}

function saveCustomerProfile() {
  const nameInput = document.getElementById('cust-name-input');
  const mobileInput = document.getElementById('cust-mobile-input');
  
  const nameVal = nameInput ? nameInput.value.trim() : '';
  const mobileVal = mobileInput ? mobileInput.value.trim() : '';

  if (nameVal.length < 2) {
    alert("Please enter a valid Name (at least 2 characters).");
    return;
  }
  if (!/^[0-9]{10}$/.test(mobileVal)) {
    alert("Please enter a valid 10-digit Mobile Number.");
    return;
  }

  const customerProfile = { name: nameVal, mobile: mobileVal };
  localStorage.setItem('fp_customer_profile', JSON.stringify(customerProfile));
  
  if (db) {
    db.ref(`customers/${customerProfile.mobile}`).update({
      name: customerProfile.name,
      mobile: customerProfile.mobile,
      appVersion: CURRENT_APP_VERSION,
      lastSeen: firebase.database.ServerValue.TIMESTAMP
    }).catch(e => console.error(e));
  }
  
  checkAppOnboarding();
}

function updateCustomerPresence() {
  const profileStr = localStorage.getItem('fp_customer_profile');
  if (profileStr && db && !isKitchenMode) {
    const profile = JSON.parse(profileStr);
    db.ref(`customers/${profile.mobile}`).update({
      appVersion: CURRENT_APP_VERSION,
      lastSeen: firebase.database.ServerValue.TIMESTAMP
    }).catch(e => console.error("Presence update failed:", e));
  }
}

async function autoSyncPushToken() {
  if ('serviceWorker' in navigator && 'PushManager' in window && Notification.permission === 'granted') {
    try {
      const reg = await navigator.serviceWorker.ready;
      let sub = await reg.pushManager.getSubscription();
      if (!sub) {
        sub = await reg.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY)
        });
      }
      if (sub && db) {
        const subJson = sub.toJSON();
        localStorage.setItem('fp_push_sub_cached', JSON.stringify(subJson));
        
        const dbKey = btoa(subJson.endpoint).replace(/[.#$/\[\]]/g, "_");
        db.ref(`pushSubscriptions/${dbKey}`).set(subJson);
        
        const profileStr = localStorage.getItem('fp_customer_profile');
        if (profileStr) {
           const profile = JSON.parse(profileStr);
           db.ref(`customers/${profile.mobile}/pushSubscription`).set(subJson);
        }
      }
    } catch(e) {
      console.warn("Silent token auto-sync skipped:", e);
    }
  }
}

async function getLocalPushSubscription() {
  if ('serviceWorker' in navigator && 'PushManager' in window) {
    try {
      const reg = await navigator.serviceWorker.ready;
      let subscription = await reg.pushManager.getSubscription();

      if (!subscription && Notification.permission === 'granted') {
        subscription = await reg.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY)
        });
      }

      if (subscription) {
        const subJson = subscription.toJSON();
        localStorage.setItem('fp_push_sub_cached', JSON.stringify(subJson));
        return subJson;
      }
    } catch (e) {
      console.warn("Could not fetch active push sub from service worker:", e);
    }
  }
  const cached = localStorage.getItem('fp_push_sub_cached');
  return cached ? JSON.parse(cached) : null;
}

async function syncKitchenPushSubscription() {
  const sub = await getLocalPushSubscription();
  if (sub && db) {
    const dbKey = btoa(sub.endpoint).replace(/[.#$/\[\]]/g, "_");
    db.ref(`kitchenSubscriptions/${dbKey}`).set(sub);
  }
}

async function openAlertsModal() {
  if (!('Notification' in window)) {
    alert("Push notifications are not supported on this browser/device.");
    return;
  }
  if (Notification.permission === 'granted') {
    await requestPushAccess(true);
    alert("✅ Notifications are already enabled!");
  } else if (Notification.permission === 'denied') {
    alert("🚫 Notifications are blocked in your browser/phone settings. Please tap the Lock icon 🔒 in your address bar -> Permissions -> Allow.");
  } else {
    document.getElementById('notification-permission-modal').style.display = 'flex';
  }
}

async function requestPushAccess(isSilentSync = false) {
  if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
    if (!isSilentSync) alert("Push notifications are not supported on this browser.");
    return;
  }

  try {
    const permission = await Notification.requestPermission();
    
    if (!isSilentSync) {
       checkAppOnboarding();
    }

    if (permission !== 'granted') {
      if (!isSilentSync) alert("🚫 Notifications were blocked. You will not receive live order updates.");
      return;
    }

    const reg = await navigator.serviceWorker.ready;
    let subscription = await reg.pushManager.getSubscription();

    if (!subscription) {
      subscription = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY)
      });
    }

    const subJson = subscription.toJSON();
    localStorage.setItem('fp_push_sub_cached', JSON.stringify(subJson));

    const dbKey = btoa(subJson.endpoint).replace(/[.#$/\[\]]/g, "_");
    await db.ref(`pushSubscriptions/${dbKey}`).set(subJson);
    
    const profileStr = localStorage.getItem('fp_customer_profile');
    if (profileStr) {
       const profile = JSON.parse(profileStr);
       await db.ref(`customers/${profile.mobile}/pushSubscription`).set(subJson);
    }

    if (isSilentSync) {
      console.log("Push connection verified.");
    } else {
      alert("✅ Notifications enabled successfully!");
    }
  } catch (error) {
    console.error(`[Push] Error:`, error);
  }
}

async function postPushWithRetry(payloadObj, retries = 2) {
  const bodyStr = JSON.stringify(payloadObj);
  const useKeepalive = bodyStr.length < 60000;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const response = await fetch(`${RENDER_BACKEND_URL}/api/broadcast`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: bodyStr,
        keepalive: useKeepalive
      });
      if (response.ok) return await response.json();
    } catch (error) {
      if (attempt === retries) {
        console.error(`[Push] Failed after ${retries + 1} attempts:`, error);
        return null;
      }
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  }
  return null;
}

async function sendRenderPushBroadcast(title, message) {
  try {
    const snap = await db.ref('pushSubscriptions').once('value');
    const subsObj = snap.val();
    if (!subsObj) return;

    const subscriptions = Object.values(subsObj);
    const data = await postPushWithRetry({ title, message, subscriptions });

    if (data && data.expiredEndpoints && data.expiredEndpoints.length > 0) {
      data.expiredEndpoints.forEach((expiredUrl) => {
        const dbKey = btoa(expiredUrl).replace(/[.#$/\[\]]/g, "_");
        db.ref(`pushSubscriptions/${dbKey}`).remove();
      });
    }
  } catch (error) {
    console.error(`[Push] Error contacting Render push API:`, error);
  }
}

async function sendTargetedRenderPush(subscription, title, message) {
  if (!subscription || !subscription.endpoint) return;
  await postPushWithRetry({ title, message, subscriptions: [subscription] });
}

async function resolveTargetSubscription(order) {
  if (order.pushSubscription && order.pushSubscription.endpoint) {
    return order.pushSubscription;
  }
  if (order.customerMobile) {
    try {
      const snap = await db.ref(`customers/${order.customerMobile}/pushSubscription`).once('value');
      const sub = snap.val();
      if (sub && sub.endpoint) return sub;
    } catch(e) {
      console.error("Subscription fallback lookup error:", e);
    }
  }
  return null;
}

async function notifyKitchenNewOrder(orderData) {
  try {
    const snap = await db.ref('kitchenSubscriptions').once('value');
    const subsObj = snap.val();
    if (!subsObj) return;

    const subscriptions = Object.values(subsObj);
    const sectionLabel = orderData.menuLabel || 'Daily Live Menu';
    await postPushWithRetry({
      title: `New ${sectionLabel} Order! 🔔`,
      message: `${orderData.customerName} ordered ${orderData.orderType} for ${orderData.scheduledTime}`,
      subscriptions
    });
  } catch(e) {
    console.error("Failed to notify kitchen:", e);
  }
}

// ==========================================================================
// 6. SERVICE WORKER REGISTRATION (FIXED URL FOR STABLE PUSH BINDING)
// ==========================================================================
let swRegistration = null;

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js', { scope: '/' })
    .then((reg) => {
      swRegistration = reg;
      reg.update();

      if (reg.waiting) {
        reg.waiting.postMessage({ type: 'SKIP_WAITING' });
      }

      reg.addEventListener('updatefound', () => {
        const newWorker = reg.installing;
        if (newWorker) {
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              newWorker.postMessage({ type: 'SKIP_WAITING' });
            }
          });
        }
      });
    })
    .catch((err) => {
      console.error(`[SW] Registration failed:`, err);
    });
  });
}

// ==========================================================================
// 7. STANDALONE DETECTION & APP GATE ENGINE
// ==========================================================================
let deferredInstallPrompt = null;

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
});

function triggerAppInstall() {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    deferredInstallPrompt.userChoice.then((choiceResult) => {
      deferredInstallPrompt = null;
    });
  } else {
    const installBtn = document.getElementById('btn-native-install');
    if (installBtn) {
      installBtn.textContent = "See Instructions Below 👇";
      installBtn.style.background = "#EAEAEA";
      installBtn.style.color = "#333";
      installBtn.style.boxShadow = "none";
    }
    const guide = document.getElementById('install-manual-guide');
    if (guide) {
      guide.style.display = 'block';
    }
  }
}

function isStandalonePWA() {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches ||
    window.matchMedia('(display-mode: minimal-ui)').matches ||
    window.navigator.standalone === true ||
    document.referrer.includes('android-app://')
  );
}

function enforceInstallGate() {
  const installGate = document.getElementById('install-gate-overlay');
  const appContent = document.getElementById('main-app-content');
  const splashScreen = document.getElementById('app-splash-screen');

  if (isStandalonePWA()) {
    if (installGate) installGate.style.setProperty('display', 'none', 'important');
    if (appContent) appContent.style.setProperty('display', 'block', 'important');
    if (splashScreen) splashScreen.style.display = 'block';
  } else {
    if (splashScreen) splashScreen.style.display = 'none';
  }
}

// ==========================================================================
// 8. COMPLETE FOODIES POINT MENU & DYNAMIC MANAGEMENT
// ==========================================================================
const DEFAULT_MENU_ITEMS = [
  { id: 'dish-001', category: 'Rolls', name: 'Dahi Bread Roll (1 pc)', price: 15 },
  { id: 'dish-002', category: 'Rolls', name: 'Bread Roll (8 pc plate)', price: 80 },
  { id: 'dish-003', category: 'Rolls', name: 'Spring Roll', price: 25 },
  { id: 'dish-004', category: 'Rolls', name: 'Veg Kebab Roll', price: 20 },
  { id: 'dish-005', category: 'Rolls', name: 'Paneer Roll', price: 45 },
  { id: 'dish-006', category: 'Rolls', name: 'Egg Mayonnaise & Cheese Mix Roll', price: 50 },
  { id: 'dish-007', category: 'Rolls', name: 'Egg Mayonnaise Roll', price: 40 },
  { id: 'dish-008', category: 'Rolls', name: 'Egg Roll', price: 35 },
  { id: 'dish-009', category: 'Rolls', name: 'Chicken Roll', price: 55 },
  { id: 'dish-010', category: 'Rolls', name: 'Chicken Mayonnaise Roll', price: 60 },
  { id: 'dish-011', category: 'Rolls', name: 'Chicken Egg Roll', price: 70 },
  { id: 'dish-012', category: 'Rolls', name: 'Chicken Egg Mayonnaise Roll', price: 75 },
  { id: 'dish-013', category: 'Rolls', name: 'Crispy Veg. Cheese Bread Roll', price: 18 },
  { id: 'dish-014', category: 'Pakodi', name: 'Pyaaz ki Pakodi (250gm)', price: 60 },
  { id: 'dish-015', category: 'Pakodi', name: 'Paalak ki Pakodi (250gm)', price: 60 },
  { id: 'dish-016', category: 'Pakodi', name: 'Gobhi ki Pakodi (250gm)', price: 60 },
  { id: 'dish-017', category: 'Pakodi', name: 'Mirch ki Pakodi', price: 15 },
  { id: 'dish-018', category: 'Pakodi', name: 'Bread Pakoda', price: 20 },
  { id: 'dish-019', category: 'Pakodi', name: 'Egg Pakodi', price: 10 },
  { id: 'dish-020', category: 'Pakodi', name: 'Moong Daal ke Mongode (250gm)', price: 75 },
  { id: 'dish-021', category: 'Sandwich', name: 'Grilled Veg. Mayonaise Sandwich (2 pc)', price: 55 },
  { id: 'dish-022', category: 'Sandwich', name: 'Grilled Veg. Cheese Sandwich (2 pc)', price: 65 },
  { id: 'dish-023', category: 'Sandwich', name: 'Veg Sandwich', price: 18 },
  { id: 'dish-024', category: 'Snacks', name: 'Chocolate Croissant', price: 48 },
  { id: 'dish-025', category: 'Snacks', name: 'Zingy Parcel (Paneer)', price: 60 },
  { id: 'dish-026', category: 'Snacks', name: 'Pizza Puff', price: 18 },
  { id: 'dish-027', category: 'Snacks', name: 'Mini Pizza', price: 45 },
  { id: 'dish-028', category: 'Snacks', name: 'Veg Burger', price: 50 },
  { id: 'dish-029', category: 'Snacks', name: 'Aloo Patty', price: 17 },
  { id: 'dish-030', category: 'Snacks', name: 'Paneer Patty', price: 25 },
  { id: 'dish-031', category: 'Snacks', name: 'Veg Appe (12 pc plate)', price: 70 },
  { id: 'dish-032', category: 'Snacks', name: 'Phare (250gm)', price: 70 },
  { id: 'dish-033', category: 'Snacks', name: 'Veg Masala Idli (4 pc plate)', price: 50 },
  { id: 'dish-034', category: 'Snacks', name: 'Fried Idli (per plate)', price: 50 },
  { id: 'dish-035', category: 'Snacks', name: 'Poha (per plate)', price: 85 },
  { id: 'dish-036', category: 'Snacks', name: 'Crispy Stuffed Mushroom (4 pc plate)', price: 65 },
  { id: 'dish-037', category: 'Snacks', name: 'Aloo Bonda', price: 12 },
  { id: 'dish-038', category: 'Snacks', name: 'Vada Pav', price: 25 },
  { id: 'dish-039', category: 'Snacks', name: 'Cheese Balls (8 pc plate)', price: 85 },
  { id: 'dish-040', category: 'Snacks', name: 'Masala Vada (8 pc plate)', price: 80 },
  { id: 'dish-041', category: 'Snacks', name: 'Falafel Mushakkal Veg. Roll', price: 40 },
  { id: 'dish-042', category: 'Snacks', name: 'Pani Poori (5 pc)', price: 15 },
  { id: 'dish-043', category: 'Snacks', name: 'Tikki Chaat (per plate)', price: 55 },
  { id: 'dish-044', category: 'Snacks', name: 'Dahi Vada (4 pc plate)', price: 60 },
  { id: 'dish-045', category: 'Snacks', name: 'Raj Kachori (per plate)', price: 85 },
  { id: 'dish-046', category: 'Snacks', name: 'Samosa', price: 12 },
  { id: 'dish-047', category: 'Snacks', name: 'Paneer Tikka (per plate)', price: 240 },
  { id: 'dish-048', category: 'Snacks', name: 'Paneer Malai Tikka (per plate)', price: 260 },
  { id: 'dish-049', category: 'Chinese', name: 'Honey Chilli Potato', price: 90 },
  { id: 'dish-050', category: 'Chinese', name: 'Chowmein', price: 80 },
  { id: 'dish-051', category: 'Chinese', name: 'Macaroni', price: 80 },
  { id: 'dish-052', category: 'Chinese', name: 'Fried Rice', price: 80 },
  { id: 'dish-053', category: 'Chinese', name: 'Veg Manchurian', price: 80 },
  { id: 'dish-054', category: 'Chinese', name: 'Paneer Manchurian', price: 160 },
  { id: 'dish-055', category: 'Chinese', name: 'Chilli Paneer', price: 140 },
  { id: 'dish-056', category: 'Chinese', name: 'Veg Momos (10 pc)', price: 55 },
  { id: 'dish-057', category: 'Chinese', name: 'Paneer Momos (10 pc)', price: 75 },
  { id: 'dish-058', category: 'Chinese', name: 'Chicken Momos (10 pc)', price: 100 },
  { id: 'dish-059', category: 'Chinese', name: 'White Pasta', price: 100 },
  { id: 'dish-060', category: 'Kebabs', name: 'Veg. Seekh Kebab', price: 15 },
  { id: 'dish-061', category: 'Kebabs', name: 'Veg Kebab', price: 17 },
  { id: 'dish-062', category: 'Kebabs', name: 'Dahi ke Kebab', price: 25 },
  { id: 'dish-063', category: 'Kebabs', name: 'Hariyali Kebab', price: 25 },
  { id: 'dish-064', category: 'Cake (Egg-Less)', name: 'Tutti Frutti Cup Cake', price: 18 },
  { id: 'dish-065', category: 'Cake (Egg-Less)', name: 'Chocolate Cup Cake', price: 20 },
  { id: 'dish-066', category: 'Cake (Egg-Less)', name: 'Chocolava Cup Cake', price: 38 },
  { id: 'dish-067', category: 'Shakes', name: 'Mango Shake', price: 30 },
  { id: 'dish-068', category: 'Shakes', name: 'Lassi', price: 45 },
  { id: 'dish-069', category: 'Shakes', name: 'Panna', price: 12 },
  { id: 'dish-070', category: 'Meals & Combos', name: 'Chokha Baati (2 pc plate)', price: 50 },
  { id: 'dish-071', category: 'Meals & Combos', name: 'Aloo-Kulche Chole (per plate)', price: 70 },
  { id: 'dish-072', category: 'Meals & Combos', name: 'Chole Bhature (per plate)', price: 60 },
  { id: 'dish-073', category: 'Meals & Combos', name: 'Khasta Aloo Matar (2 pc plate)', price: 55 },
  { id: 'dish-074', category: 'Meals & Combos', name: 'Sambhar Vada (4 pc plate)', price: 55 },
  { id: 'dish-075', category: 'Meals & Combos', name: 'Idli Sambhar (4 pc plate)', price: 55 },
  { id: 'dish-076', category: 'Meals & Combos', name: 'Pav Bhaaji (per plate)', price: 60 },
  { id: 'dish-077', category: 'Sweets', name: 'Gulab Jamun', price: 20 },
  { id: 'dish-078', category: 'Sweets', name: 'Kheer', price: 80 },
  { id: 'dish-079', category: 'Sweets', name: 'Sweet Rice', price: 90 },
  { id: 'dish-080', category: 'Sweets', name: 'Shrikhand (250 gm)', price: 85 },
  { id: 'dish-081', category: 'Sabzi', name: 'Shaahi Paneer', price: 300 },
  { id: 'dish-082', category: 'Sabzi', name: 'Paneer Masala', price: 220 },
  { id: 'dish-083', category: 'Sabzi', name: 'Paneer Angara', price: 280 },
  { id: 'dish-084', category: 'Sabzi', name: 'Paneer Korma', price: 260 },
  { id: 'dish-085', category: 'Sabzi', name: 'Palak Paneer', price: 200 },
  { id: 'dish-086', category: 'Sabzi', name: 'Matar Paneer', price: 200 },
  { id: 'dish-087', category: 'Non-Veg', name: 'Chicken Afghani', price: 500 },
  { id: 'dish-088', category: 'Non-Veg', name: 'Roasted Chicken', price: 340 },
  { id: 'dish-089', category: 'Non-Veg', name: 'Chilli Chicken', price: 440 },
  { id: 'dish-090', category: 'Non-Veg', name: 'Egg Curry', price: 75 },
  { id: 'dish-091', category: 'Non-Veg', name: 'Fish Fry (boneless - 250 gm)', price: 180 },
  { id: 'dish-092', category: 'Non-Veg', name: 'Fish Dry (boneless - 250 gm)', price: 165 },
  { id: 'dish-093', category: 'Non-Veg', name: 'Chicken Shawarma', price: 90 },
  { id: 'dish-094', category: 'Non-Veg', name: 'Mutton Curry', price: 400 },
  { id: 'dish-095', category: 'Non-Veg', name: 'Mutton Korma', price: 430 },
  { id: 'dish-096', category: 'Non-Veg', name: 'Keema Kaleji', price: 400 },
  { id: 'dish-097', category: 'Non-Veg', name: 'Chicken Curry', price: 360 },
  { id: 'dish-098', category: 'Non-Veg', name: 'Chicken Masala', price: 400 },
  { id: 'dish-099', category: 'Non-Veg', name: 'Butter Chicken', price: 500 },
  { id: 'dish-100', category: 'Rice', name: 'Plain Rice', price: 90 },
  { id: 'dish-101', category: 'Rice', name: 'Jeera Rice', price: 120 },
  { id: 'dish-102', category: 'Rice', name: 'Matar Pulao', price: 140 },
  { id: 'dish-103', category: 'Rice', name: 'Veg. Biryani', price: 180 },
  { id: 'dish-104', category: 'Falahaar', name: 'Aloo-Sabudaana Tikki (2 pc)', price: 25 },
  { id: 'dish-105', category: 'Falahaar', name: 'Sabudaana Khichdi', price: 70 },
  { id: 'dish-106', category: 'Falahaar', name: 'Falahaari Mirch ki Pakodi', price: 15 }
];

let activeMenuItems = [...DEFAULT_MENU_ITEMS];
const cart = {};
let kitchenCheckedState = {};

function loadDynamicMenuCatalog() {
  if (!db) return;
  db.ref('menu_catalog').on('value', (snap) => {
    const catalog = snap.val();
    activeMenuItems = Array.isArray(catalog)
      ? catalog.filter(Boolean)
      : (catalog && typeof catalog === 'object' ? Object.values(catalog).filter(Boolean) : [...DEFAULT_MENU_ITEMS]);
    if (isKitchenMode && activeKitchenMenuKey === 'daily') renderKitchenMenu();
    if (!isKitchenMode && currentAppView === 'live-menu' && activeCustomerMenuKey === 'daily') {
      renderCustomerMenuFromSnapshot(menuSnapshotsByKey.daily);
    }
  });

  ['festive', 'party', 'preserved', 'bakery'].forEach((menuKey) => {
    const cfg = MENU_CONFIGS[menuKey];
    db.ref(cfg.catalogPath).on('value', (snap) => {
      const catalog = snap.val();
      if (menuKey === 'festive') {
        sectionCatalogsByKey.festive = mergeDefaultFestiveItems(catalog);
      } else {
        sectionCatalogsByKey[menuKey] = Array.isArray(catalog)
          ? catalog.filter(Boolean)
          : (catalog && typeof catalog === 'object' ? Object.values(catalog).filter(Boolean) : []);
      }
      if (isKitchenMode && activeKitchenMenuKey === menuKey) renderKitchenMenu();
      if (!isKitchenMode && currentAppView === 'live-menu' && activeCustomerMenuKey === menuKey) {
        renderCustomerMenuFromSnapshot(menuSnapshotsByKey[menuKey]);
      }
    });
  });
}

function openAddItemModal() {
  document.getElementById('add-item-name').value = '';
  document.getElementById('add-item-price').value = '';
  
  const select = document.getElementById('add-item-category-select');
  const newCatInput = document.getElementById('add-item-category-new');
  const catLabel = document.getElementById('add-item-category-label');
  const priceLabel = document.getElementById('add-item-price-label');
  
  select.innerHTML = '';
  newCatInput.value = '';

  if (priceLabel) {
    priceLabel.textContent = (MENU_CONFIGS[activeKitchenMenuKey]?.isWeightBased)
      ? 'Price per kg (₹):'
      : 'Price (₹):';
  }

  if (activeKitchenMenuKey === 'daily') {
    if (catLabel) catLabel.textContent = 'Category:';
    select.style.display = 'block';
    newCatInput.style.display = 'none';
    newCatInput.placeholder = 'Enter new category name';

    const categories = [...new Set(activeMenuItems.map(item => item.category).filter(Boolean))];
    
    categories.forEach(cat => {
      const opt = document.createElement('option');
      opt.value = cat;
      opt.textContent = cat;
      select.appendChild(opt);
    });
    
    const addOpt = document.createElement('option');
    addOpt.value = 'ADD_NEW';
    addOpt.textContent = '➕ Add New Category...';
    select.appendChild(addOpt);
  } else {
    if (catLabel) catLabel.textContent = 'Add New Category (Optional):';
    select.style.display = 'none';
    newCatInput.style.display = 'block';
    newCatInput.placeholder = 'Leave empty if not needed';
  }

  document.getElementById('add-item-modal').style.display = 'flex';
}

function handleCategorySelectChange() {
  const select = document.getElementById('add-item-category-select');
  const newCategoryInput = document.getElementById('add-item-category-new');
  if (select.value === 'ADD_NEW') {
    newCategoryInput.style.display = 'block';
  } else {
    newCategoryInput.style.display = 'none';
  }
}

function closeAddItemModal() {
  document.getElementById('add-item-modal').style.display = 'none';
}

function saveNewItem() {
  const name = document.getElementById('add-item-name').value.trim();
  const price = parseInt(document.getElementById('add-item-price').value);
  
  let category = '';
  if (activeKitchenMenuKey === 'daily') {
    category = document.getElementById('add-item-category-select').value;
    if (category === 'ADD_NEW') {
      category = document.getElementById('add-item-category-new').value.trim();
    }
    if (!category) category = 'Specials';
  } else {
    category = document.getElementById('add-item-category-new').value.trim();
  }

  if (!name || isNaN(price) || price <= 0) {
    alert("Please enter a valid Name and Price.");
    return;
  }

  const newItem = {
    id: 'dish-' + Date.now(),
    category: category,
    name: name,
    price: price
  };

  if (activeKitchenMenuKey === 'daily') {
    activeMenuItems.push(newItem);
    if (db) db.ref('menu_catalog').set(activeMenuItems);
  } else {
    const cfg = MENU_CONFIGS[activeKitchenMenuKey];
    const list = [...getCatalogForMenu(activeKitchenMenuKey)];
    list.push(newItem);
    sectionCatalogsByKey[activeKitchenMenuKey] = list;
    if (db && cfg) db.ref(cfg.catalogPath).set(list);
  }
  renderKitchenMenu();
  closeAddItemModal();
}

function openEditItemModal(id) {
  const catalog = getCatalogForMenu(activeKitchenMenuKey);
  const item = catalog.find(i => i.id === id);
  if (!item) return;
  const priceLabel = document.getElementById('edit-item-price-label');
  if (priceLabel) {
    priceLabel.textContent = (MENU_CONFIGS[activeKitchenMenuKey]?.isWeightBased)
      ? 'Price per kg (₹):'
      : 'Price (₹):';
  }
  document.getElementById('edit-item-id').value = item.id;
  document.getElementById('edit-item-name').value = item.name;
  document.getElementById('edit-item-price').value = item.price;
  document.getElementById('edit-item-modal').style.display = 'flex';
}

function closeEditItemModal() {
  document.getElementById('edit-item-modal').style.display = 'none';
}

function saveEditedItem() {
  const id = document.getElementById('edit-item-id').value;
  const newName = document.getElementById('edit-item-name').value.trim();
  const newPrice = parseInt(document.getElementById('edit-item-price').value);

  if (!newName || isNaN(newPrice) || newPrice <= 0) {
    alert("Please enter a valid Name and Price.");
    return;
  }

  if (activeKitchenMenuKey === 'daily') {
    const itemIndex = activeMenuItems.findIndex(i => i.id === id);
    if (itemIndex > -1) {
      activeMenuItems[itemIndex].name = newName;
      activeMenuItems[itemIndex].price = newPrice;
      if (db) db.ref('menu_catalog').set(activeMenuItems);
    }
  } else {
    const cfg = MENU_CONFIGS[activeKitchenMenuKey];
    const list = [...getCatalogForMenu(activeKitchenMenuKey)];
    const itemIndex = list.findIndex(i => i.id === id);
    if (itemIndex > -1) {
      list[itemIndex].name = newName;
      list[itemIndex].price = newPrice;
      sectionCatalogsByKey[activeKitchenMenuKey] = list;
      if (db && cfg) db.ref(cfg.catalogPath).set(list);
    }
  }
  renderKitchenMenu();
  closeEditItemModal();
}

function deleteKitchenCatalogItem(id) {
  const cfg = MENU_CONFIGS[activeKitchenMenuKey] || MENU_CONFIGS.daily;
  const catalog = getCatalogForMenu(activeKitchenMenuKey);
  const item = catalog.find(i => i.id === id);
  if (!item) return;

  if (!confirm(`Delete "${item.name}" permanently from ${getSectionLabel(cfg.key)}?`)) {
    return;
  }

  delete kitchenCheckedState[id];
  if (db) {
    db.ref(`${cfg.dbPath}/${id}`).remove();
  }

  if (activeKitchenMenuKey === 'daily') {
    activeMenuItems = activeMenuItems.filter(i => i.id !== id);
    if (db) db.ref('menu_catalog').set(activeMenuItems);
  } else {
    if (activeKitchenMenuKey === 'festive' && DEFAULT_FESTIVE_ITEMS.some(d => d.id === id)) {
      if (!sectionSettings.festive) sectionSettings.festive = {};
      if (!sectionSettings.festive.deletedDefaults) sectionSettings.festive.deletedDefaults = {};
      sectionSettings.festive.deletedDefaults[id] = true;
      if (db) db.ref(`section_settings/festive/deletedDefaults/${id}`).set(true);
    }
    const updatedList = catalog.filter(i => i.id !== id);
    sectionCatalogsByKey[activeKitchenMenuKey] = updatedList;
    if (db && cfg) db.ref(cfg.catalogPath).set(updatedList);
  }

  renderKitchenMenu();
}

// ==========================================================================
// 9. UNIFIED APP DROPDOWN MENU
// ==========================================================================
function toggleAppDropdown(forceState) {
  const dropdown = document.getElementById('app-dropdown');
  const backdrop = document.getElementById('app-dropdown-backdrop');
  if (!dropdown || !backdrop) return;

  const isOpen = dropdown.style.display === 'block';
  const shouldOpen = (typeof forceState === 'boolean') ? forceState : !isOpen;

  if (shouldOpen) {
    dropdown.style.display = 'block';
    backdrop.style.display = 'block';
  } else {
    dropdown.style.display = 'none';
    backdrop.style.display = 'none';
  }
}

// ==========================================================================
// 10. RENDER KITCHEN MENU & SEARCH CLEAR
// ==========================================================================
function resetKitchenSearchState() {
  const searchInput = document.getElementById('kitchen-menu-search');
  const clearBtn = document.getElementById('clear-kitchen-search');
  if (searchInput) searchInput.value = '';
  if (clearBtn) clearBtn.style.display = 'none';
}

function clearKitchenSearch() {
  resetKitchenSearchState();
  const searchInput = document.getElementById('kitchen-menu-search');
  if (searchInput) searchInput.focus();
  renderKitchenMenu();
}

function renderKitchenMenu() {
  const container = document.getElementById('kitchen-menu-container');
  const searchBarContainer = document.getElementById('kitchen-search-bar-container');
  if (!container) return;
  container.innerHTML = '';

  const currentCatalog = getCatalogForMenu(activeKitchenMenuKey);
  const priceSuffix = (MENU_CONFIGS[activeKitchenMenuKey]?.isWeightBased) ? '/kg' : '';

  if (searchBarContainer) {
    if (activeKitchenMenuKey !== 'daily' && currentCatalog.length === 0) {
      searchBarContainer.style.display = 'none';
    } else {
      searchBarContainer.style.display = 'block';
    }
  }

  if (activeKitchenMenuKey !== 'daily' && currentCatalog.length === 0) {
    return;
  }

  const searchInput = document.getElementById('kitchen-menu-search');
  const clearBtn = document.getElementById('clear-kitchen-search');
  const rawQuery = searchInput?.value || '';

  if (clearBtn) {
    clearBtn.style.display = rawQuery.length > 0 ? 'flex' : 'none';
  }

  const searchQuery = rawQuery.toLowerCase();
  const filteredItems = currentCatalog.filter(item => 
    item.name.toLowerCase().includes(searchQuery) || (item.category || '').toLowerCase().includes(searchQuery)
  );

  const checkedDishes = filteredItems.filter(d => kitchenCheckedState[d.id]);

  checkedDishes.forEach((dish) => {
    const isOOS = (kitchenCheckedState[dish.id] === 'OOS');
    const card = document.createElement('div');
    card.className = 'menu-card';
    card.setAttribute('data-item-id', dish.id);
    const catLabelHtml = dish.category
      ? ` <span style="font-size:0.78rem; color:#777; font-weight:normal;">(${dish.category})</span>`
      : '';

    card.innerHTML = `
      <div class="dish-select-area">
        <input type="checkbox" class="dish-checkbox" id="chk-top-${dish.id}" checked onchange="toggleKitchenItem('${dish.id}', false)">
        <div class="dish-info">
          <h4>${dish.name}${catLabelHtml}</h4>
          <div class="price">₹${dish.price}${priceSuffix}</div>
        </div>
      </div>
      <div class="kitchen-item-actions">
        <button type="button" class="btn-oos ${isOOS ? 'is-oos' : ''}" onclick="toggleOutOfStock('${dish.id}')">
          ${isOOS ? '🔴 Out of Stock' : '🟢 In Stock'}
        </button>
        <button type="button" class="btn-delete-item" onclick="deleteKitchenCatalogItem('${dish.id}')" aria-label="Delete item">🗑</button>
      </div>
    `;
    container.appendChild(card);
  });

  const uncategorizedUnchecked = filteredItems.filter(item => !item.category && !kitchenCheckedState[item.id]);
  uncategorizedUnchecked.forEach((dish) => {
    const card = document.createElement('div');
    card.className = 'menu-card';
    card.setAttribute('data-item-id', dish.id);

    card.innerHTML = `
      <div class="dish-select-area">
        <input type="checkbox" class="dish-checkbox" id="chk-${dish.id}" onchange="toggleKitchenItem('${dish.id}', true)">
        <div class="dish-info">
          <h4>${dish.name}</h4>
          <div class="price">₹${dish.price}${priceSuffix}</div>
        </div>
      </div>
      <div class="kitchen-item-actions">
        <button type="button" class="btn-edit-item" onclick="openEditItemModal('${dish.id}')">✏ Edit</button>
        <button type="button" class="btn-delete-item" onclick="deleteKitchenCatalogItem('${dish.id}')" aria-label="Delete item">🗑</button>
      </div>
    `;
    container.appendChild(card);
  });

  const categories = [...new Set(filteredItems.map(item => item.category).filter(Boolean))];
  categories.forEach((cat) => {
    const uncheckedCatItems = filteredItems.filter(item => item.category === cat && !kitchenCheckedState[item.id]);

    if (uncheckedCatItems.length > 0) {
      const categoryHeader = document.createElement('h3');
      categoryHeader.style.cssText = "margin: 16px 0 6px 0; font-size: 0.95rem; color: #D9534F; border-bottom: 2px solid #EAEAEA; padding-bottom: 4px; text-transform: uppercase; letter-spacing: 0.5px;";
      categoryHeader.textContent = cat;
      container.appendChild(categoryHeader);

      uncheckedCatItems.forEach((dish) => {
        const card = document.createElement('div');
        card.className = 'menu-card';
        card.setAttribute('data-item-id', dish.id);

        card.innerHTML = `
          <div class="dish-select-area">
            <input type="checkbox" class="dish-checkbox" id="chk-${dish.id}" onchange="toggleKitchenItem('${dish.id}', true)">
            <div class="dish-info">
              <h4>${dish.name}</h4>
              <div class="price">₹${dish.price}${priceSuffix}</div>
            </div>
          </div>
          <div class="kitchen-item-actions">
            <button type="button" class="btn-edit-item" onclick="openEditItemModal('${dish.id}')">✏ Edit</button>
            <button type="button" class="btn-delete-item" onclick="deleteKitchenCatalogItem('${dish.id}')" aria-label="Delete item">🗑</button>
          </div>
        `;
        container.appendChild(card);
      });
    }
  });
}

function toggleKitchenItem(dishId, isChecked) {
  if (isChecked) {
    kitchenCheckedState[dishId] = true;
  } else {
    delete kitchenCheckedState[dishId];
  }
  renderKitchenMenu();
}

function toggleOutOfStock(dishId) {
  const cfg = MENU_CONFIGS[activeKitchenMenuKey] || MENU_CONFIGS.daily;
  const current = kitchenCheckedState[dishId];
  const newState = (current === 'OOS') ? true : 'OOS';
  kitchenCheckedState[dishId] = newState;

  if (db) {
    db.ref(`${cfg.dbPath}/${dishId}`).set(newState);
  }
  renderKitchenMenu();
}

// ==========================================================================
// 11. PUBLISH OR CLEAR MENU
// ==========================================================================
function publishDailyMenu() {
  if (!db) return alert("Database connection is not ready. Please refresh.");

  const cfg = MENU_CONFIGS[activeKitchenMenuKey] || MENU_CONFIGS.daily;
  const label = getSectionLabel(cfg.key);
  const selectedCount = Object.keys(kitchenCheckedState).length;

  if (selectedCount === 0) {
    if (confirm(`No items selected. Do you want to clear all items from ${label}?`)) {
      clearDailyMenu();
    }
    return;
  }

  const confirmMsg = `Are you sure you want to publish ${selectedCount} selected items to ${label}?`;
  if (!confirm(confirmMsg)) return;

  db.ref(cfg.dbPath).set(kitchenCheckedState)
    .then(() => {
      alert(`${label} published successfully (${selectedCount} items)!`);
      sendRenderPushBroadcast(
        `${label} Up! 🍛`,
        `We just published ${selectedCount} items to ${label}.`
      );
    })
    .catch((error) => console.error("Error publishing menu:", error));
}

function clearDailyMenu() {
  if (!db) return;
  const cfg = MENU_CONFIGS[activeKitchenMenuKey] || MENU_CONFIGS.daily;
  const label = getSectionLabel(cfg.key);
  if (confirm(`Remove all items from ${label}?`)) {
    db.ref(cfg.dbPath).remove()
      .then(() => {
        kitchenCheckedState = {};
        renderKitchenMenu();
        alert("All items removed!");
      })
      .catch((error) => console.error("Error clearing menu:", error));
  }
}

// ==========================================================================
// 12. CUSTOMER LIVE MENU LISTENER (ALL 5 MENUS + WEIGHT DROPDOWN STEPPER)
// ==========================================================================
function buildWeightDropdownOptionsHtml(selectedGrams) {
  let html = `<option value="0"${selectedGrams === 0 ? ' selected' : ''}>0</option>`;
  DROPDOWN_WEIGHT_STEPS_GRAMS.forEach((g) => {
    const label = formatWeightLabel(g);
    const sel = (selectedGrams === g) ? ' selected' : '';
    html += `<option value="${g}"${sel}>${label}</option>`;
  });
  if (selectedGrams > 1000) {
    html += `<option value="${selectedGrams}" hidden disabled selected>${formatWeightLabel(selectedGrams)}</option>`;
  }
  return html;
}

function updateWeightStepperUI(dishId, perKgPrice) {
  const grams = cart[dishId] || 0;
  const selectEl = document.getElementById(`weight-select-${dishId}`);
  if (selectEl) {
    selectEl.innerHTML = buildWeightDropdownOptionsHtml(grams);
    selectEl.value = String(grams);
  }
  const subEl = document.getElementById(`weight-subtotal-${dishId}`);
  if (subEl) {
    if (grams > 0) {
      const subtotal = calculateWeightPrice(perKgPrice, grams);
      subEl.textContent = `${formatWeightLabel(grams)} = ₹${subtotal}`;
      subEl.style.display = 'block';
    } else {
      subEl.textContent = '';
      subEl.style.display = 'none';
    }
  }
}

function updateWeightQuantity(dishId, deltaGrams, perKgPrice) {
  const currentGrams = cart[dishId] || 0;
  let newGrams = currentGrams;

  if (deltaGrams > 0) {
    if (currentGrams === 0) {
      newGrams = 100;
    } else if (currentGrams >= MAX_STEPPER_WEIGHT_GRAMS) {
      alert("Quantity cap reached: Maximum 2.5kg per item.");
      newGrams = MAX_STEPPER_WEIGHT_GRAMS;
    } else {
      newGrams = Math.min(MAX_STEPPER_WEIGHT_GRAMS, currentGrams + 50);
    }
  } else if (deltaGrams < 0) {
    if (currentGrams <= 100) {
      newGrams = 0;
    } else {
      newGrams = Math.max(0, currentGrams - 50);
    }
  }

  cart[dishId] = newGrams;
  updateWeightStepperUI(dishId, perKgPrice);
}

function setWeightQuantity(dishId, gramsVal, perKgPrice) {
  const parsed = parseInt(gramsVal, 10) || 0;
  cart[dishId] = Math.min(MAX_STEPPER_WEIGHT_GRAMS, Math.max(0, parsed));
  updateWeightStepperUI(dishId, perKgPrice);
}

function renderCustomerMenuFromSnapshot(activeIds) {
  const container = document.getElementById('customer-menu-container');
  const placeOrderBtn = document.getElementById('btn-place-order');
  if (!container) return;

  container.innerHTML = '';

  const cfg = MENU_CONFIGS[activeCustomerMenuKey] || MENU_CONFIGS.daily;
  const activeLabel = getSectionLabel(cfg.key);

  if (!isSectionEnabled(cfg.key)) {
    container.innerHTML = `
      <div style="text-align:center; padding: 48px 20px; color:#555;">
        <div style="font-size: 2.3rem; margin-bottom: 10px;">⏸️</div>
        <h3 style="color:#D9534F; font-size: 1.1rem; margin-bottom: 6px;">${activeLabel} is Currently Unavailable</h3>
        <p style="font-size: 0.92rem; color: #666;">This section has been temporarily disabled by the kitchen.</p>
      </div>
    `;
    if (placeOrderBtn) placeOrderBtn.disabled = true;
    requestAnimationFrame(updateCustomMenuScrollbar);
    return;
  }

  if (activeCustomerMenuKey === 'daily' && isDuringBreakWindow()) {
    container.innerHTML = `
      <div style="text-align:center; padding: 48px 20px; color:#555;">
        <div style="font-size: 2.5rem; margin-bottom: 12px;">🌙</div>
        <h3 style="color:#D9534F; font-size: 1.15rem; margin-bottom: 8px;">We're Closed for the Day!</h3>
        <p style="font-size: 0.95rem; line-height: 1.5; color: #666;">
          Orders are now closed for today.<br>
          Tomorrow's live menu will be available starting at <strong>9:00 PM tonight</strong>!
        </p>
      </div>
    `;
    if (placeOrderBtn) placeOrderBtn.disabled = true;
    requestAnimationFrame(updateCustomMenuScrollbar);
    return;
  }

  if (placeOrderBtn) placeOrderBtn.disabled = false;

  const isWeightMenu = !!cfg.isWeightBased;

  if (!activeIds || Object.keys(activeIds).length === 0) {
    container.innerHTML = `<p style="text-align:center; padding: 48px 20px; color:#666;">The kitchen is preparing ${activeLabel}. Please check back shortly!</p>`;
    requestAnimationFrame(updateCustomMenuScrollbar);
    return;
  }

  const customerCatalog = getCatalogForMenu(activeCustomerMenuKey);

  customerCatalog.forEach((dish) => {
    if (activeIds[dish.id]) {
      cart[dish.id] = cart[dish.id] || 0;
      const isOOS = (activeIds[dish.id] === 'OOS');

      if (isOOS && cart[dish.id] > 0) cart[dish.id] = 0;

      const card = document.createElement('div');
      card.className = 'menu-card';
      card.setAttribute('data-item-id', dish.id);

      let actionAreaHtml = '';
      let priceLineHtml = `<div class="price">₹${dish.price}</div>`;

      if (isWeightMenu) {
        const selectedGrams = cart[dish.id] || 0;
        const subtotal = calculateWeightPrice(dish.price, selectedGrams);
        const subtotalVisible = selectedGrams > 0;

        priceLineHtml = `
          <div class="price">₹${dish.price}/kg</div>
          <div id="weight-subtotal-${dish.id}" class="weight-subtotal-tag" style="display:${subtotalVisible ? 'block' : 'none'};">
            ${subtotalVisible ? `${formatWeightLabel(selectedGrams)} = ₹${subtotal}` : ''}
          </div>
        `;

        actionAreaHtml = isOOS
          ? `<span class="badge-oos">Out of Stock</span>`
          : `<div class="weight-stepper">
               <button type="button" class="weight-step-btn" aria-label="Decrease weight" onclick="updateWeightQuantity('${dish.id}', -50, ${dish.price})">−</button>
               <div class="weight-dropdown-box">
                 <select id="weight-select-${dish.id}" aria-label="Select weight" onchange="setWeightQuantity('${dish.id}', this.value, ${dish.price})">
                   ${buildWeightDropdownOptionsHtml(selectedGrams)}
                 </select>
                 <span class="weight-dropdown-arrow">▼</span>
               </div>
               <button type="button" class="weight-step-btn" aria-label="Increase weight" onclick="updateWeightQuantity('${dish.id}', 50, ${dish.price})">+</button>
             </div>`;
      } else {
        actionAreaHtml = isOOS
          ? `<span class="badge-oos">Out of Stock</span>`
          : `<div class="quantity-stepper">
               <button type="button" aria-label="Decrease quantity" onclick="updateQuantity('${dish.id}', -1)">−</button>
               <span id="qty-${dish.id}">${cart[dish.id]}</span>
               <button type="button" aria-label="Increase quantity" onclick="updateQuantity('${dish.id}', 1)">+</button>
             </div>`;
      }

      card.innerHTML = `
        <div class="dish-info" style="${isOOS ? 'opacity: 0.5;' : ''}">
          <h4>${dish.name}</h4>
          ${priceLineHtml}
        </div>
        ${actionAreaHtml}
      `;
      container.appendChild(card);
    }
  });

  requestAnimationFrame(updateCustomMenuScrollbar);
}

function listenForCustomerLiveMenu() {
  if (!db) return;
  Object.keys(MENU_CONFIGS).forEach((menuKey) => {
    const cfg = MENU_CONFIGS[menuKey];
    db.ref(cfg.dbPath).on('value', (snapshot) => {
      menuSnapshotsByKey[menuKey] = snapshot.val();

      if (isKitchenMode && activeKitchenMenuKey === menuKey) {
        kitchenCheckedState = menuSnapshotsByKey[menuKey] || {};
        renderKitchenMenu();
      }

      if (!isKitchenMode && currentAppView === 'live-menu' && activeCustomerMenuKey === menuKey) {
        markMenuItemsAsSeen(menuKey);
        renderCustomerMenuFromSnapshot(menuSnapshotsByKey[menuKey]);
      } else {
        updateDashboardMenuHighlight(menuKey);
      }
    });
  });
}

function updateQuantity(dishId, change) {
  const currentQty = cart[dishId] || 0;
  let newQty = currentQty + change;
  if (newQty < 0) newQty = 0;
  if (newQty > 10) {
    alert("Quantity cap reached: Maximum 10 items per dish.");
    newQty = 10;
  }
  cart[dishId] = newQty;
  const qtySpan = document.getElementById(`qty-${dishId}`);
  if (qtySpan) qtySpan.textContent = newQty;
}

// ==========================================================================
// 13. ORDER SUBMISSION ENGINE & MANUAL DELIVERY TIME (HH / MM + AM / PM)
// ==========================================================================
let pendingCustomerOrder = null;
let selectedDeliveryMeridiem = 'PM';

function selectDeliveryMeridiem(period) {
  selectedDeliveryMeridiem = period;
  const amBtn = document.getElementById('delivery-am-btn');
  const pmBtn = document.getElementById('delivery-pm-btn');
  if (amBtn) amBtn.classList.toggle('is-active', period === 'AM');
  if (pmBtn) pmBtn.classList.toggle('is-active', period === 'PM');
}

function handleOrderTypeChange() {
  const orderType = document.getElementById('order-type-select')?.value;
  const takeawayTimeInput = document.getElementById('order-time-input');
  const deliveryTimeRow = document.getElementById('delivery-manual-time-row');

  if (orderType === 'Delivery') {
    if (takeawayTimeInput) takeawayTimeInput.style.display = 'none';
    if (deliveryTimeRow) deliveryTimeRow.style.display = 'flex';
  } else {
    if (takeawayTimeInput) takeawayTimeInput.style.display = 'block';
    if (deliveryTimeRow) deliveryTimeRow.style.display = 'none';
  }
}

function openOrderOptionsModal() {
  if (!isSectionEnabled(activeCustomerMenuKey)) {
    alert("This section is currently unavailable.");
    return;
  }

  if (activeCustomerMenuKey === 'daily' && isDuringBreakWindow()) {
    alert("Orders are closed for today. Tomorrow's menu will be available starting at 9:00 PM tonight!");
    return;
  }

  const cfg = MENU_CONFIGS[activeCustomerMenuKey] || MENU_CONFIGS.daily;
  const isWeightMenu = !!cfg.isWeightBased;
  const currentCatalog = getCatalogForMenu(activeCustomerMenuKey);
  const orderItems = [];
  let totalAmount = 0;

  currentCatalog.forEach((dish) => {
    const val = cart[dish.id] || 0;
    if (val > 0) {
      if (isWeightMenu) {
        const weightLabel = formatWeightLabel(val);
        const itemPrice = calculateWeightPrice(dish.price, val);
        orderItems.push({
          id: dish.id,
          name: `${dish.name} (${weightLabel})`,
          price: itemPrice,
          quantity: 1,
          weightGrams: val,
          unitLabel: weightLabel
        });
        totalAmount += itemPrice;
      } else {
        orderItems.push({ id: dish.id, name: dish.name, price: dish.price, quantity: val });
        totalAmount += dish.price * val;
      }
    }
  });

  totalAmount = Number(totalAmount.toFixed(2));

  if (orderItems.length === 0) {
    alert("Please add at least one item to your order.");
    return;
  }

  const profileStr = localStorage.getItem('fp_customer_profile');
  if (!profileStr) {
    checkAppOnboarding(); 
    return;
  }

  pendingCustomerOrder = {
    items: orderItems,
    total: totalAmount,
    profile: JSON.parse(profileStr),
    menuKey: cfg.key,
    menuLabel: getSectionLabel(cfg.key)
  };

  handleOrderTypeChange();
  selectDeliveryMeridiem(selectedDeliveryMeridiem);
  document.getElementById('order-options-modal').style.display = 'flex';
}

function closeOrderOptionsModal() {
  document.getElementById('order-options-modal').style.display = 'none';
  pendingCustomerOrder = null;
}

async function finalizeOrderPlacement() {
  const orderType = document.getElementById('order-type-select').value;
  let scheduledTime = '';

  if (orderType === 'Delivery') {
    const rawHour = (document.getElementById('delivery-hour-input')?.value || '').trim();
    const rawMin = (document.getElementById('delivery-minute-input')?.value || '').trim();

    const hourNum = parseInt(rawHour, 10);
    const minNum = rawMin === '' ? 0 : parseInt(rawMin, 10);

    if (!rawHour || isNaN(hourNum) || hourNum < 1 || hourNum > 12) {
      alert("Please enter a valid hour (1 to 12).");
      return;
    }
    if (isNaN(minNum) || minNum < 0 || minNum > 59) {
      alert("Please enter valid minutes (00 to 59).");
      return;
    }

    const paddedMin = String(minNum).padStart(2, '0');
    scheduledTime = `${hourNum}:${paddedMin} ${selectedDeliveryMeridiem}`;
  } else {
    scheduledTime = document.getElementById('order-time-input').value;
    if (!scheduledTime) {
      alert("Please select a preferred time for your order.");
      return;
    }
  }

  document.getElementById('order-options-modal').style.display = 'none';
  
  let localPushSub = await getLocalPushSubscription();

  executeFirebaseOrderSubmission(
    pendingCustomerOrder.items, 
    pendingCustomerOrder.total, 
    pendingCustomerOrder.profile, 
    localPushSub,
    orderType,
    scheduledTime,
    pendingCustomerOrder.menuKey,
    pendingCustomerOrder.menuLabel
  );
  
  pendingCustomerOrder = null;
}

function executeFirebaseOrderSubmission(orderItems, totalAmount, customerProfile, pushSub, orderType, scheduledTime, menuKey, menuLabel) {
  const newOrderRef = db.ref('orders').push();
  const resolvedMenuKey = menuKey || 'daily';
  const resolvedMenuLabel = menuLabel || getSectionLabel(resolvedMenuKey);
  
  const orderData = {
    orderId: newOrderRef.key.slice(-4).toUpperCase(),
    items: orderItems,
    total: totalAmount,
    status: 'PENDING',
    customerName: customerProfile.name,
    customerMobile: customerProfile.mobile,
    customerVersion: CURRENT_APP_VERSION,
    timestamp: firebase.database.ServerValue.TIMESTAMP,
    orderType: orderType,          
    scheduledTime: scheduledTime,  
    deliveryCharge: 0,
    menuKey: resolvedMenuKey,
    menuLabel: resolvedMenuLabel
  };

  if (pushSub && pushSub.endpoint) {
    orderData.pushSubscription = pushSub;
  }

  newOrderRef.set(orderData)
    .then(() => {
      notifyKitchenNewOrder(orderData);
      
      alert(`Order placed successfully! Your Order ID is #${orderData.orderId}`);
      
      const myOrder = {
        firebaseKey: newOrderRef.key,
        orderId: orderData.orderId,
        items: orderItems,
        total: totalAmount,
        status: 'PENDING',
        timestamp: Date.now(),
        orderType: orderType,
        scheduledTime: scheduledTime,
        deliveryCharge: 0,
        menuKey: resolvedMenuKey,
        menuLabel: resolvedMenuLabel
      };
      
      const pastOrders = JSON.parse(localStorage.getItem('fp_customer_orders') || '[]');
      pastOrders.unshift(myOrder);
      localStorage.setItem('fp_customer_orders', JSON.stringify(pastOrders));
      renderCustomerOrderHistory();

      const currentCatalog = getCatalogForMenu(resolvedMenuKey);
      currentCatalog.forEach((dish) => {
        cart[dish.id] = 0;
        const span = document.getElementById(`qty-${dish.id}`);
        if (span) span.textContent = 0;
        updateWeightStepperUI(dish.id, dish.price);
      });
      const takeawayInput = document.getElementById('order-time-input');
      if (takeawayInput) takeawayInput.value = "";
      const deliveryHourInput = document.getElementById('delivery-hour-input');
      if (deliveryHourInput) deliveryHourInput.value = "";
      const deliveryMinInput = document.getElementById('delivery-minute-input');
      if (deliveryMinInput) deliveryMinInput.value = "";
    })
    .catch((error) => {
      console.error("Error placing order:", error);
      alert("Failed to place order. Please check your internet connection.");
    });
}

function renderCustomerOrderHistory() {
  const container = document.getElementById('customer-orders-container');
  if (!container) return;

  const pastOrders = JSON.parse(localStorage.getItem('fp_customer_orders') || '[]');

  if (pastOrders.length === 0) {
    container.innerHTML = `<p style="text-align:center; padding: 48px 20px; color:#666;">No past orders yet. Orders placed from this device will appear here!</p>`;
    return;
  }

  container.innerHTML = '';

  pastOrders.forEach((myOrder) => {
    const card = document.createElement('div');
    card.className = 'customer-order-card';

    const itemsSummary = myOrder.items
      .map(i => `<strong>${i.quantity}x</strong> ${i.name}`)
      .join(', ');

    const dateStr = new Date(myOrder.timestamp).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    
    const sectionTagHtml = myOrder.menuLabel
      ? `<div style="font-size: 0.74rem; font-weight: 700; color: #666; margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.3px;">${myOrder.menuLabel}</div>`
      : '';

    const typeEmoji = myOrder.orderType === 'Delivery' ? '🚚' : '🥡';
    const deliveryStr = `<div style="font-weight: 600; color: #1565C0; margin: 8px 0; background: #E3F2FD; display: inline-block; padding: 3px 8px; border-radius: 6px; font-size: 0.85rem;">
        ${typeEmoji} ${myOrder.orderType} @ ${myOrder.scheduledTime}
    </div>`;

    let totalDisplay = `₹${myOrder.total}`;
    if (myOrder.deliveryCharge > 0) {
      totalDisplay += ` <span style="font-size:0.75rem; font-weight:normal; color:#666;">(includes ₹${myOrder.deliveryCharge} delivery fee)</span>`;
    }

    card.innerHTML = `
      ${sectionTagHtml}
      <div class="customer-order-header">
        <div style="display: flex; flex-direction: column;">
          <span style="font-weight: 700; font-size: 0.95rem; color: #2D2D2D;">${dateStr}</span>
          <span style="font-size: 0.75rem; color: #888; margin-top: 2px;">Order ID: #${myOrder.orderId}</span>
        </div>
        <span class="status-badge status-${myOrder.status}">${myOrder.status}</span>
      </div>
      <p style="font-size: 0.9rem; color: #444; margin-bottom: 4px; line-height: 1.45;">${itemsSummary}</p>
      ${deliveryStr}
      <div style="font-weight: 700; color: #D9534F; font-size: 0.98rem; margin-top: 8px;">Total: ${totalDisplay}</div>
    `;

    container.appendChild(card);
  });
}

function clearCustomerHistory() {
  if (confirm("Clear your order history from this device?")) {
    localStorage.removeItem('fp_customer_orders');
    renderCustomerOrderHistory();
  }
}

function listenForCustomerOrderUpdates() {
  if (!db) return;

  db.ref('orders').on('value', (snapshot) => {
    const activeOrders = snapshot.val() || {};
    const pastOrders = JSON.parse(localStorage.getItem('fp_customer_orders') || '[]');
    let hasChanges = false;

    pastOrders.forEach((myOrder) => {
      const liveOrder = activeOrders[myOrder.firebaseKey];
      if (liveOrder) {
        if (myOrder.status !== liveOrder.status || myOrder.total !== liveOrder.total) {
          myOrder.status = liveOrder.status;
          myOrder.total = liveOrder.total;
          myOrder.deliveryCharge = liveOrder.deliveryCharge || 0;
          hasChanges = true;
        }
      }
    });

    if (hasChanges) {
      localStorage.setItem('fp_customer_orders', JSON.stringify(pastOrders));
      renderCustomerOrderHistory();
    }
  });
}

// ==========================================================================
// 14. KITCHEN LOGIN & NAVIGATION (HUB + SECTION EDITORS)
// ==========================================================================
const KITCHEN_PIN = "validatefoodies2026";
let isKitchenMode = false;

function openKitchenPINModal() {
  if (localStorage.getItem('fp_kitchen_auth') === 'true') {
    enterKitchenMode();
    return;
  }
  document.getElementById('pin-modal').style.display = 'flex';
  const input = document.getElementById('kitchen-pin-input');
  if (input) { input.value = ''; input.type = 'password'; }
}

function closePINModal() {
  document.getElementById('pin-modal').style.display = 'none';
}

function togglePasscodeVisibility() {
  const input = document.getElementById('kitchen-pin-input');
  const eyeBtn = document.getElementById('toggle-passcode-eye');
  if (!input) return;
  if (input.type === 'password') {
    input.type = 'text';
    if (eyeBtn) eyeBtn.textContent = '🔒';
  } else {
    input.type = 'password';
    if (eyeBtn) eyeBtn.textContent = '👁';
  }
}

function verifyKitchenPIN() {
  const inputPin = document.getElementById('kitchen-pin-input').value;
  if (inputPin === KITCHEN_PIN) {
    localStorage.setItem('fp_kitchen_auth', 'true');
    closePINModal();
    enterKitchenMode();
  } else {
    alert("Incorrect passcode. Access denied.");
  }
}

function showKitchenDashboardHub(pushToHistory = false) {
  resetKitchenSearchState();
  document.getElementById('kitchen-view').style.display = 'none';
  document.getElementById('customer-data-view').style.display = 'none';
  document.getElementById('payment-details-view').style.display = 'none';
  document.getElementById('kitchen-orders-view').style.display = 'none';
  document.getElementById('kitchen-dashboard-view').style.display = 'flex';
  document.getElementById('main-app-title-text').textContent = 'Foodies Point';
  applySectionSettingsToUI();

  if (pushToHistory) {
    history.pushState({ kitchenMode: true }, '', '#kitchen');
  }
}

function openKitchenMenuSection(menuKey = 'daily', pushToHistory = true) {
  const cfg = MENU_CONFIGS[menuKey] || MENU_CONFIGS.daily;
  activeKitchenMenuKey = cfg.key;
  resetKitchenSearchState();

  kitchenCheckedState = { ...(menuSnapshotsByKey[cfg.key] || {}) };

  const titleEl = document.getElementById('kitchen-section-title');
  if (titleEl) {
    titleEl.textContent = `Kitchen Console - ${getSectionLabel(cfg.key)}`;
  }

  document.getElementById('kitchen-dashboard-view').style.display = 'none';
  document.getElementById('customer-data-view').style.display = 'none';
  document.getElementById('payment-details-view').style.display = 'none';
  document.getElementById('kitchen-orders-view').style.display = 'none';
  document.getElementById('kitchen-view').style.display = 'flex';

  renderKitchenMenu();

  if (pushToHistory) {
    history.pushState({ kitchenSubPage: 'menu-editor', menuKey: cfg.key }, '', `#kitchen-menu-${cfg.key}`);
  }
}

function enterKitchenMode() {
  if (!isKitchenMode) history.pushState({ kitchenMode: true }, '', '#kitchen');
  isKitchenMode = true;

  warmUpPushServer();
  resetKitchenSearchState();

  document.getElementById('home-dashboard-view').style.display = 'none';
  document.getElementById('customer-view').style.display = 'none';
  document.getElementById('customer-orders-view').style.display = 'none';

  document.getElementById('header-back-btn').style.display = 'inline-flex';
  
  document.getElementById('main-app-title-text').textContent = 'Foodies Point';
  document.getElementById('kitchen-version-badge').style.display = 'inline-block';
  document.getElementById('header-main-menu-btn').style.display = 'inline-flex';
  syncCustomerHeaderOrdersBtn();

  showKitchenDashboardHub(false);
  
  checkAppOnboarding();
  syncKitchenPushSubscription();
  listenForKitchenOrders();
}

function handleHeaderBack() {
  toggleAppDropdown(false);
  const custPage = document.getElementById('customer-data-view');
  const payPage = document.getElementById('payment-details-view');
  const ordersPage = document.getElementById('kitchen-orders-view');
  const kitchenMenuView = document.getElementById('kitchen-view');
  
  if ((custPage && custPage.style.display === 'flex') || 
      (payPage && payPage.style.display === 'flex') || 
      (ordersPage && ordersPage.style.display === 'flex')) {
    closeKitchenSubPage(true);
  } else if (isKitchenMode && kitchenMenuView && kitchenMenuView.style.display === 'flex') {
    closeKitchenMenuEditor(true);
  } else if (!isKitchenMode && currentAppView === 'customer-orders') {
    if (previousCustomerView === 'live-menu') {
      openMenuCategory(activeCustomerMenuKey, true);
    } else {
      showDashboard(true);
    }
  } else if (!isKitchenMode && currentAppView === 'live-menu') {
    showDashboard(true);
  } else {
    exitKitchenMode(true);
  }
}

function closeKitchenMenuEditor(triggerBack = true) {
  resetKitchenSearchState();
  if (isKitchenMode) {
    showKitchenDashboardHub(false);
  }
  if (triggerBack && window.location.hash.startsWith('#kitchen-menu-')) {
    history.back();
  }
}

function exitKitchenMode(triggerHistoryBack = true) {
  if (!isKitchenMode) return;
  isKitchenMode = false;

  resetKitchenSearchState();
  toggleAppDropdown(false);
  closeKitchenSubPage(false);
  if (triggerHistoryBack && window.location.hash.startsWith('#kitchen')) history.back();

  document.getElementById('kitchen-view').style.display = 'none';
  document.getElementById('kitchen-dashboard-view').style.display = 'none';
  
  document.getElementById('kitchen-version-badge').style.display = 'none';
  document.getElementById('header-main-menu-btn').style.display = 'none';
  
  checkAppOnboarding();
  showDashboard(false);

  if (db) {
    db.ref('orders').off();
  }
}

// ==========================================================================
// 15. DEDICATED KITCHEN SUB-PAGES
// ==========================================================================
function openKitchenOrdersPage() {
  toggleAppDropdown(false);
  resetKitchenSearchState();
  expandedKitchenOrderSections = {};
  history.pushState({ kitchenSubPage: 'orders' }, '', '#kitchen-orders');
  document.getElementById('kitchen-dashboard-view').style.display = 'none';
  document.getElementById('kitchen-view').style.display = 'none';
  document.getElementById('customer-data-view').style.display = 'none';
  document.getElementById('payment-details-view').style.display = 'none';
  document.getElementById('kitchen-orders-view').style.display = 'flex';
  renderKitchenOrdersAccordion();
}

function openCustomerDataPage() {
  toggleAppDropdown(false);
  resetKitchenSearchState();
  history.pushState({ kitchenSubPage: 'customers' }, '', '#kitchen-customers');
  document.getElementById('kitchen-dashboard-view').style.display = 'none';
  document.getElementById('kitchen-view').style.display = 'none';
  document.getElementById('kitchen-orders-view').style.display = 'none';
  document.getElementById('payment-details-view').style.display = 'none';
  document.getElementById('customer-data-view').style.display = 'flex';
  fetchAndRenderCustomerDirectory();
}

function openPaymentDetailsPage() {
  toggleAppDropdown(false);
  resetKitchenSearchState();
  history.pushState({ kitchenSubPage: 'payments' }, '', '#kitchen-payments');
  document.getElementById('kitchen-dashboard-view').style.display = 'none';
  document.getElementById('kitchen-view').style.display = 'none';
  document.getElementById('kitchen-orders-view').style.display = 'none';
  document.getElementById('customer-data-view').style.display = 'none';
  document.getElementById('payment-details-view').style.display = 'flex';
  fetchAndRenderPaymentLedger();
}

function closeKitchenSubPage(triggerBack = true) {
  resetKitchenSearchState();
  expandedKitchenOrderSections = {};
  document.getElementById('customer-data-view').style.display = 'none';
  document.getElementById('payment-details-view').style.display = 'none';
  document.getElementById('kitchen-orders-view').style.display = 'none';
  if (isKitchenMode) {
    showKitchenDashboardHub(false);
  }
  if (triggerBack && (window.location.hash === '#kitchen-customers' || window.location.hash === '#kitchen-payments' || window.location.hash === '#kitchen-orders')) {
    history.back();
  }
}

function clearPaymentLedger() {
  if (!db) return;
  if (confirm("Are you sure you want to wipe all billing records and order entries? This will reset the total ledger back to ₹0.")) {
    db.ref('orders').remove()
      .then(() => {
        alert("Payment ledger wiped clean!");
        fetchAndRenderPaymentLedger();
      })
      .catch((err) => console.error("Error clearing payment ledger:", err));
  }
}

function fetchAndRenderCustomerDirectory() {
  const container = document.getElementById('customer-directory-container');
  if (!container || !db) return;

  container.innerHTML = `<p style="text-align:center; padding: 30px; color:#666;">Fetching live directory...</p>`;

  db.ref('customers').once('value').then((snapshot) => {
    const customers = snapshot.val();
    if (!customers) {
      container.innerHTML = `<p style="text-align:center; padding: 30px; color:#666;">No customer version records synced yet.</p>`;
      return;
    }
    container.innerHTML = '';
    
    const customerArray = Object.values(customers).sort((a, b) => (b.lastSeen || 0) - (a.lastSeen || 0));
    
    customerArray.forEach((cust) => {
      const card = document.createElement('div');
      card.className = 'customer-data-card';
      const dateStr = cust.lastSeen ? new Date(cust.lastSeen).toLocaleDateString() : 'Recently';
      card.innerHTML = `
        <div>
          <h4 style="font-size:1.05rem; color:#2D2D2D; margin-bottom:3px;">${cust.name || 'Guest'}</h4>
          <div style="font-size:0.85rem; color:#666;">📞 <strong>${cust.mobile}</strong></div>
          <div style="font-size:0.75rem; color:#888; margin-top:2px;">Last Active: ${dateStr}</div>
        </div>
        <span class="version-badge">${cust.appVersion || 'Unknown'}</span>
      `;
      container.appendChild(card);
    });
  });
}

function fetchAndRenderPaymentLedger() {
  const container = document.getElementById('payment-ledger-container');
  if (!container || !db) return;

  container.innerHTML = `<p style="text-align:center; padding: 30px; color:#666;">Calculating payment ledger...</p>`;

  db.ref('orders').once('value').then((snapshot) => {
    const orders = snapshot.val();
    if (!orders) {
      container.innerHTML = `
        <div class="payment-summary-box">
          <div style="font-size:0.85rem; color:#666; text-transform:uppercase; font-weight:700;">Active Orders Billing Total</div>
          <div style="font-size:1.8rem; font-weight:800; color:#D9534F; margin:4px 0;">₹0</div>
          <div style="font-size:0.85rem; color:#2E7D32;">✔ 0 Orders Accepted</div>
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin: 16px 0 10px 0;">
          <h3 style="font-size:1rem; color:#2D2D2D; margin: 0;">Recent Billing Entries</h3>
          <button type="button" class="btn-clear-menu" onclick="clearPaymentLedger()" style="padding: 6px 12px; font-size: 0.8rem; width: auto; flex: none;">🗑️ Clear Entries</button>
        </div>
        <p style="text-align:center; padding: 30px; color:#666;">No active payment records found today.</p>
      `;
      return;
    }

    let totalRevenue = 0;
    let completedCount = 0;
    const orderRows = Object.values(orders);

    orderRows.forEach((o) => {
      if (o.status === 'ACCEPTED') {
        totalRevenue += (o.total || 0);
        completedCount++;
      }
    });

    container.innerHTML = `
      <div class="payment-summary-box">
        <div style="font-size:0.85rem; color:#666; text-transform:uppercase; font-weight:700;">Active Orders Billing Total</div>
        <div style="font-size:1.8rem; font-weight:800; color:#D9534F; margin:4px 0;">₹${totalRevenue}</div>
        <div style="font-size:0.85rem; color:#2E7D32;">✔ ${completedCount} Orders Accepted</div>
      </div>
      <div style="display: flex; justify-content: space-between; align-items: center; margin: 16px 0 10px 0;">
        <h3 style="font-size:1rem; color:#2D2D2D; margin: 0;">Recent Billing Entries</h3>
        <button type="button" class="btn-clear-menu" onclick="clearPaymentLedger()" style="padding: 6px 12px; font-size: 0.8rem; width: auto; flex: none;">🗑 Clear Entries</button>
      </div>
    `;

    orderRows.sort((a,b) => (b.timestamp || 0) - (a.timestamp || 0)).forEach((order) => {
      const row = document.createElement('div');
      row.className = 'customer-data-card';
      
      const dateStr = new Date(order.timestamp).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
      
      let totalDisplay = `₹${order.total}`;
      if (order.deliveryCharge > 0) {
        totalDisplay += ` (+ ₹${order.deliveryCharge} fee)`;
      }

      row.innerHTML = `
        <div style="flex: 1;">
          <div style="font-size:0.9rem; font-weight: 700; color:#2D2D2D;">${dateStr} <span style="font-weight: normal; color: #888; font-size: 0.75rem; margin-left: 4px;">(#${order.orderId})</span></div>
          <div style="font-size: 0.95rem; color: #D9534F; font-weight: 700; margin: 4px 0;">${totalDisplay}</div>
          <div style="font-size:0.8rem; color:#666;">👤 ${order.customerName || 'Guest'} (${order.customerMobile || 'N/A'})</div>
        </div>
        <span style="font-weight:700; font-size:0.85rem; color:#D9534F;">${order.status}</span>
      `;
      container.appendChild(row);
    });
  });
}

window.addEventListener('popstate', (e) => {
  if (isKitchenMode) {
    if (window.location.hash === '#kitchen') {
      closeKitchenSubPage(false);
    } else if (window.location.hash.startsWith('#kitchen-menu-')) {
      const menuKey = window.location.hash.replace('#kitchen-menu-', '');
      openKitchenMenuSection(menuKey, false);
    } else if (window.location.hash !== '#kitchen-customers' && window.location.hash !== '#kitchen-payments' && window.location.hash !== '#kitchen-orders') {
      exitKitchenMode(false);
    }
  } else {
    if (e.state && e.state.page === 'live-menu') {
      openMenuCategory(e.state.menuKey || 'daily', false);
    } else if (e.state && e.state.page === 'customer-orders') {
      openCustomerOrdersPage(false);
    } else {
      showDashboard(false);
    }
  }
});

// ==========================================================================
// 16. LIVE KITCHEN ORDER LISTENER (CLOSED DROPDOWNS BY DEFAULT + BADGE)
// ==========================================================================
let expandedKitchenOrderSections = {};
let latestKitchenOrdersSnapshot = null;

function toggleKitchenOrderSection(menuKey) {
  expandedKitchenOrderSections[menuKey] = !expandedKitchenOrderSections[menuKey];
  renderKitchenOrdersAccordion();
}

function renderKitchenOrdersAccordion() {
  const ordersContainer = document.getElementById('kitchen-orders-container');
  if (!ordersContainer) return;
  ordersContainer.innerHTML = '';

  const orders = latestKitchenOrdersSnapshot;
  if (!orders) {
    ordersContainer.innerHTML = `<p style="text-align:center; padding:20px; color:#666;">No active incoming orders.</p>`;
    return;
  }

  const ordersArray = Object.keys(orders).map(key => ({
    firebaseKey: key,
    ...orders[key]
  })).filter(order => !order.archived);

  if (ordersArray.length === 0) {
    ordersContainer.innerHTML = `<p style="text-align:center; padding:20px; color:#666;">No active incoming orders.</p>`;
    return;
  }

  ordersArray.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

  const groupedBySection = {};
  ordersArray.forEach((order) => {
    const mKey = (order.menuKey && MENU_CONFIGS[order.menuKey]) ? order.menuKey : 'daily';
    if (!groupedBySection[mKey]) groupedBySection[mKey] = [];
    groupedBySection[mKey].push(order);
  });

  Object.keys(MENU_CONFIGS).forEach((menuKey) => {
    const sectionOrders = groupedBySection[menuKey];
    if (!sectionOrders || sectionOrders.length === 0) return;

    const cfg = MENU_CONFIGS[menuKey];
    const sectionLabel = getSectionLabel(menuKey);
    const unattendedCount = sectionOrders.filter(o => o.status === 'PENDING').length;
    const isExpanded = !!expandedKitchenOrderSections[menuKey];

    const sectionBlock = document.createElement('div');
    sectionBlock.className = 'orders-dropdown-section';

    const headerBtn = document.createElement('button');
    headerBtn.type = 'button';
    headerBtn.className = `orders-dropdown-header${isExpanded ? ' is-open' : ''}`;
    headerBtn.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
    headerBtn.onclick = () => toggleKitchenOrderSection(menuKey);

    const badgeHtml = unattendedCount > 0
      ? `<span class="unattended-orders-badge">${unattendedCount}</span>`
      : '';

    headerBtn.innerHTML = `
      <span class="orders-dropdown-title">${cfg.icon} ${sectionLabel}</span>
      <span class="orders-dropdown-right">
        ${badgeHtml}
        <span class="orders-dropdown-chevron">${isExpanded ? '▲' : '▼'}</span>
      </span>
    `;
    sectionBlock.appendChild(headerBtn);

    const bodyEl = document.createElement('div');
    bodyEl.className = 'orders-dropdown-body';
    bodyEl.style.display = isExpanded ? 'block' : 'none';

    sectionOrders.forEach((order) => {
      const card = document.createElement('div');
      card.className = 'order-card';
      
      const itemsListHtml = order.items
        .map(i => `<p style="margin: 4px 0;"><strong>${i.quantity}x</strong> ${i.name}</p>`)
        .join('');

      const statusColors = {
        PENDING: '#EF6C00',
        ACCEPTED: '#2E7D32',
        REJECTED: '#C62828'
      };
      const statusColor = statusColors[order.status] || '#D9534F';

      const typeEmoji = order.orderType === 'Delivery' ? '🚚' : '🥡';
      const orderTypeHtml = `
        <div style="font-weight: 700; color: #1565C0; margin: 8px 0; background: #E3F2FD; display: inline-block; padding: 4px 10px; border-radius: 6px; font-size: 0.9rem;">
          ${typeEmoji} ${order.orderType} @ ${order.scheduledTime || 'N/A'}
        </div>
      `;

      let actionButtonsHtml = '';
      if (order.status === 'PENDING') {
        actionButtonsHtml = `
          <button class="btn-action btn-accept" onclick="acceptOrderTrigger('${order.firebaseKey}', '${order.orderType}', ${order.total})">Accept</button>
          <button class="btn-action btn-deny" onclick="rejectOrder('${order.firebaseKey}')">Reject</button>
        `;
      } else {
        actionButtonsHtml = `
          <button class="btn-action" style="background: #EAEAEA; color: #555;" onclick="removeTicket('${order.firebaseKey}')">Remove Ticket</button>
        `;
      }

      const dateStr = new Date(order.timestamp).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
      
      let totalDisplay = `₹${order.total}`;
      if (order.deliveryCharge > 0) {
        totalDisplay += ` <span style="font-size:0.8rem; font-weight:normal; color:#666;">(Includes ₹${order.deliveryCharge} fee)</span>`;
      }

      card.innerHTML = `
        <div class="order-header">
          <div>
            <div style="font-size: 0.95rem; font-weight: 700; color: #2D2D2D;">${dateStr}</div>
            <div style="font-size: 0.75rem; color: #888; margin-top: 2px;">Order ID: #${order.orderId}</div>
            <div style="font-size: 0.85rem; color: #444; margin-top: 6px; font-weight: 500;">
              👤 <strong>${order.customerName || 'Guest'}</strong> (${order.customerMobile || 'N/A'})
            </div>
          </div>
          <span style="color: ${statusColor}; font-weight: 700;">${order.status}</span>
        </div>
        ${orderTypeHtml}
        <div class="order-body" style="margin: 6px 0 12px 0;">
          ${itemsListHtml}
          <p style="margin-top: 8px; font-weight: bold;">Total: ${totalDisplay}</p>
        </div>
        <div class="order-actions">
          ${actionButtonsHtml}
        </div>
      `;

      bodyEl.appendChild(card);
    });

    sectionBlock.appendChild(bodyEl);
    ordersContainer.appendChild(sectionBlock);
  });
}

function listenForKitchenOrders() {
  if (!db) return;
  
  db.ref('orders').on('value', (snapshot) => {
    latestKitchenOrdersSnapshot = snapshot.val();
    renderKitchenOrdersAccordion();
  });
}

// ==========================================================================
// 17. TARGETED ORDER ACTIONS
// ==========================================================================
let pendingAcceptance = null;

function acceptOrderTrigger(firebaseKey, orderType, currentTotal) {
  if (orderType === 'Delivery') {
    pendingAcceptance = { key: firebaseKey, originalTotal: currentTotal };
    document.getElementById('kitchen-delivery-fee-input').value = "";
    document.getElementById('delivery-charge-modal').style.display = 'flex';
  } else {
    processOrderAcceptance(firebaseKey, 0);
  }
}

function closeDeliveryChargeModal() {
  document.getElementById('delivery-charge-modal').style.display = 'none';
  pendingAcceptance = null;
}

function confirmDeliveryAcceptance() {
  const feeInput = document.getElementById('kitchen-delivery-fee-input').value;
  const charge = parseInt(feeInput) || 0;
  
  processOrderAcceptance(pendingAcceptance.key, charge);
  closeDeliveryChargeModal();
}

async function processOrderAcceptance(firebaseKey, deliveryCharge) {
  if (!db) return;
  try {
    const snap = await db.ref(`orders/${firebaseKey}`).once('value');
    const order = snap.val();
    if (!order) return;

    const newTotal = order.total + deliveryCharge;

    await db.ref(`orders/${firebaseKey}`).update({ 
      status: 'ACCEPTED',
      deliveryCharge: deliveryCharge,
      total: newTotal
    });
    
    const targetSub = await resolveTargetSubscription(order);
    if (targetSub) {
      let pushMessage = `Hi ${order.customerName}, your order #${order.orderId} has been accepted and will be ready at ${order.scheduledTime}! Total is ₹${newTotal}.`;
      if (deliveryCharge > 0) {
         pushMessage = `Hi ${order.customerName}, your order #${order.orderId} is accepted for ${order.scheduledTime}! Total is ₹${newTotal} (includes ₹${deliveryCharge} delivery fee).`;
      }
      sendTargetedRenderPush(targetSub, "Order Accepted ✅", pushMessage);
    }
  } catch (error) {
    console.error("Error accepting order:", error);
    alert("Could not update order status.");
  }
}

async function rejectOrder(firebaseKey) {
  if (!db) return;
  if (confirm("Reject this order? The customer will be notified.")) {
    try {
      await db.ref(`orders/${firebaseKey}`).update({ status: 'REJECTED' });
      
      const snap = await db.ref(`orders/${firebaseKey}`).once('value');
      const order = snap.val();
      if (order) {
        const targetSub = await resolveTargetSubscription(order);
        if (targetSub) {
          sendTargetedRenderPush(targetSub, "Order Rejected ❌", `Sorry ${order.customerName}, your order #${order.orderId} was declined by the kitchen.`);
        }
      }
    } catch (error) {
      console.error("Error rejecting order:", error);
      alert("Could not update order status.");
    }
  }
}

async function removeTicket(firebaseKey) {
  if (!db) return;
  try {
    await db.ref(`orders/${firebaseKey}`).update({ archived: true });
  } catch (error) {
    console.error("Error removing ticket from screen:", error);
  }
}

// ==========================================================================
// 18. INITIALIZE APP ON DOM READY
// ==========================================================================
function initFoodiesPoint() {
  warmUpPushServer();
  enforceInstallGate();
  initSecretTitleSlider();
  initCustomMenuScrollbar();
  checkDaily6PMReset();
  
  updateCustomerPresence();
  
  loadSectionSettings();
  loadDynamicMenuCatalog();
  listenForCustomerLiveMenu();
  renderCustomerOrderHistory();
  listenForCustomerOrderUpdates();
  
  autoSyncPushToken();

  setInterval(() => {
    checkDaily6PMReset();
    if (!isKitchenMode && currentAppView === 'live-menu' && activeCustomerMenuKey === 'daily') {
      renderCustomerMenuFromSnapshot(menuSnapshotsByKey.daily);
    }
  }, 30000);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initFoodiesPoint);
} else {
  initFoodiesPoint();
}
