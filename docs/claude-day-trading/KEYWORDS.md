# Day Trading for Claude directory discovery

## Listing copy

**Display name** — Day Trading Journal & Prep by ValuEdge

**Short description** — Build a U.S. stock watchlist for day trading, calculate position size, and review closed trades in ValuEdge.

The title begins with the exact primary search and naturally includes the journal phrase. The description gives a concrete outcome for preparation, risk and review. The plugin manifest contains the terms below, and the README demonstrates the work each term refers to. This file records the launch rationale. Claude does not need to read it at runtime.

## Active keywords

| Search intent | Manifest keywords | What the user can do |
| --- | --- | --- |
| Day trading | day trading, day trading journal, trading journal | Prepare a session and review the user's matched trade history |
| Session preparation | day trading watchlist, premarket watchlist, trading plan, stock market movers | Build a bounded watchlist from timestamped data. Review or explicitly save a plan where permitted |
| Risk | position sizing, trading risk management | Calculate hypothetical planned risk from the user's own inputs without signing in |
| Trade review | trade review, trading performance, realized P&L | Distinguish sale events from completed cycles and disclose fee and currency coverage |
| Technical context | opening range, VWAP, relative volume | Review completed-bar evidence only where the session, listing and data coverage qualify |
| Historical tests | daily-bar backtesting | Preview eligible long-only daily-bar simulations with costs and a historical benchmark |

Hold terms that imply features beyond the current package: live trading signals, real-time trading, premarket gap scanner, intraday strategy backtesting, order execution, options scalping, and full-market scanning. A watchlist based on a bounded subset of timestamped results is the current premarket workflow.

## Before and after publication

On December 12, 2026, the signed-in Claude interface showed the following results. These are result counts for one account and session. Installed results can appear in their own group.

| Exact search | Observed results | Launch purpose |
| --- | ---: | --- |
| day trading | 76 | Primary visibility |
| day trading journal | 8 | Task-specific visibility |
| trading journal | 23 | Compare with the existing ValuEdge journal connector |
| position sizing | 10 | Check visibility into the no-sign-in workflow |
| premarket scanner | 0 | Research only until the feature matches the query |

After the listing is live, check the full display name for indexing. Track day trading, day trading journal, trading journal, position sizing, and premarket watchlist in like-for-like Claude sessions. Keep the published Trading Journal & Backtesting connector separate from the bundle in reports. In the directory portal, compare listing views, discoverability and installs. The counts above do not measure query volume or predict placement.

The listing homepage's tagged URL measures intentional website visits from that link. Pair those visits with first useful work and account activation where a valid first-party join exists. A reused OAuth connection can lack bundle attribution. Do not assign its signups or payments to this listing without evidence.
