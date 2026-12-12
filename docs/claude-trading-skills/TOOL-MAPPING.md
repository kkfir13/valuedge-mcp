# Tool mapping and scope

Current source contracts: https://github.com/kkfir13/edge-value-vision/blob/main/src/lib/mcp/tools/tradingTools.ts ; https://github.com/kkfir13/edge-value-vision/blob/main/src/lib/mcp/tradingActivation.ts ; https://github.com/kkfir13/edge-value-vision/blob/main/src/lib/mcp/marketData/contracts.ts ; https://github.com/kkfir13/edge-value-vision/tree/main/release/mcp-hybrid-screener-p0-20261212 . These are source references, not proof of live OAuth/tool availability. Reuse the dedicated resource-specific connections and current runtime schemas. Do not substitute endpoint aliases to evade access restrictions.

| Skill | Applicable connector tools |
| --- | --- |
| trading-workflow-navigator | None required |
| trading-market-regime-analysis | `valuedge-market-data:get_market_briefing`, `valuedge-market-data:get_stock_market_data`, `valuedge-market-data:get_stock_market_news` |
| trading-stock-scanner | `valuedge-screener:screen_stocks` |
| trading-swing-research | `valuedge-screener:screen_stocks`, `valuedge-technical-analysis:get_stock_technicals`, `valuedge-market-data:get_stock_news` |
| trading-momentum-breakouts | `valuedge-technical-analysis:get_stock_technicals`, `valuedge-screener:screen_stocks` |
| trading-technical-analysis | `valuedge-technical-analysis:search_securities`, `valuedge-technical-analysis:get_stock_technicals` |
| trading-setup-validator | `valuedge-technical-analysis:get_stock_technicals`, `valuedge-market-data:get_stock_news` |
| trading-position-sizing | None required |
| trading-risk-management | None required |
| trading-plan-exit-rules | None required |
| trading-strategy-builder | None required |
| trading-strategy-backtesting | `valuedge-trading:preview_backtest`, `valuedge-trading:run_backtest`, `valuedge-trading:get_backtest_result` |
| trading-edge-discovery | `valuedge-trading:discover_trading_strategies` |
| trading-backtest-audit | `valuedge-trading:get_backtest_result` |
| trading-strategy-comparison | `valuedge-trading:list_saved_backtests`, `valuedge-trading:get_backtest_result` |
| trading-journal-analysis | `valuedge-trading:analyze_trading_performance`, `valuedge-trading:get_closed_trades` |
| trading-performance-coach | `valuedge-trading:analyze_trading_performance`, `valuedge-trading:get_closed_trades` |
| trading-psychology-discipline | None required |
| trading-playbook | `valuedge-trading:analyze_trading_performance`, `valuedge-trading:edit_my_portfolio_transaction` |
| trading-period-review | `valuedge-trading:analyze_trading_performance` |

## Entitlements and result handling
- Free arithmetic/education uses no connector. Signed-in Basic journal may be available on eligible matched history. Advanced period comparison may require Lite or higher or an eligible Trial. The current dedicated connector source documents eligible original signup Trial access of up to 15 previews and five distinct cache-only 1/3-year backtests; Strategy Discovery requires Unlimited. This is a historical source check, not a promise to a particular account. Actual responses govern all access, scope, limits, and eligibility.
- For saved-result access or trial access unverified, reconnect the dedicated Trading Journal connector rather than telling the user to buy. Permission_required is separate from plan denial. Use returned next steps only for the task; if plan/quota verification is unavailable, state that.
- No automatic calls on activation, no speculative fan-out, no retries that duplicate saved runs or writes. Read results once and reuse them within the current task.
- Backtest execution and journal plan saves require user confirmation; stable IDs and exact revision/fingerprint. No order execution. No file imports inside this plugin.
