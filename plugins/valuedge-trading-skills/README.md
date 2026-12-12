# Trading Skills by ValuEdge

Research stock trading setups, calculate risk, test historical strategies, and review trading performance with ValuEdge. A research and education toolkit for stock traders, from writing a measurable trading hypothesis to reviewing historical simulations and recorded trading behavior. It focuses on repeatable multi-day research, validation and improvement rather than trade signals or automated trading.

## Try these workflows
| Ask | What the plugin does |
| --- | --- |
| "Find U.S. stocks matching my daily RSI and moving-average rules. Show coverage." | Uses the supported technical screen and explains matching evidence. |
| "For a hypothetical $250 risk budget, $50 entry and $49.20 stop, calculate whole shares with $0.02 round-trip cost per share." | Shows local arithmetic without connecting an account. |
| "Preview a daily RSI strategy on QQQ with commission and slippage. Show the fill assumptions before running." | Previews the supported historical strategy; a saved run requires approval. |
| "Review my last 30 days of trading journal entries. Separate matched sales, cycles, fees and currencies." | Reads authorized records and reports evidence limits. |
| "Compare my saved backtests and audit whether the evidence is comparable." | Reviews existing results without automatically running another simulation. |
| "Help me draft a playbook and a weekly review checklist." | Produces a user-controlled plan and original educational exercises. |

## Connected tool permissions

The four ValuEdge connections expose tools that can send product feedback to ValuEdge. The Trading Journal & Backtesting connection also exposes tools that can save and edit account records, clear journal content, and permanently delete manually recorded transactions in ValuEdge. This section covers the full connector permissions, including tools the Trading Skills workflows do not call.

- **Send feedback.** `send_feedback` on all four connections can send a product issue report or suggestion to the ValuEdge team. Sending requires the user's separate feedback permission for that connector and AI client, and any approval required by Claude. Feedback must omit personal or financial information, ticker symbols, credentials, prompts, and conversation transcripts. Opting in to automatic structured feedback is separate from permitting a report for one task. The Trading Skills workflows do not send feedback automatically.
- **Add or import recorded transactions.** `record_my_portfolio_transaction` can add a BUY or SELL that already occurred to a manual ValuEdge portfolio. It can preview an attached transaction CSV, write the approved import with separate permission, or delete only the rows created by a specific import receipt after the user explicitly approves undo. The Trading Skills workflows direct imports to the ValuEdge website.
- **Edit or clear ValuEdge records.** `edit_my_portfolio_transaction` can correct eligible manually recorded trades or save, replace, or clear journal annotations, reviews, and plans. Journal notes can refer to broker trades. Broker-synced transaction details are protected from edits. The Trading Playbook skill uses this tool only to save a plan after the user approves the exact content and has granted write permission.
- **Permanently delete one manual transaction.** `remove_my_portfolio_transaction` can delete a specific manually recorded BUY or SELL from the user's ValuEdge portfolio after explicit confirmation and with write permission. It cannot delete imported or broker-synced transactions. The Trading Skills workflows do not call this tool.
- **Prepare and save historical simulations.** `preview_backtest` can prepare a historical-data cache without saving a simulation. `discover_trading_strategies` can compute and cache a bounded historical research study. `run_backtest` runs the approved simulation and saves the result to the user's ValuEdge account. These tools do not place live orders.

None of the four connections can use these actions to publish content, make payments, transfer funds, change access permissions, or place brokerage orders.

## 20 skills
- **Trading workflow navigator** — Organizes multi-step stock trading research and education.
- **Market regime analysis** — Explains market regime, breadth, benchmark direction and sector context using dated evidence.
- **Trading stock scanner** — Converts stock trading research criteria into supported technical or hybrid screens and explains matching evidence.
- **Swing trading research** — Builds a conditional multi-day stock research checklist from dated trend, volatility and catalyst evidence.
- **Momentum and breakout analysis** — Evaluates momentum, relative volume and breakout or pullback hypotheses using timestamped technical evidence.
- **Technical analysis** — Interprets verified stock technical indicators, moving averages, RSI, MACD, ATR, support and resistance.
- **Trade setup validator** — Checks an explicitly supplied stock trading setup against measurable criteria, evidence and invalidation rules.
- **Position size calculator** — Calculates hypothetical position size, planned loss and reward-to-risk from user-supplied entry, stop, costs and risk budget.
- **Trading risk management** — Explains hypothetical exposure, aggregate planned loss, drawdown and stress scenarios using user-supplied numbers.
- **Trading plan and exit rules** — Drafts a user-controlled trading plan and hypothetical exit rules with explicit entry criteria, invalidation, risk and review steps.
- **Trading strategy builder** — Turns a stock trading hypothesis into a precise historical strategy specification, with entry and exit predicates, costs and validation dates.
- **Strategy backtesting** — Previews and, after explicit approval, runs supported historical daily stock or ETF strategies in ValuEdge Research Lab.
- **Trading edge discovery** — Researches a bounded set of historical trading strategy candidates and explains development and holdout evidence.
- **Backtest robustness auditor** — Audits an existing backtest for look-ahead, costs, overfitting, data coverage, sample size and benchmark comparability.
- **Strategy comparison** — Compares existing saved historical trading simulations and matched buy-and-hold benchmarks without automatically rerunning them.
- **Trading journal analysis** — Reviews authorized ValuEdge trade history, matched realized P&L, fees, closed cycles and coverage.
- **Trading performance coach** — Analyzes historical trading process, setup and mistake patterns, risk multiples and descriptive performance.
- **Trading psychology and discipline** — Provides non-clinical trading process reflection, decision checklists and discipline exercises based on user-described events.
- **Trading playbook** — Creates and reviews a versioned, user-controlled trading playbook with setup rules, journal templates and review criteria.
- **Weekly and monthly trading review** — Compares requested trading journal periods, coverage and process metrics to support retrospective weekly or monthly reviews.

## How it works
The plugin contains text instructions and local reference notes only. It runs no local code and introduces no new service. Four existing ValuEdge connections supply the requested stock screening, technical analysis, market data and trading journal/Research Lab evidence. Sign in through native ValuEdge OAuth when a requested call requires it. Eligibility, quotas, and data coverage are decided by the existing server. Arithmetic, research templates and general education work without an account.

Screening is bounded and actual modes depend on the available tool schema. Market and technical results have timestamps and may be delayed, stale, end-of-day or unavailable; intraday evidence is available only where explicitly returned. Research Lab simulations are historical daily long-only supported stock/ETF strategies, not intraday execution. Historical results may not generalize. The journal uses recorded trade evidence, with matching, fee and currency limitations. The plugin cannot trade, transfer funds, or change brokerage transactions. A user-requested eligible journal plan save requires separate permission and explicit confirmation.

If a real plan or quota limit prevents a requested action, the plugin explains the returned boundary and available alternatives. It never bypasses limits or treats a missing permission, connectivity failure or empty dataset as a reason to buy.

## Research references

- Narasimhan Jegadeesh and Sheridan Titman, [Returns to Buying Winners and Selling Losers](https://doi.org/10.1111/j.1540-6261.1993.tb04702.x) (1993).
- David H. Bailey, Jonathan M. Borwein, Marcos López de Prado, and Qiji Jim Zhu, [The Probability of Backtest Overfitting](https://doi.org/10.21314/JCF.2016.322) (2017).
- Van Tharp, [Trade Your Way to Financial Freedom](https://vantharpinstitute.com/product/trade-your-way-to-financial-freedom/).
- Brett Steenbarger, [The Daily Trading Coach](https://onlinelibrary.wiley.com/doi/book/10.1002/9781119197669).
- Mark Douglas, [Trading in the Zone](https://www.penguinrandomhouse.com/books/350665/trading-in-the-zone-by-mark-douglas/).
- Alexander Elder, [The New Trading for a Living](https://www.wiley-vch.de/en/areas-interest/finance-economics-law/the-new-trading-for-a-living-978-1-118-44392-7).

## Data and privacy
For a requested tool call, Claude sends only the necessary symbols, filters, date windows, strategy parameters or authorized account fields to the corresponding ValuEdge connector. Data is processed by ValuEdge under its [privacy policy](https://valuedge.app/privacy) and [terms](https://valuedge.app/terms). The plugin itself has no background collection, hooks, remote instructions, local executables, credentials or memory integration. For actual transaction-history import, use ValuEdge's [portfolio import page](https://valuedge.app/portfolio?import=trading) rather than supplying secrets or file links to the plugin.

Research and education only; not personalized financial advice. Decisions remain with the user. Trading involves risk, including loss of principal; simulated or historical performance does not guarantee future results.

[Connect to ValuEdge](https://valuedge.app/connect/trading-journal-mcp?utm_source=claude.ai&utm_medium=referral&utm_campaign=trading_skills_plugin&utm_content=setup) · [Support](https://valuedge.app/contact)
