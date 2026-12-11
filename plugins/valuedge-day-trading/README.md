# Day Trading Prep & Journal by ValuEdge

**A day trading workflow for Claude: plan before the open, size every trade from its stop, review your trading journal, and backtest ideas before you risk money.** Market movers, news, daily key levels, trade history and backtests come from ValuEdge with their dates, so you can check every number.

This plugin packages four day trading skills with three ValuEdge connectors. It never places orders. ValuEdge data is daily or latest cached, not a live intraday feed, so always confirm live prices in your broker.

## What you can ask

| Goal | Example prompt | Skill |
| --- | --- | --- |
| Morning plan | "Build my pre-market plan: what's moving and why, with levels." | `day-trading-premarket-plan` |
| Key levels | "Give me support, resistance, ATR and relative volume for NVDA." | `day-trading-premarket-plan` |
| Why a stock moved | "Why is TSLA moving today?" | `day-trading-premarket-plan` |
| Position size | "I have 30k and risk 1%. Long AMD at 152, stop 150.40. How many shares?" | `day-trading-position-sizing` |
| Risk-reward | "What win rate do I need at 1.5R?" | `day-trading-position-sizing` |
| PDT rule | "Does the pattern day trader rule still apply to me?" | `day-trading-position-sizing` |
| Journal review | "Review my trades this month. Which mistakes cost me most?" | `day-trading-journal-review` |
| Weekly review | "Compare this week's trading with last week." | `day-trading-journal-review` |
| Backtest | "Backtest an RSI 30/60 strategy on QQQ over 5 years with costs." | `day-trading-strategy-backtest` |

## How it works

1. Install the plugin. Claude asks you to connect ValuEdge the first time a skill needs data.
2. Sign in with a ValuEdge account (free account at [valuedge.app/connect](https://valuedge.app/connect)). Journal review and backtests need an eligible plan or trial, and the tools say when a limit applies.
3. Ask in plain language. Claude follows the skill, calls ValuEdge, and shows each number with its date.

Without a connection the skills still teach the method, do the risk math, and analyze trades you paste in.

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
- **day-trading-position-sizing:** shares from account risk and stop distance, ATR-based stops, R multiples, breakeven win rate, expectancy, daily loss limits, and the 2026 change to the US pattern day trader rule.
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
Not yet. The Research Lab simulates daily bars, long only. The skill tests the daily version of your idea and says so.

### Is the $25,000 pattern day trader rule still in force?
In the US, FINRA replaced it with an intraday margin rule effective June 4, 2026, and brokers may phase the change in until October 20, 2027. Check your broker's current terms.

### What does the plugin send and store?
The plugin contains only instructions (skills) and three HTTPS connector addresses. When you use a skill, Claude sends the tickers, trade details and questions needed for that request to ValuEdge over the connectors you authorize. Journal data is read only from your own signed-in account. The plugin stores nothing and runs no scripts. See the [ValuEdge privacy policy](https://valuedge.app/privacy).

## Risk disclosure

Day trading is high risk, and most short-term traders lose money. Margin and short selling can lose more than the amount invested. This plugin is a planning and education aid, not financial advice. Past and simulated results do not guarantee future results.

## Support

[valuedge.app/contact](https://valuedge.app/contact) · [Terms](https://valuedge.app/terms) · [Privacy](https://valuedge.app/privacy)
