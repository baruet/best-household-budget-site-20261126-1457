// HearthLedger views: one render function per page.
// Every figure comes from data.js aggregation, so all five pages always
// agree. User-entered text is escaped before it reaches the page.

import {
  CATEGORIES, HOUSEHOLD, MONTH_LABEL, MONTHLY_HISTORY, SEED_BILLS,
  budgetFor, categoryColor, categoryLabel, escapeHtml, fmtDate, fmtMoney,
  fmtSigned, pct, spentByCategory, state, totalBudget, totalIncome, totalSpent,
} from './data.js';

function progressBar(used, limit) {
  const share = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 0;
  const over = used > limit;
  const cls = over ? 'bar over' : share >= 85 ? 'bar warm' : 'bar';
  return `<div class="${cls}" role="progressbar" aria-valuenow="${share}" aria-valuemin="0" aria-valuemax="100">`
    + `<span style="width:${share}%"></span></div>`;
}

function statCard(label, value, note) {
  return `<article class="card stat"><p class="stat-label">${label}</p>`
    + `<p class="stat-value">${value}</p><p class="stat-note">${note}</p></article>`;
}

function transactionRow(t) {
  const sign = t.amount < 0 ? 'out' : 'in';
  return `<tr><td>${fmtDate(t.date)}</td><td>${escapeHtml(t.description)}</td>`
    + `<td><span class="tag" style="--tag:${categoryColor(t.category)}">${categoryLabel(t.category)}</span></td>`
    + `<td class="num ${sign}">${fmtSigned(t.amount)}</td></tr>`;
}

// ---- Dashboard -----------------------------------------------------------

export function renderDashboard() {
  const income = totalIncome();
  const spent = totalSpent();
  const left = income - spent;
  const recent = [...state.transactions].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 6);

  const budgetRows = CATEGORIES.map((c) => {
    const used = spentByCategory(c.id);
    const limit = budgetFor(c.id);
    return `<li class="budget-row"><span class="budget-name">${c.label}</span>`
      + `${progressBar(used, limit)}`
      + `<span class="num">${fmtMoney(used)} <small>of ${fmtMoney(limit)}</small></span></li>`;
  }).join('');

  const billRows = SEED_BILLS.map((b) => `<li class="bill-row"><span>${escapeHtml(b.name)}</span>`
    + `<span class="num">${fmtMoney(b.amount)} <small>due ${fmtDate(b.due)}</small></span></li>`).join('');

  const goalRows = state.goals.map((g) => {
    const share = pct(g.saved, g.target);
    return `<li class="goal-row"><span class="goal-name">${escapeHtml(g.name)}</span>`
      + `${progressBar(g.saved, g.target)}`
      + `<span class="num">${fmtMoney(g.saved)} <small>of ${fmtMoney(g.target)} · ${share}%</small></span></li>`;
  }).join('');

  return `
  <section class="hero">
    <h1>November, at a glance</h1>
    <p>${escapeHtml(HOUSEHOLD.name)} — ${escapeHtml(HOUSEHOLD.members)}. ${MONTH_LABEL} income, spending
    and savings, all in one place. Nothing here leaves your browser.</p>
  </section>
  <section class="stats">
    ${statCard('Income in November', fmtMoney(income), 'Two salaries, paid 1 November.')}
    ${statCard('Spent so far', fmtMoney(spent), `${pct(spent, income)}% of income.`)}
    ${statCard('Left to spend', fmtMoney(left), left >= 0 ? 'On track — that is the savings pot.' : 'Over income this month.')}
    ${statCard('Planned budget', fmtMoney(totalBudget()), 'Across 8 categories.')}
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>Where the money went</h2>
      <canvas id="donut" width="360" height="260" aria-label="Donut chart of spending by category"></canvas>
      <ul class="legend">${CATEGORIES.map((c) => {
        const used = spentByCategory(c.id);
        return `<li><span class="dot" style="background:${c.color}"></span>${c.label}`
          + ` <span class="num">${fmtMoney(used)}</span></li>`;
      }).join('')}</ul>
    </article>
    <article class="card">
      <h2>Budgets — November</h2>
      <ul class="rows">${budgetRows}</ul>
      <p class="card-link"><a href="#/budgets">Adjust a budget →</a></p>
    </article>
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>Bills coming up</h2>
      <ul class="rows">${billRows}</ul>
    </article>
    <article class="card">
      <h2>Savings goals</h2>
      <ul class="rows">${goalRows}</ul>
      <p class="card-link"><a href="#/goals">Add money to a goal →</a></p>
    </article>
  </section>
  <section class="card">
    <h2>Latest transactions</h2>
    <table class="tx"><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead>
    <tbody>${recent.map(transactionRow).join('')}</tbody></table>
    <p class="card-link"><a href="#/transactions">See all ${state.transactions.length} transactions →</a></p>
  </section>`;
}

// ---- Transactions ----------------------------------------------------------

export function renderTransactions(filterCategory = 'all', query = '') {
  const q = query.trim().toLowerCase();
  const list = [...state.transactions]
    .filter((t) => (filterCategory === 'all' || t.category === filterCategory || (filterCategory === 'income' && t.amount > 0)))
    .filter((t) => !q || t.description.toLowerCase().includes(q) || t.date.includes(q))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

  const options = ['all', 'income', ...CATEGORIES.map((c) => c.id)]
    .map((id) => `<option value="${id}"${id === filterCategory ? ' selected' : ''}>`
      + `${id === 'all' ? 'All categories' : categoryLabel(id)}</option>`).join('');

  return `
  <section class="hero"><h1>Transactions</h1>
    <p>Every dollar in and out in ${MONTH_LABEL}. Add one below and every total on the site updates at once.</p>
  </section>
  <section class="card">
    <form id="filter-form" class="filter-row" action="#/transactions" method="get">
      <label>Category
        <select id="filter-category" name="category">${options}</select>
      </label>
      <label>Search
        <input id="filter-query" name="q" type="search" value="${escapeHtml(query)}" placeholder="e.g. GreenMart">
      </label>
      <button class="btn" type="submit">Filter</button>
    </form>
    <p class="muted">${list.length} of ${state.transactions.length} transactions
      · income ${fmtMoney(totalIncome())} · spent ${fmtMoney(totalSpent())}</p>
    <div class="table-wrap"><table class="tx"><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead>
    <tbody>${list.length ? list.map(transactionRow).join('') : '<tr><td colspan="4">No transactions match that filter.</td></tr>'}</tbody></table></div>
  </section>
  <section class="card">
    <h2>Add a transaction</h2>
    <form id="add-tx" class="form-grid" novalidate>
      <label>Date <input name="date" type="date" value="2026-11-27" required></label>
      <label>What <input name="description" type="text" maxlength="80" placeholder="e.g. GreenMart — weekly shop" required></label>
      <label>Category
        <select name="category">${CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join('')}
        <option value="income">Income</option></select>
      </label>
      <label>Amount (USD) <input name="amount" type="number" min="0.01" max="1000000" step="0.01" placeholder="42.50" required></label>
      <label class="check"><input name="isIncome" type="checkbox"> This is money coming in</label>
      <p class="form-error" id="tx-error" role="alert" hidden></p>
      <button class="btn primary" type="submit">Add transaction</button>
    </form>
  </section>`;
}

// ---- Budgets ---------------------------------------------------------------

export function renderBudgets() {
  const cards = CATEGORIES.map((c) => {
    const used = spentByCategory(c.id);
    const limit = budgetFor(c.id);
    const remaining = limit - used;
    const share = pct(used, limit);
    const status = used > limit ? 'Over budget' : share >= 100 ? 'Fully used' : share >= 85 ? 'Almost there' : 'On track';
    return `<article class="card budget-card">
      <h2>${c.label}</h2>
      <p class="big">${fmtMoney(used)} <small>of ${fmtMoney(limit)}</small></p>
      ${progressBar(used, limit)}
      <p class="muted">${share}% used · ${remaining >= 0 ? `${fmtMoney(remaining)} left` : `${fmtMoney(-remaining)} over`} · ${status}</p>
      <form class="budget-form" data-category="${c.id}">
        <label>Monthly budget (USD)
          <input name="limit" type="number" min="0" max="1000000" step="1" value="${limit}" required>
        </label>
        <button class="btn" type="submit">Save budget</button>
      </form>
    </article>`;
  }).join('');

  return `
  <section class="hero"><h1>Budgets</h1>
    <p>Eight envelopes for November. Spent is counted from your transactions, so it can never drift
    from what you actually paid. Change a limit and the dashboard follows.</p>
  </section>
  <p class="muted">Total planned: ${fmtMoney(totalBudget())} of ${fmtMoney(totalIncome())} income
    · ${fmtMoney(totalIncome() - totalBudget())} left unbudgeted for savings.</p>
  <section class="grid-2">${cards}</section>`;
}

// ---- Goals -----------------------------------------------------------------

export function renderGoals() {
  const cards = state.goals.map((g) => {
    const share = pct(g.saved, g.target);
    return `<article class="card goal-card">
      <h2>${escapeHtml(g.name)}</h2>
      <p>${escapeHtml(g.note)}</p>
      <p class="big">${fmtMoney(g.saved)} <small>of ${fmtMoney(g.target)} · ${share}%</small></p>
      ${progressBar(g.saved, g.target)}
      <p class="muted">${fmtMoney(g.target - g.saved)} to go.</p>
      <form class="goal-form" data-goal="${g.id}">
        <label>Add to this goal (USD)
          <input name="amount" type="number" min="0.01" max="1000000" step="0.01" placeholder="50.00" required>
        </label>
        <button class="btn" type="submit">Add money</button>
      </form>
    </article>`;
  }).join('');

  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);

  return `
  <section class="hero"><h1>Savings goals</h1>
    <p>${fmtMoney(totalSaved)} saved toward ${fmtMoney(totalTarget)} across three goals.
    Add money to a goal and watch its bar move — the cash comes out of November's leftover.</p>
  </section>
  <section class="grid-2">${cards}</section>`;
}

// ---- Reports ---------------------------------------------------------------

export function renderReports() {
  const income = totalIncome();
  const spent = totalSpent();
  const avgSpent = MONTHLY_HISTORY.reduce((s, m) => s + m.spent, 0) / MONTHLY_HISTORY.length;
  const biggest = CATEGORIES.map((c) => ({ label: c.label, used: spentByCategory(c.id) }))
    .sort((a, b) => b.used - a.used)[0];

  const rows = CATEGORIES.map((c) => {
    const used = spentByCategory(c.id);
    return `<tr><td>${c.label}</td><td class="num">${fmtMoney(budgetFor(c.id))}</td>`
      + `<td class="num">${fmtMoney(used)}</td><td class="num">${fmtMoney(budgetFor(c.id) - used)}</td></tr>`;
  }).join('');

  return `
  <section class="hero"><h1>Reports — June to November 2026</h1>
    <p>Six months of the Marlowe household, side by side. Green is money in, amber is money out.</p>
  </section>
  <section class="card">
    <h2>Income vs spending</h2>
    <canvas id="bars" width="900" height="340" aria-label="Bar chart of income versus spending, June to November"></canvas>
    <p class="legend-line"><span class="dot" style="background:#166534"></span> Income
      &nbsp; <span class="dot" style="background:#d97706"></span> Spending</p>
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>What November taught us</h2>
      <ul class="insights">
        <li><strong>${escapeHtml(biggest.label)}</strong> is the biggest cost at ${fmtMoney(biggest.used)} — ${pct(biggest.used, spent)}% of all spending. Rent is fixed, so the lever is elsewhere.</li>
        <li>Average spending over six months is ${fmtMoney(avgSpent)} a month. November (${fmtMoney(spent)}) sits just under that average.</li>
        <li>With ${fmtMoney(income)} in and ${fmtMoney(spent)} out, November leaves ${fmtMoney(income - spent)} — enough to cover the holiday goal and still add to the emergency fund.</li>
      </ul>
    </article>
    <article class="card">
      <h2>November by category</h2>
      <table class="tx"><thead><tr><th>Category</th><th class="num">Budget</th><th class="num">Spent</th><th class="num">Left</th></tr></thead>
      <tbody>${rows}</tbody></table>
      <p class="card-link"><button class="btn" id="download-csv" type="button">Download transactions as CSV</button></p>
    </article>
  </section>`;
}
