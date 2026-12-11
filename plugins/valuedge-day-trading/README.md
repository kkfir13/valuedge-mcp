# Trading Journal & Day Trading by ValuEdge

**Review the trades you already made.** See realized P&L, win rate and profit factor from matched sales, or try position-sizing math using your own entry, stop and risk budget. The plugin also supports completed-session watchlist prep and supported daily-bar, long-only backtests.

This plugin packages four day trading skills with three ValuEdge connectors. It never places orders. ValuEdge data is daily or latest cached, not a live intraday feed, so always confirm live prices in your broker.

## What you can ask

| Goal | Example prompt | Skill |
| --- | --- | --- |
| Morning plan | "Build a premarket watchlist from the last completed US session. Show the session date and dated levels." | `day-trading-premarket-plan` |
| Key levels | "Give me support, resistance, ATR and relative volume for NVDA." | `day-trading-premarket-plan` |
| Why a stock moved | "Summarize dated evidence for TSLA’s last recorded move; separate facts from possible explanations." | `day-trading-premarket-plan` |
| Position size | "I have 30k and risk 1%. Long AMD at 152, stop 150.40. How many shares?" | `day-trading-position-sizing` |
| Risk-reward | "What win rate do I need at 1.5R?" | `day-trading-position-sizing` |
| PDT rule | "Does the pattern day trader rule still apply to me?" | `day-trading-position-sizing` |
| Basic journal review | "Review my closed trades this month: realized P&L by currency, matched sales and missing fees." | `day-trading-journal-review` |
| Advanced journal review | "Compare this week with last week; show which dates were compared." | `day-trading-journal-review` |
| Backtest | "Preview a 1-year, daily, long-only QQQ RSI 30/60 backtest. Show the exact rules, fees and coverage before running." | `day-trading-strategy-backtest` |

## How it works

1. Install the plugin. Try the position-sizing example with numbers you supply, or run a basic journal review if you already have recorded trades.
2. For journal data, connect your ValuEdge account. Basic journal analysis is available on Free with recorded trades. If you have no history, use the [trading journal setup guide](https://valuedge.app/connect/trading-journal-mcp) to import a transaction CSV or record a trade. Advanced period comparisons and full backtest runs have separate eligibility limits.
3. For a backtest, Claude should confirm the supported strategy and dates first and disclose any plan limit. Watchlist data is dated and should not be treated as a live quote.

Without a connection, the skills can explain the method, do risk math, and summarize trades you explicitly provide without uploading them to ValuEdge.

### Install in Claude Code

```
/plugin install valuedge-day-trading --marketplace kkfir13/valuedge-mcp
```

In Claude and Cowork, add it from the plugin directory once it is listed.

## Connectors this plugin uses

- **ValuEdge** (`https://valuedge.app/mcp`): daily technical levels (support and resistance, ATR, relative volume, moving averages, RSI).
- **ValuEdge Trading Journal & Backtesting** (`https://valuedge.app/mcp/trading`): review recorded trades and backtest suitable daily-bar strategies.
- **ValuEdge Stock Market News & Data** (`https://valuedge.app/mcp/market-data`): morning briefing, market movers, quotes and dated news.

## Skills

- **day-trading-premarket-plan:** market tone, movers with catalysts, daily levels, and a written Plan A, Plan B and "stand aside" condition for 3 to 5 names.
- **day-trading-position-sizing:** shares from account risk and stop distance, ATR-based stops, R multiples, breakeven win rate, expectancy, daily loss limits, and links to the current US margin guidance when requested.
- **day-trading-journal-review:** win rate, profit factor, expectancy and P&L by weekday, holding time, setup and mistake, rule checks, and week-over-week comparison on your own FIFO-matched trades.
- **day-trading-strategy-backtest:** daily-bar, long-only backtests with commission and slippage, preview before run, buy-and-hold comparison and overfitting checks.

## Frequently asked questions

### Can Claude give me day trading signals?
No. The plugin helps you prepare scenarios, levels and risk. You decide whether to trade.

### Is the data real time?
No. ValuEdge returns daily and latest cached data with dates. Use it to prepare, and confirm live prices and volume in your broker platform.

### Can it place trades?
No. ValuEdge cannot send orders or move money. It can record trades in your own ValuEdge journal only when you ask and confirm.

### Can I backtest intraday strategies?
Not yet. The Research Lab simulates daily bars, long only. A daily adaptation is a different strategy. The skill only explores it if you want that alternative.

### Is the $25,000 pattern day trader rule still in force?
In the US, FINRA replaced it with an intraday margin rule effective June 4, 2026, and brokers may phase the change in until October 20, 2027. Check your broker's current terms and the [SEC investor bulletin](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/margin).

### What does the plugin send and store?
The plugin contains only instructions (skills) and three HTTPS connector addresses. When you use a skill, Claude sends the tickers, trade details and questions needed for that request to ValuEdge over the connectors you authorize. Journal data is read only from your own signed-in account. The plugin stores nothing and runs no scripts. See the [ValuEdge privacy policy](https://valuedge.app/privacy).

## Risk disclosure

Day trading is high risk, and most short-term traders lose money. Margin and short selling can lose more than the amount invested. This plugin is a planning and education aid, not financial advice. Past and simulated results do not guarantee future results.

## Support

[valuedge.app/contact](https://valuedge.app/contact) · [Terms](https://valuedge.app/terms) · [Privacy](https://valuedge.app/privacy)
