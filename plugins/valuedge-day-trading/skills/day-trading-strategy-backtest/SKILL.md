---
name: day-trading-strategy-backtest
description: Preview and compare a supported long-only daily-bar backtest for a U.S. stock or ETF. Use for historical strategy simulation, trading costs, drawdown and buy-and-hold comparisons.
---

# Test a supported strategy

Use the declared Trading Journal & Backtesting connector for the Research Lab. Its simulations use daily bars for supported U.S. stocks and ETFs and model long-only strategies. If the user asks for minute bars, an intraday opening-range strategy, short execution or options, explain the actual scope. Offer a daily adaptation only when the user agrees it answers a different question.

1. Translate the user's entry and exit into the live schema. Specify the listing, evaluation period, commission, slippage, starting capital and sizing when needed. Preview supported rules with preview_backtest. Show the verified history dates, fill timing, exact parameters and which costs or protective exits the model applies. With ordinary daily signals the fill is at the next session open. Use the actual preview when a different supported exit mode applies.
2. A preview can use a limited account allowance. Use the server's available capability and limit response. An eligible signup Trial on the dedicated Trading connector can have a limited preview and run allowance. Standard runs require an eligible account. Research Lab coverage and allowances are separate from the Basic journal. On a limit, explain it once and retain whatever preview evidence is available.
3. Ask for confirmation of the symbol, dates, rules and costs before a saved run. Confirm any partial coverage separately. Use run_backtest with the exact preview fingerprint and a stable request identifier. If any parameter changes, obtain a new preview. Never retry with a new identifier for the same confirmed request.
4. Use get_backtest_result for a completed run and list_saved_backtests for the user's existing runs. Compare net return against the same-security buy-and-hold benchmark over the actual same period. Report trade count, drawdown, costs, and any holdout evidence. Label small samples and comparisons across different windows. Summarize a result as historical evidence rather than a prediction.

When disconnected, describe the test and its limitations without giving numerical results. Never claim that a simulation checks actual trades or places an order.
