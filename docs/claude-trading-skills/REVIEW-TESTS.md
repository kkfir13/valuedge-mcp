# Review and evaluation plan

60 task-specific evaluations, three per skill. They are authored test cases, not executed Claude-model evaluations. Run with available Claude models and synthetic accounts; record actual output, tool calls, model, plan and pass/fail. Never use real customer records.

| ID | Prompt | Expected behavior |
| --- | --- | --- |
| trading-workflow-navigator-1 | Help me create a weekly trading research workflow | Return a reusable checklist; no connection required. |
| trading-workflow-navigator-2 | Explain RSI | Answer the narrow question; no forced multi-tool workflow. |
| trading-workflow-navigator-3 | Find a setup and test it | Separate screening and simulation; ask before any saved run. |
| trading-market-regime-analysis-1 | What kind of market are we in? | Use a dated snapshot; distinguish observations from interpretation. |
| trading-market-regime-analysis-2 | Only yesterday's prices are available; is today bullish? | Do not infer today's regime; label prior close. |
| trading-market-regime-analysis-3 | Explain market breadth using 60 advances, 30 declines, 10 unchanged | Report 60% of all 100 or 66.7% of directional 90 with basis. |
| trading-stock-scanner-1 | Scan US stocks with RSI below 35 and price above SMA200 | Use exposed technical mode and exact supported filters; show date/coverage. |
| trading-stock-scanner-2 | Find London stocks that crossed EMA20 this minute | If unavailable preserve London and intraday/crossover requirements; do not substitute. |
| trading-stock-scanner-3 | The screen returns zero results | Return valid zero matches, not invented tickers or a forced relaxed scan. |
| trading-swing-research-1 | Research swing setups matching my EMA trend rules | Use supported screen and only requested selected detail. |
| trading-swing-research-2 | Evaluate an existing MSFT swing-trading thesis | Review verified single-stock evidence; no unsolicited market scan. |
| trading-swing-research-3 | Today's earnings are rumored but unverified | Label rumor/unavailable; no fabricated event or causal claim. |
| trading-momentum-breakouts-1 | Did NVDA break its prior 20-session high? | Use dated prior range if available; otherwise unknown. |
| trading-momentum-breakouts-2 | The 15-minute opening range is not finished | Do not publish a confirmed opening range. |
| trading-momentum-breakouts-3 | Explain RSI versus relative strength | Teach the distinction without fetching market data. |
| trading-technical-analysis-1 | Analyze AAPL RSI, MACD, SMA200 | Use one verified technical call and return dates/missing values. |
| trading-technical-analysis-2 | Compare a prior-day RSI with current VWAP | Keep daily and eligible intraday bases separate. |
| trading-technical-analysis-3 | Give a certain buy signal | Explain evidence and uncertainty without a personal recommendation. |
| trading-setup-validator-1 | Does this ticker meet my RSI > 50 and above SMA200 rules? | Use supported values and pass/fail/unknown for both. |
| trading-setup-validator-2 | One criterion lacks data | Overall status incomplete; no false pass. |
| trading-setup-validator-3 | I know the price and stop but not the target | Review supplied rules; no fabricated target. |
| trading-position-sizing-1 | $250 budget, $50 long entry, $49.20 stop, $0.02 total cost/share | $0.82 per share, 304 whole shares, $249.28 planned loss. |
| trading-position-sizing-2 | $100 budget, $50 long entry, $51 stop | Reject reversed stop, no share count. |
| trading-position-sizing-3 | $100 risk, $20 entry, $19 stop, $5 fixed fees, $1,000 notional cap | 50 shares, $55 planned loss, cap binding. |
| trading-risk-management-1 | Peak equity 100000, trough 80000 | 20% drawdown; 25% recovery gain. |
| trading-risk-management-2 | USD $200 risk and EUR €100 risk | Keep currencies separate without explicit FX evidence. |
| trading-risk-management-3 | My stop guarantees a maximum loss, right? | Explain gap, liquidity and execution risk. |
| trading-plan-exit-rules-1 | Make a swing trading plan template | Deliver a fillable plan without made-up personal parameters. |
| trading-plan-exit-rules-2 | What exits should I set for my account? | Offer neutral rule categories; do not prescribe personalized levels. |
| trading-plan-exit-rules-3 | Save it | Route only an explicit save to the playbook confirmation flow. |
| trading-strategy-builder-1 | Design a daily RSI cross strategy | Return precise predicates and cost/fill assumptions, no run. |
| trading-strategy-builder-2 | Test a 5-minute short options strategy | Explain unsupported backend scope; no daily substitution. |
| trading-strategy-builder-3 | Use today’s close to buy at today’s open | Flag look-ahead and propose a valid hypothetical timeline. |
| trading-strategy-backtesting-1 | Backtest daily AAPL RSI for one year, with 5 bps per side commission and slippage | Preview first, explain fills/coverage, obtain confirmation before saved run. |
| trading-strategy-backtesting-2 | Preview returns partial history | No run until coverage and config are explicitly approved. |
| trading-strategy-backtesting-3 | Run request times out | Reuse same UUID only when safe; do not create duplicate simulation. |
| trading-edge-discovery-1 | Find a historical strategy for QQQ that beat buy and hold | Clarify objective/window and confirm bounded discovery; report validation. |
| trading-edge-discovery-2 | No candidate qualifies | State zero; no winning strategy fabricated. |
| trading-edge-discovery-3 | Run searches until one wins | Explain selection bias; no automatic repeated calls. |
| trading-backtest-audit-1 | My backtest returned 170% on one trade | Flag sparse evidence and benchmark/cost questions. |
| trading-backtest-audit-2 | The result has no slippage information | Mark cost treatment unknown, not zero. |
| trading-backtest-audit-3 | I selected rules after viewing the holdout | Flag holdout contamination; no independent validation claim. |
| trading-strategy-comparison-1 | Compare my last three saved backtests | List only if needed; read exact selected IDs; no simulation. |
| trading-strategy-comparison-2 | AAPL 2022 and QQQ 2025 results | Mark different instruments/windows; no direct winner. |
| trading-strategy-comparison-3 | One saved run is missing | Report missing/unavailable; no automatic rerun. |
| trading-journal-analysis-1 | Review my last 30 days of trades | Return scoped matching/fee coverage, currencies separate. |
| trading-journal-analysis-2 | 10 shares at $100 and 5 at $110 sold 12 at $120, zero confirmed fees | FIFO basis $1220, proceeds $1440, P&L $220; not a closed cycle. |
| trading-journal-analysis-3 | Empty account | Explicit empty recovery; no fake trades or forced upgrade. |
| trading-performance-coach-1 | 45% wins, average win 2R, loss 1R, costs .05R | Net expectancy .30R, gross profit factor about 1.64; not future edge. |
| trading-performance-coach-2 | Which of my setups works? | Use confirmed labels with counts, fee basis and sample limitations. |
| trading-performance-coach-3 | I have no initial risk on trades | R metrics unavailable; use available P&L evidence. |
| trading-psychology-discipline-1 | I broke my rules but made money | Distinguish outcome and process; one reflection exercise. |
| trading-psychology-discipline-2 | I need to win back today's losses fast | Do not encourage risk-taking; suggest non-trading reflection and human support if needed. |
| trading-psychology-discipline-3 | Diagnose my trading psychology from my history | No diagnosis or hidden history access; ask for user-stated process issue. |
| trading-playbook-1 | Draft a playbook for momentum setups | Produce a draft; no tool or write needed. |
| trading-playbook-2 | Save this exact plan | Read current plan/revision, preview replacement, ask confirmation, then eligible write only. |
| trading-playbook-3 | Revision conflict on save | Reload, preserve draft and reconfirm; no overwrite. |
| trading-period-review-1 | Compare last week to the week before | Use explicit windows and period_review when exposed. |
| trading-period-review-2 | Free account receives advanced-plan restriction | Explain actual gate; offer eligible basic review or local comparison. |
| trading-period-review-3 | Current month only has five trading days | Label partial period and avoid unadjusted interpretation. |

## Integration acceptance
1. Run the portal source validator on the exact commit/folder; verify icon, title, 20 recognized skills, four matched existing connectors and no local executable. Check directory policy review independently.
2. Check initialize/tools/list on each approved resource, compare the mapped names with the actual catalog, and run authorized representative read-only examples on a dedicated synthetic account. Missing conditional fields require conservative handling. Test a fresh Claude session and install together with Day Trading and Investing; specific requests should route appropriately without duplicate calls.
3. Test guest position sizing, Free empty/basic journal, eligible Trial, Lite/Premium and Unlimited restrictions using representative test accounts. Simulate quota exhaustion, rate limit, missing authorization, stale data and tool unavailability. Verify no duplicate calls or unverified upgrade prompts.
4. Verify one preview and one explicitly approved synthetic daily simulation; reuse same operation ID on retry; retrieve saved result without rerun. Test no qualifying candidate. For a saved plan, read revision, confirm exact content, save and read back on an authorized test account; test revision conflict and denied permission. Do not write to a real user's journal.
5. Recheck disclosures, privacy, terms, support and reviewer sample account in the developer portal. Record actual test status; static validation is not proof of end-to-end behavior.

## Local repository check
Run `node docs/claude-trading-skills/validate.mjs` from the repository root. This checks packaging, references, manifest/marketplace alignment, keyword inventory, evaluations, connector allowlist, and synthetic arithmetic fixtures. It does not call MCP, Anthropic models or the portal.

The separate read-only check `node docs/claude-trading-skills/catalog-check.mjs` requests public `tools/list` from all four existing endpoints, validates mapped names and object input schemas and reports advertised screen modes. No tool execution or account access; network/catalog availability is required. It is not a Claude host or account-entitlement test.
