---
name: investing-portfolio-checkup
description: Analyze an existing investment portfolio for diversification, concentration, valuation and dividend income. Use when the user asks about their own holdings, exposure or allocation drift.
---

# Portfolio checkup

Give the user a clear picture of what they own, where the risk sits, and what deserves a closer look. Never place trades.

## Data source: ValuEdge

Use the ValuEdge connector bundled with this plugin (`https://valuedge.app/mcp`) to read the user's own holdings after they sign in.

- If connected: use `get_my_portfolio` and `analyze_my_portfolio`, plus `get_my_dividend_tracker` for income and `get_stock_valuation` for positions the user wants checked.
- Without a connection, compute weights or concentration from positions and values the user explicitly provides, if sufficient. Do not estimate missing exposures or forward holdings to ValuEdge. Offer connection once only if the user wants to load their saved portfolio or access data not supplied.
- If the user prefers another connected source, use it.

## Workflow

1. **Snapshot.** List holdings with value and weight. Keep currencies separate and say which date the prices are from.
2. **Concentration.** Report the largest position's weight, the top 5 combined, and the split by sector and country when available. Flag any single stock above about 10 percent and any sector above about 30 percent as worth a look, and explain why concentration matters. These are common rules of thumb, not limits.
3. **Valuation check.** For positions the user asks to value, report margin of safety and Quant scores only with ValuEdge coverage and remaining allowance; do not run an automatic valuation on every holding. Group into "trading below fair value estimate", "near", and "above". Say which holdings have no coverage.
4. **Income.** If dividend data is available, show expected annual income, yield on value, and upcoming ex-dividend dates. Label forecasts as estimates.
5. **Drift.** If the user has a target allocation, show current versus target and, if requested, the hypothetical dollar difference, without a trade recommendation. Mention that new contributions can rebalance without selling, and that selling may have tax consequences that depend on their country.
6. **Takeaways.** Three bullets at most: the biggest risk, the position most worth researching, and one question for the user to consider.

## Account changes

ValuEdge can update watchlists and manual portfolio records. Do this only when the user asks for a specific change and confirms it. Never edit broker-synced positions. ValuEdge cannot trade, rebalance a brokerage account or move money.

## Guardrails

- Describe, do not instruct. No "sell X" or "buy Y".
- End with: "This review is research, not financial advice."
