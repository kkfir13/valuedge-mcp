# Day Trading Journal & Prep by ValuEdge

**Build a U.S. stock watchlist for day trading, calculate position size, and review closed trades in ValuEdge.** Prepare a short watchlist using timestamped market evidence, work through the risk arithmetic, and compare actual executions with the plan you set.

## Try it in a conversation

| Task | Example |
| --- | --- |
| Position sizing | “For a hypothetical trade with a $250 risk budget, $50 entry, $49.20 stop, and $0.02 total slippage per share, show the position-size calculation.” |
| Premarket watchlist | “Build a U.S. stock watchlist with up to three names. Show the market session, evidence timestamps, and one level to monitor for each.” |
| Trading journal review | “Review my last five sessions of closed trades. Show matched executions, realized P&L by currency, and any missing fee evidence.” |
| Daily-bar backtest | “Preview a one-year, daily-bar QQQ RSI 30/60 strategy with costs. Show the fill assumptions before running anything.” |

## Access and coverage

- Position-sizing math works from the numbers you provide. It needs no ValuEdge connection.
- The market briefing and technical tools require ValuEdge sign-in. Coverage and allowance vary by tool and plan. Quotes and intraday indicators are timestamped snapshots for eligible U.S. listings. When intraday evidence is unavailable, review the latest verified completed session.
- Basic trading-journal review is available to signed-in Free accounts with matched trade history. Advanced period comparisons use the eligible account's plan or Trial. For an empty journal, use actual broker transaction history in ValuEdge or review a clearly identified example.
- Research Lab backtests simulate supported long-only strategies on daily bars. Preview and run allowances differ by account. The plugin checks the tool response before promising a run.

## Connected tool permissions

The three ValuEdge connectors can send product feedback to ValuEdge. The Trading Journal & Backtesting connector can also save and edit account records, clear journal content, and permanently delete eligible manual transaction records. The list below covers the connected tools, including actions outside the packaged Day Trading workflows.

- **Send feedback.** `send_feedback` on the market data, technical analysis, and trading connectors sends a product issue or suggestion to the ValuEdge team. Sending requires separate feedback permission for the connector and AI client, plus any approval required by Claude. Reports omit personal and financial data, tickers, credentials, prompts, and conversation transcripts. The Day Trading skills do not initiate feedback reports.
- **Add or import past trades.** `record_my_portfolio_transaction` can record a BUY or SELL that already occurred in a manual ValuEdge portfolio. It can preview a transaction CSV and save an approved import with separate authorization. An explicitly confirmed undo can delete only the records created by that exact import receipt. The Day Trading skills direct imports to ValuEdge's portfolio import flow.
- **Edit records or clear journal entries.** `edit_my_portfolio_transaction` can correct eligible manual entries or save, replace, or clear journal notes, tags, daily reviews, and plans. The Day Trading journal skill uses only the journal action after the user approves the exact annotation or plan and grants separate permission. A journal annotation may refer to a broker trade without changing the underlying execution.
- **Delete one manual transaction.** `remove_my_portfolio_transaction` can permanently delete a specific manually recorded BUY or SELL from a ValuEdge portfolio with write authorization and explicit confirmation. Imported and broker-synced transactions are excluded. The Day Trading skills do not call this tool.
- **Prepare or save historical simulations.** `preview_backtest` can prepare a bounded historical cache. `discover_trading_strategies` can compute and cache a historical study. `run_backtest` runs a confirmed simulation and saves its result to the user's ValuEdge account. The Day Trading skills preview a specified daily-bar strategy and require confirmation before saving the run.

These actions cannot place brokerage orders, move funds, make payments, publish content, or grant access to an account.

## Connections and data handling

This bundle contains four skills and three declared ValuEdge connections: Stock Market News & Data for market evidence, Technical Analysis for stock-level indicators, and Trading Journal & Backtesting for account-scoped trade records and simulations.

The skills contain instructions and run no local code. Claude sends the selected symbols, date windows, strategy parameters or explicitly authorized journal fields to the relevant ValuEdge connector. Position-sizing inputs stay in the conversation when no connector is needed. ValuEdge can retain account and saved journal data under its privacy policy, available in the listing. Review and preview use only the applicable account scope. Journal changes require a separate permission and confirmation of the exact change. The plugin has no order execution or fund transfer.
