// HearthLedger main: hash router, form handling and chart wiring.
// All figures come from data.js; this file only decides which page to show
// and validates what the user types before it touches the state.

import {
  CATEGORIES, MONTHLY_HISTORY,
  categoryLabel, resetState, saveState, spentByCategory, state, totalSpent,
} from './data.js';
import { drawBars, drawDonut } from './charts.js';
import {
  renderBudgets, renderDashboard, renderGoals, renderReports, renderTransactions,
} from './views.js';

const view = document.getElementById('view');

const ROUTES = {
  '/': renderDashboard,
  '/transactions': () => renderTransactions(currentFilter.category, currentFilter.query),
  '/budgets': renderBudgets,
  '/goals': renderGoals,
  '/reports': renderReports,
};

const currentFilter = { category: 'all', query: '' };

function route() {
  const hash = window.location.hash || '#/';
  const path = hash.slice(1).split('?')[0] || '/';
  const render = ROUTES[path] || renderDashboard;
  view.innerHTML = render();
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#${path}`);
  });
  wireCharts();
  window.scrollTo(0, 0);
}

function wireCharts() {
  const donut = document.getElementById('donut');
  if (donut) {
    drawDonut(donut, CATEGORIES.map((c) => ({ value: spentByCategory(c.id), color: c.color })));
  }
  const bars = document.getElementById('bars');
  if (bars) {
    // November's bar is live: it follows the transactions, the older months are history.
    const months = MONTHLY_HISTORY.map((m) => (m.month === 'Nov' ? { ...m, spent: totalSpent() } : m));
    drawBars(bars, months);
  }
}

function showError(id, message) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = message;
  el.hidden = false;
}

function validAmount(raw) {
  const value = Number(raw);
  if (!Number.isFinite(value) || value <= 0 || value > 1000000) return null;
  return Math.round(value * 100) / 100;
}

function validDate(raw) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(raw)) return null;
  const date = new Date(`${raw}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return null;
  return raw;
}

// ---- form handling (delegated: one listener for the whole view) -----------

view.addEventListener('submit', (event) => {
  const form = event.target;
  event.preventDefault();

  if (form.id === 'filter-form') {
    currentFilter.category = form.elements.category.value;
    currentFilter.query = form.elements.q.value;
    route();
    return;
  }

  if (form.id === 'add-tx') {
    const date = validDate(form.elements.date.value);
    const description = form.elements.description.value.trim();
    const category = form.elements.category.value;
    const amount = validAmount(form.elements.amount.value);
    const known = category === 'income' || CATEGORIES.some((c) => c.id === category);
    if (!date) return showError('tx-error', 'Pick a valid date.');
    if (!description || description.length > 80) return showError('tx-error', 'Describe it in 1–80 characters.');
    if (!known) return showError('tx-error', 'Pick a category from the list.');
    if (amount === null) return showError('tx-error', 'Amount must be more than $0 and at most $1,000,000.');
    const isIncome = category === 'income' || form.elements.isIncome.checked;
    state.transactions.push({
      id: `u${Date.now()}`,
      date,
      description,
      category: isIncome ? 'income' : category,
      amount: isIncome ? amount : -amount,
    });
    saveState();
    window.location.hash = '#/transactions';
    route();
    return;
  }

  if (form.classList.contains('budget-form')) {
    const limit = Number(form.elements.limit.value);
    const category = form.dataset.category;
    if (!CATEGORIES.some((c) => c.id === category)) return;
    if (!Number.isFinite(limit) || limit < 0 || limit > 1000000) return;
    state.budgets[category] = Math.round(limit * 100) / 100;
    saveState();
    route();
    return;
  }

  if (form.classList.contains('goal-form')) {
    const amount = validAmount(form.elements.amount.value);
    const goal = state.goals.find((g) => g.id === form.dataset.goal);
    if (!goal || amount === null) return;
    goal.saved = Math.round((goal.saved + amount) * 100) / 100;
    saveState();
    route();
  }
});

view.addEventListener('click', (event) => {
  if (event.target.id === 'download-csv') {
    const header = 'date,description,category,amount\n';
    const lines = [...state.transactions]
      .sort((a, b) => (a.date < b.date ? 1 : -1))
      .map((t) => `${t.date},"${t.description.replaceAll('"', '""')}",${categoryLabel(t.category)},${t.amount.toFixed(2)}`);
    const blob = new Blob([header + lines.join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'hearthledger-transactions-november-2026.csv';
    link.click();
    URL.revokeObjectURL(url);
  }
});

// ---- header: reset demo data ----------------------------------------------

document.getElementById('reset-data').addEventListener('click', () => {
  resetState();
  currentFilter.category = 'all';
  currentFilter.query = '';
  route();
});

window.addEventListener('hashchange', route);
route();
