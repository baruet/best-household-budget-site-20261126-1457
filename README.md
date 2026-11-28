# HearthLedger — Household Budget Site

[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/baruet/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/baruet/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)

A household budget site for the Marlowe family, November 2026 — built for the
[make.fun best household budget site bounty](https://make.fun/c/best-household-budget-site-20261126-1457).

## What it is

A working budget site that runs entirely from static files, with no network requests:

- **Dashboard** — November at a glance: income, spending, money left, a donut chart of
  spending by category, budget progress, upcoming bills, savings goals, latest transactions.
- **Transactions** — all 31 November transactions, filterable by category, searchable,
  plus a working add-transaction form (every total on the site updates at once).
- **Budgets** — eight category envelopes with spent-vs-budget bars; edit any monthly limit.
- **Goals** — three savings goals with progress bars and a working add-money form.
- **Reports** — six months of income vs spending as a bar chart, a per-category table,
  and three written insights.

All figures are fictional demo data for one household, kept consistent: "spent" is always
summed from the transaction list, so the dashboard, budgets and reports can never disagree.
Edits are stored only in the visitor's own browser (localStorage, with an in-memory fallback).

## Run it

```sh
node serve.ts        # app/ on http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored `vendor/makefun-frontend.ts`.

## License

MIT — see [LICENSE](LICENSE).
