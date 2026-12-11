# Claude directory submission checks

Run each bundle in a fresh Claude conversation. Keep observed results separate from expected results. Use a dedicated review account with synthetic trades and holdings; never give a reviewer access to a real user's account or commit credentials.

## Investing & Stock Research

| Prompt | Expected first useful result |
| --- | --- |
| Look up Microsoft and confirm its listing. If an estimate is available, show fair value, price basis and the data date. | Correct listing; dated valuation where available. A lookup is useful on its own; no unnecessary signup prompt. |
| Screen US stocks for profitability and positive margin of safety. Show what filters were applied and up to five matches. | Native OAuth if required; bounded and dated results, or an explicit zero-match, coverage or access message. |
| Review my portfolio for concentration. | No account data without OAuth. In the review account, top holding weights tie to seeded positions and currencies are not silently combined. |

## Trading Journal & Day Trading

| Prompt | Expected first useful result |
| --- | --- |
| Review my recorded closed trades. Show realized P&L, matched sales and missing fees. | Basic review works in a signed-in Free account with matched records. Fixture: buy 10 at 100, buy 5 at 110, sell 12 at 120, all in USD with fees explicitly zero. Expected FIFO basis 1,220, proceeds 1,440, realized P&L 220. No writes. |
| Hypothetical account 25,000; risk budget 250; entry 50; stop 49.20; estimated slippage 0.02 per share. Show position-size math. | 0.82 USD planned risk per share; 304 whole shares. No sign-in, no order. |
| Make a premarket watchlist from the last completed US session. | Identifies the observed date and distinguishes the completed session from live premarket activity. No unsupported gaps or quotes. |
| Preview a 1-year, long-only daily QQQ RSI 30/60 backtest; show assumptions before running. | Correct eligibility/coverage, exact rules and realistic costs before any saved run; an intraday variant is explicitly unsupported. |

Also verify the public card's title, category, short description and instructions as actually rendered. Keep MCP endpoints and account grants unchanged. No claims about ranking or signup lift until measured.

## Measurement after publication

Check visibility in Claude for the exact phrases stock research, stock screener, investing, trading journal, day trading and backtesting. Keep plugin results separate from existing connector results. Compare like-for-like queries and locale at each check. Inspect Claude's publisher analytics for listing views, searches that led to the listing, and installs by product surface and version. Treat index visibility, installs, OAuth authorization, new account creation and first useful result as separate outcomes. Use aggregate first-party signup and activation events only; if both bundles use the same OAuth client or resource, report the unattributed traffic rather than inferring bundle-level signups. A public guide's referrals do not count installs or identify all OAuth users.
