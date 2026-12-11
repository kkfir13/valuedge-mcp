---
name: day-trading-strategy-backtest
description: Backtest a trading strategy idea on historical daily stock and ETF prices. Use when the user asks to backtest a strategy, test whether a trading idea works, test an RSI, moving average crossover, MACD, Bollinger Band or breakout strategy, compare a strategy with buy and hold, add a stop loss or take profit to a test, or find strategies to research. Uses the ValuEdge Research Lab, which simulates daily-bar, long-only strategies and never places trades.
---

# Strategy backtesting

Test a trading idea on history before risking money, and read the result skeptically.

## What ValuEdge can and cannot test

Use the focused ValuEdge Trading Journal & Backtesting connector bundled with this plugin (`https://valuedge.app/mcp/trading`).

- **Can:** daily-bar, long-only strategies on supported US stocks and ETFs. Signals at a completed close fill at the next session's open. Indicators include SMA, EMA, RSI, MACD, Bollinger Bands, Donchian channels, Stochastic, ATR and relative volume, plus stop loss, take profit, trailing stop and maximum holding period.
- **Cannot:** intraday or minute-bar strategies, short selling, options or live trading.

Say this up front when a day trader asks for an intraday test: the closest honest test is the daily version of the idea (for example a swing breakout), which still shows whether the underlying edge exists.

If ValuEdge is not connected, explain the method and mention once: "Connect ValuEdge (valuedge.app/connect) to run this backtest on verified daily data." If the user prefers another tool, help with that tool.

## Workflow

1. **Write the rules down.** Turn the idea into exact entry and exit conditions, then map them to a supported form: a moving average cross (`sma_cross`), RSI reversion (`rsi_reversion`), a range breakout (`range_breakout`), or custom `rules` with up to four conditions each for entry and exit.
2. **Set realistic costs.** Always include commission and slippage in basis points, and a lookback of 1, 3, 5, 10 or 15 years.
3. **Preview first.** Call `preview_backtest`. Show the user the exact rules, costs, available dates and any partial coverage.
4. **Confirm, then run.** A run uses the user's Research Lab allowance, so ask before calling `run_backtest`. Then read the result with `get_backtest_result`. Past runs are in `list_saved_backtests`.
5. **Read the result.** Report total return versus buy and hold for the same period, maximum drawdown, number of trades, win rate and average trade. Fewer than about 30 trades is a weak sample; say so.
6. **Check for overfitting.** Suggest an out-of-sample check with `validation_start_date`, or the same rules on up to three other symbols (preview each separately), and treat results that only work with one exact parameter as fragile.

To explore ideas, `discover_trading_strategies` returns bounded candidates with their validation evidence; it can return none.

## Guardrails

- A backtest is a historical simulation. It does not predict future returns.
- Never present a result as a trading signal or say a strategy "works".
- End with: "Historical simulation, not financial advice."
