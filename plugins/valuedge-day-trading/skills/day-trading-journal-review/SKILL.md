---
name: day-trading-journal-review
description: Review a trading journal and closed trades for realized P&L, win rate, profit factor, setup performance or rule checks. Use for a trading performance review or a week-over-week comparison, not a backtest.
---

# Trading journal review

Find the few patterns that decide the user's results, and turn them into one or two rule changes for next week.

## Data source: ValuEdge Trading Journal

Use the focused ValuEdge Trading Journal & Backtesting connector bundled with this plugin (`https://valuedge.app/mcp/trading`). The user signs in, and the tools read only their own account.

- **Performance:** `analyze_trading_performance` with `breakdown` set to `overview`, `daily`, `sale_weekday` or `holding_period`, and optional `from`, `to`, `ticker` and `currency`.
- **Closed trades:** `get_closed_trades`.
- **Period comparison:** `analyze_trading_performance` with the current `from`/`to` and `period_review: {from, to}` for the explicit prior period (advanced, subject to plan). If unavailable, offer a Basic overview, not an invented comparison.
- **Setups, mistakes and rules:** the `review` option takes user-confirmed setup and mistake labels, initial risk, rules (maximum initial risk, maximum trades per recorded open date, maximum loss per recorded date, setup required) and what-if filters (exclude a mistake, a direction, an entry-hour window in UTC, a maximum duration). Nothing is saved by a review.
- **No history yet:** offer to import an actual broker transaction-history CSV at valuedge.app/portfolio?import=trading, or record a real trade. Record or edit trades only when the user asks and confirms. Never import a positions snapshot as trade history.

If ValuEdge is not connected, summarize any trades the user explicitly provides in the conversation only. Ask for missing fields only if necessary; never request account credentials. Offer native connection once if the user wants a review of saved history. Basic review requires matched closed sales, not a paid plan.

## Workflow

1. **Coverage first.** State the period, how many sales were matched, which currencies, and anything excluded (missing cost basis, ambiguous history, fees not recorded). Never mix currencies in one total.
2. **Scoreboard.** Number of closed trades, win rate, average win, average loss, profit factor (gross wins ÷ gross losses), expectancy per trade, largest loss, realized P&L after recorded fees only where verified; otherwise distinguish gross P&L and incomplete fee coverage.
3. **Where the money goes.** Use the breakdowns to find the biggest differences: by weekday, holding time, ticker, setup or long versus short. Show only differences that are large enough to matter, and say when the sample is too small to conclude.
4. **Rules and mistakes.** If the user labels setups and mistakes, use the review option to show what each mistake cost and how results would look without it (a historical what-if, not a forecast).
5. **Next week.** Offer at most two rules for the user to consider, each specific and checkable, for example "No new trades after the second loss of the day" or "Only take the opening-range setup in the first hour".

## Notes on the data

- Weekdays use recorded close dates; hours are UTC; one sale is not always a full round trip.
- These are journal statistics, not account equity returns and not tax reporting.

## Guardrails

- Be direct about losing patterns, kindly. Do not shame.
- No trade instructions and no promises that a rule change will be profitable.
- End with: "Journal analysis, not financial advice."
