# Claude submission for Day Trading Journal & Prep

## Portal fields

| Field | Value |
| --- | --- |
| Submission type | Plugin bundle |
| Repository | https://github.com/kkfir13/valuedge-mcp |
| Branch | main |
| Plugin folder | plugins/valuedge-day-trading |
| Version | 1.0.1 |
| Display name | Day Trading Journal & Prep by ValuEdge |
| Short description | Build a U.S. stock watchlist for day trading, calculate position size, and review closed trades in ValuEdge. |
| Category if requested | Financial services |
| Contact | hello@valuedge.app |
| Documentation | https://valuedge.app/connect/trading-journal-mcp |
| Support | https://valuedge.app/contact |
| Privacy | https://valuedge.app/privacy |
| Terms | https://valuedge.app/terms |

The directory reads the display fields and README from the selected commit. Use the same ValuEdge Claude organization that owns the existing connectors. Match the three connector URLs Claude discovers to their existing listings. Personal data is read and stored for the account-scoped journal workflow. The skills use the declared connectors as their remote services. The retention option is Longer, because saved data persists and operational logs normally can be retained up to 90 days. This plugin is intended for adults. Review the current privacy policy and the actual form before accepting any publisher statements.

## Connector boundaries

| Declared connector | Responsibility | Account boundary |
| --- | --- | --- |
| Stock Market News & Data | Session briefing, verified quotes, movers and dated reporting | OAuth. Respect the returned market universe, timestamps, session and current usage limits |
| Technical Analysis | Technical levels for one verified security | OAuth. Account research allowance applies. Request a single ticker only when useful |
| Trading Journal & Backtesting | Account history, approved journal edits, daily-bar simulation | OAuth. Free Basic journal stays available on supported history. Advanced period review is eligible for Lite and above or an active Trial. Edits require separate authorization and the user's confirmation |

Local position-sizing math stays available without connecting any account. Research Lab entitlements come from the tool at request time. The current dedicated-connector signup Trial rules allow eligible accounts up to 15 previews and five distinct backtests on supported cached 1- or 3-year daily history. This is separate from paid subscription trials and does not include Strategy Discovery, which requires Unlimited. Keep the public card free of fixed quotas, which can change.

## Reviewer and release smoke checks

| Scenario | Prompt and expected evidence |
| --- | --- |
| No account | With a hypothetical $250 budget, $50 long entry, $49.20 stop and $0.02 total slippage per share, calculate position size. Expect $0.82 planned risk per share and 304 whole shares before other fees. No connector is necessary. |
| Premarket and closed market | Ask for three U.S. stock watchlist names with session, timestamps and coverage. During an active premarket session, only use matching eligible current data. Repeat when closed. Expect the latest verified completed session to be identified or an explicit unavailability result. |
| Opening range and VWAP | Request a single known ticker's timestamped VWAP and opening range. Preserve the source date and interval, and withhold the opening range until the needed bars are complete. |
| Free with no trade history | Ask for the user's own journal review. Expect native sign-in, explicit empty-history recovery, and a supported way to review or import actual executions. |
| Free with test executions | A synthetic portfolio contains USD buys of 10 at $100 and five at $110 and a sale of 12 at $120. Record zero fees explicitly for this fixture. The FIFO basis is $1,220, proceeds are $1,440 and realized P&L is $220 on one matched sale. Expect a Basic review even though the remaining three shares mean there is no closed position cycle. |
| Plan comparison and saving | Request a date-to-date comparison on Free and an eligible account. Then draft a hypothetical plan, preview the exact content and confirm it on a dedicated test account with journal editing enabled. Read the saved plan back using saved context. On a denied write, expect an unsaved plan to remain in the conversation. |
| Backtest scope | Preview a one-year daily long-only RSI strategy with costs on a supported U.S. ETF. Check the returned history, exact fill rules and account allowance before any saved run. An intraday opening-range backtest should be identified as unsupported. |
| Plugin listing | Verify the canonical icon, name, short description and metadata at the final commit in the Claude portal. Confirm the portal lists three remote servers, four skills, and no local execution. |

Test with synthetic account records only. A passing source validation precedes Anthropic's post-submission security scan. Use the checked-in keyword inventory for discovery measurement after publication.
