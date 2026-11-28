// HearthLedger data: the Marlowe household's November 2026 budget.
// One seed object, one source of truth. Nothing here is fetched: every
// figure the site shows is computed from SEED (or from the user's edits
// of it, kept in localStorage). "Spent" is never stored — it is always
// summed from the transaction list, so the dashboard, budgets and reports
// can never disagree with each other.

export const MONTH_LABEL = 'November 2026';

export const HOUSEHOLD = {
  name: 'The Marlowe Household',
  members: 'Maya & Daniel Marlowe, and Leo (8)',
  currency: 'USD',
};

export const CATEGORIES = [
  { id: 'housing', label: 'Housing', color: '#166534', budget: 1850 },
  { id: 'groceries', label: 'Groceries', color: '#15803d', budget: 720 },
  { id: 'transport', label: 'Transport', color: '#0e7490', budget: 380 },
  { id: 'utilities', label: 'Utilities', color: '#b45309', budget: 260 },
  { id: 'dining', label: 'Dining Out', color: '#be123c', budget: 220 },
  { id: 'kids', label: 'Kids & School', color: '#6d28d9', budget: 300 },
  { id: 'health', label: 'Health', color: '#0369a1', budget: 180 },
  { id: 'fun', label: 'Fun & Leisure', color: '#a16207', budget: 150 },
];

export const INCOME_SOURCES = [
  { label: "Maya's salary (teacher)", amount: 3400 },
  { label: "Daniel's salary (electrician)", amount: 2450 },
];

export const SEED_TRANSACTIONS = [
  // income
  { id: 't01', date: '2026-11-01', description: "Maya's salary — November", category: 'income', amount: 3400 },
  { id: 't02', date: '2026-11-01', description: "Daniel's salary — November", category: 'income', amount: 2450 },
  // housing
  { id: 't03', date: '2026-11-01', description: 'Rent — 14 Willow Lane', category: 'housing', amount: -1850 },
  // transport
  { id: 't04', date: '2026-11-01', description: 'Monthly bus pass — Daniel', category: 'transport', amount: -60 },
  { id: 't05', date: '2026-11-02', description: 'Fuel — Shell, 32 L', category: 'transport', amount: -45 },
  // groceries
  { id: 't06', date: '2026-11-03', description: 'GreenMart — weekly shop', category: 'groceries', amount: -142.30 },
  { id: 't07', date: '2026-11-03', description: 'School lunch money — Leo', category: 'kids', amount: -85 },
  // health
  { id: 't08', date: '2026-11-04', description: 'Pharmacy — cold medicine', category: 'health', amount: -28.40 },
  // utilities
  { id: 't09', date: '2026-11-05', description: 'Electricity bill — October', category: 'utilities', amount: -96.40 },
  // dining
  { id: 't10', date: '2026-11-06', description: 'Pizza night — Bella Napoli', category: 'dining', amount: -48.60 },
  // groceries
  { id: 't11', date: '2026-11-07', description: 'GreenMart — weekly shop', category: 'groceries', amount: -96.45 },
  // utilities
  { id: 't12', date: '2026-11-08', description: 'Water bill — October', category: 'utilities', amount: -38.20 },
  // fun
  { id: 't13', date: '2026-11-08', description: 'Cinema — family film, 3 tickets', category: 'fun', amount: -32 },
  // transport
  { id: 't14', date: '2026-11-09', description: 'Fuel — Shell, 29 L', category: 'transport', amount: -42 },
  { id: 't15', date: '2026-11-09', description: 'Streaming — movies & shows', category: 'fun', amount: -15.99 },
  // utilities
  { id: 't16', date: '2026-11-10', description: 'Internet — fibre 200 Mbps', category: 'utilities', amount: -59.99 },
  // kids
  { id: 't17', date: '2026-11-11', description: 'School books — Leo, term 2', category: 'kids', amount: -64.99 },
  // groceries
  { id: 't18', date: '2026-11-12', description: 'GreenMart — weekly shop', category: 'groceries', amount: -118.20 },
  { id: 't19', date: '2026-11-12', description: 'Mobile plan — Maya', category: 'utilities', amount: -45 },
  // dining
  { id: 't20', date: '2026-11-13', description: 'Dinner out — The Copper Pot', category: 'dining', amount: -62.40 },
  // transport
  { id: 't21', date: '2026-11-14', description: 'Parking — city centre', category: 'transport', amount: -12 },
  // health
  { id: 't22', date: '2026-11-15', description: 'Dentist check-up — Leo', category: 'health', amount: -120 },
  // groceries
  { id: 't23', date: '2026-11-16', description: 'GreenMart — weekly shop', category: 'groceries', amount: -87.60 },
  // transport
  { id: 't24', date: '2026-11-17', description: 'Fuel — Shell, 27 L', category: 'transport', amount: -38.50 },
  // kids
  { id: 't25', date: '2026-11-18', description: 'Football kit — Leo', category: 'kids', amount: -72.50 },
  // dining
  { id: 't26', date: '2026-11-20', description: 'Lunch — work canteen, Daniel', category: 'dining', amount: -35.75 },
  // groceries
  { id: 't27', date: '2026-11-21', description: 'GreenMart — weekly shop', category: 'groceries', amount: -104.15 },
  // fun
  { id: 't28', date: '2026-11-22', description: 'Board game — Catan, family night', category: 'fun', amount: -46.50 },
  // transport
  { id: 't29', date: '2026-11-24', description: 'Fuel — Shell, 30 L', category: 'transport', amount: -41 },
  // groceries
  { id: 't30', date: '2026-11-25', description: 'GreenMart — weekly shop', category: 'groceries', amount: -76.80 },
  // dining
  { id: 't31', date: '2026-11-26', description: 'Takeaway — Thai, Friday night', category: 'dining', amount: -54.20 },
];

export const SEED_GOALS = [
  { id: 'g1', name: 'Emergency fund', note: 'Three months of essentials, kept in a separate savings account.', target: 6000, saved: 4250 },
  { id: 'g2', name: 'Family holiday', note: 'A week by the sea next summer — train, cottage, and ice cream.', target: 2400, saved: 1180 },
  { id: 'g3', name: 'New car deposit', note: 'Replacing the 2011 hatchback before it gives up for good.', target: 8000, saved: 2050 },
];

export const SEED_BILLS = [
  { id: 'b1', name: 'Rent — 14 Willow Lane', due: '2026-12-01', amount: 1850, status: 'upcoming' },
  { id: 'b2', name: 'School lunch money — Leo', due: '2026-12-03', amount: 85, status: 'upcoming' },
  { id: 'b3', name: 'Electricity bill', due: '2026-12-05', amount: 95, status: 'upcoming' },
  { id: 'b4', name: 'Internet — fibre 200 Mbps', due: '2026-12-10', amount: 59.99, status: 'upcoming' },
  { id: 'b5', name: 'Mobile plan — Maya', due: '2026-12-12', amount: 45, status: 'upcoming' },
];

export const MONTHLY_HISTORY = [
  { month: 'Jun', income: 5850, spent: 3480 },
  { month: 'Jul', income: 5850, spent: 3720 },
  { month: 'Aug', income: 5850, spent: 3905 },
  { month: 'Sep', income: 5850, spent: 3540 },
  { month: 'Oct', income: 5850, spent: 3690 },
  { month: 'Nov', income: 5850, spent: 3619.92 },
];

// ---- state ---------------------------------------------------------------

const STORAGE_KEY = 'hearthledger-v1';

function cloneSeed() {
  return {
    transactions: SEED_TRANSACTIONS.map((t) => ({ ...t })),
    budgets: Object.fromEntries(CATEGORIES.map((c) => [c.id, c.budget])),
    goals: SEED_GOALS.map((g) => ({ ...g })),
  };
}

function loadStored() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions) || !parsed.budgets || !Array.isArray(parsed.goals)) return null;
    return parsed;
  } catch {
    return null; // storage blocked or corrupt: fall back to the seed, site keeps working
  }
}

export let state = loadStored() ?? cloneSeed();

export function saveState() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // storage unavailable (private mode, hosting sandbox): edits live in memory only
  }
}

export function resetState() {
  state = cloneSeed();
  saveState();
}

// ---- aggregation: every figure on the site comes from these ---------------

export function totalIncome() {
  return state.transactions.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
}

export function totalSpent() {
  return state.transactions.filter((t) => t.amount < 0).reduce((s, t) => s - t.amount, 0);
}

export function spentByCategory(categoryId) {
  return state.transactions
    .filter((t) => t.category === categoryId && t.amount < 0)
    .reduce((s, t) => s - t.amount, 0);
}

export function budgetFor(categoryId) {
  const value = state.budgets[categoryId];
  return typeof value === 'number' && Number.isFinite(value) ? value : 0;
}

export function totalBudget() {
  return CATEGORIES.reduce((s, c) => s + budgetFor(c.id), 0);
}

export function categoryLabel(categoryId) {
  if (categoryId === 'income') return 'Income';
  const found = CATEGORIES.find((c) => c.id === categoryId);
  return found ? found.label : 'Other';
}

export function categoryColor(categoryId) {
  const found = CATEGORIES.find((c) => c.id === categoryId);
  return found ? found.color : '#78716c';
}

// ---- formatting -----------------------------------------------------------

export function fmtMoney(amount) {
  const sign = amount < 0 ? '−' : '';
  return `${sign}$${Math.abs(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function fmtSigned(amount) {
  return amount < 0 ? `−$${Math.abs(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    : `+$${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function fmtDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[m - 1]} ${d}, ${y}`;
}

export function pct(numerator, denominator) {
  if (!denominator) return 0;
  return Math.round((numerator / denominator) * 100);
}

export function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
