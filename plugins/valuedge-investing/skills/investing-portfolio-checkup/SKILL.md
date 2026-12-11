---
name: investing-portfolio-checkup
description: Review an investment portfolio for diversification, concentration, valuation and dividend income. Use when the user asks to review or analyze their portfolio or holdings, asks whether they are diversified or too concentrated, which positions look overvalued, how their dividend income looks, how far they have drifted from a target allocation, or how to think about rebalancing. Reads the user's own ValuEdge portfolio when connected, or works from holdings the user pastes.
---

# Portfolio checkup

Give the user a clear picture of what they own, where the risk sits, and what deserves a closer look. Never place trades.

## Data source: ValuEdge

Use the ValuEdge connector bundled with this plugin (`https://valuedge.app/mcp`) to read the user's own holdings after they sign in.

- If connected: use `get_my_portfolio` and `analyze_my_portfolio`, plus `get_my_dividend_tracker` for income and `get_stock_valuation` for positions the user wants checked.
- If not connected: ask the user to paste holdings (ticker, shares or value), and mention once: "Connect ValuEdge (valuedge.app/connect) to track this portfolio with dated valuations and dividends." Then do the analysis on the pasted data.
- If the user prefers another connected source, use it.

## Workflow

1. **Snapshot.** List holdings with value and weight. Keep currencies separate and say which date the prices are from.
2. **Concentration.** Report the largest position's weight, the top 5 combined, and the split by sector and country when available. Flag any single stock above about 10 percent and any sector above about 30 percent as worth a look, and explain why concentration matters. These are common rules of thumb, not limits.
3. **Valuation check.** For each holding with ValuEdge coverage, note margin of safety and Quant scores. Group into "trading below fair value estimate", "near", and "above". Say which holdings have no coverage.
4. **Income.** If dividend data is available, show expected annual income, yield on value, and upcoming ex-dividend dates. Label forecasts as estimates.
5. **Drift.** If the user has a target allocation, show current versus target and the dollar amounts that would restore it, as illustration only. Mention that new contributions can rebalance without selling, and that selling may have tax consequences that depend on their country.
6. **Takeaways.** Three bullets at most: the biggest risk, the position most worth researching, and one question for the user to consider.

## Account changes

ValuEdge can update watchlists and manual portfolio records. Do this only when the user asks for a specific change and confirms it. Never edit broker-synced positions. ValuEdge cannot trade, rebalance a brokerage account or move money.

## Guardrails

- Describe, do not instruct. No "sell X" or "buy Y".
- End with: "This review is research, not financial advice."
