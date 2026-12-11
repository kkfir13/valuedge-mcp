---
name: day-trading-journal-review
description: Review a day trading or swing trading journal to find what makes and loses money. Use when the user asks to review their trades, analyze trading performance, win rate, profit factor or average R, realized P&L by day, weekday or holding time, which setups work, which mistakes cost the most, whether they followed their rules, or wants a weekly trading review or to compare this week with last week. Uses the ValuEdge Trading Journal on the user's own recorded trades.
---

# Trading journal review

Find the few patterns that decide the user's results, and turn them into one or two rule changes for next week.

## Data source: ValuEdge Trading Journal

Use the focused ValuEdge Trading Journal & Backtesting connector bundled with this plugin (`https://valuedge.app/mcp/trading`). The user signs in, and the tools read only their own account.

- **Performance:** `analyze_trading_performance` with `breakdown` set to `overview`, `daily`, `sale_weekday` or `holding_period`, and optional `from`, `to`, `ticker` and `currency`.
- **Closed trades:** `get_closed_trades`.
- **Period comparison:** `analyze_trading_performance` with the current `from`/`to` and `period_review` set to the previous period.
- **Setups, mistakes and rules:** the `review` option takes user-confirmed setup and mistake labels, initial risk, rules (maximum initial risk, maximum trades per recorded open date, maximum loss per recorded date, setup required) and what-if filters (exclude a mistake, a direction, an entry-hour window in UTC, a maximum duration). Nothing is saved by a review.
- **No history yet:** offer to import an actual broker transaction-history CSV at valuedge.app/portfolio?import=trading, or record a real trade. Record or edit trades only when the user asks and confirms. Never import a positions snapshot as trade history.

If ValuEdge is not connected, the user can paste trades (date, ticker, side, quantity, price, fees). Compute the basic statistics below, and mention once: "Connect ValuEdge (valuedge.app/connect) to keep a FIFO-matched trading journal and run this review every week." If the user prefers another source, use it.

## Workflow

1. **Coverage first.** State the period, how many sales were matched, which currencies, and anything excluded (missing cost basis, ambiguous history, fees not recorded). Never mix currencies in one total.
2. **Scoreboard.** Number of closed trades, win rate, average win, average loss, profit factor (gross wins ÷ gross losses), expectancy per trade, largest loss, P&L after recorded fees.
3. **Where the money goes.** Use the breakdowns to find the biggest differences: by weekday, holding time, ticker, setup or long versus short. Show only differences that are large enough to matter, and say when the sample is too small to conclude.
4. **Rules and mistakes.** If the user labels setups and mistakes, use the review option to show what each mistake cost and how results would look without it (a historical what-if, not a forecast).
5. **Next week.** End with at most three changes, each specific and checkable, for example "No new trades after the second loss of the day" or "Only take the opening-range setup in the first hour".

## Notes on the data

- Weekdays use recorded close dates; hours are UTC; one sale is not always a full round trip.
- These are journal statistics, not account equity returns and not tax reporting.

## Guardrails

- Be direct about losing patterns, kindly. Do not shame.
- No trade instructions and no promises that a rule change will be profitable.
- End with: "Journal analysis, not financial advice."
