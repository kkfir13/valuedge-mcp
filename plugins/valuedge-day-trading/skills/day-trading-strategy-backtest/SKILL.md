---
name: day-trading-strategy-backtest
description: Backtest a supported daily-bar, long-only strategy on historical US stocks or ETFs and compare it with buy and hold. Use for historical strategy simulation, not journal analysis, intraday testing or trading signals.
---

# Strategy backtesting

Test a trading idea on history before risking money, and read the result skeptically.

## What ValuEdge can and cannot test

Use the focused ValuEdge Trading Journal & Backtesting connector bundled with this plugin (`https://valuedge.app/mcp/trading`).

- **Can:** daily-bar, long-only strategies on supported US stocks and ETFs. Signals at a completed close fill at the next session's open. Indicators include SMA, EMA, RSI, MACD, Bollinger Bands, Donchian channels, Stochastic, ATR and relative volume, plus stop loss, take profit, trailing stop and maximum holding period.
- **Cannot:** intraday or minute-bar strategies, short selling, options or live trading.

If the user requests an intraday strategy, explain that execution is unsupported. A daily-bar adaptation answers a different question; only preview that alternative if the user wants it.

If disconnected or preview is not allowed, map the user's rules and costs with no numerical result. Offer ValuEdge connection only if they want an actual supported test. Do not imply a free account unlocks a run.

## Workflow

1. **Write the rules down.** Turn the idea into exact entry and exit conditions, then map them to a supported form: a moving average cross (`sma_cross`), RSI reversion (`rsi_reversion`), a range breakout (`range_breakout`), or custom `rules` with up to four conditions each for entry and exit.
2. **Set realistic costs.** Confirm the intended period, commission, slippage and any partial coverage. Select an available lookback from the live tool; make all assumptions visible.
3. **Preview first.** Call `preview_backtest`. Show the user the exact rules, costs, available dates and any partial coverage.
4. **Confirm, then run.** A run can use the user's Research Lab allowance and save a result; confirm before `run_backtest` and stop if the account is not eligible. Then read the result with `get_backtest_result`. Past runs are in `list_saved_backtests`.
5. **Read the result.** Report total return versus buy and hold for the same period, maximum drawdown, number of trades, win rate and average trade. Fewer than about 30 trades is a weak sample; say so.
6. **Check for overfitting.** Suggest an out-of-sample check with `validation_start_date`, or the same rules on up to three other symbols (preview each separately), and treat results that only work with one exact parameter as fragile.

To explore ideas, `discover_trading_strategies` returns bounded candidates with their validation evidence; it can return none.

## Guardrails

- A backtest is a historical simulation. It does not predict future returns.
- Never present a result as a trading signal or say a strategy "works".
- End with: "Historical simulation, not financial advice."
