---
name: day-trading-premarket-plan
description: Build a day trading game plan before the market opens. Use when the user asks what is moving today, for top gainers, losers, gap ups or unusual volume, for a pre-market watchlist or morning market briefing, for key levels, support and resistance, ATR or relative volume on a ticker, why a stock is moving, or wants a written trade plan with entry, stop, target and risk for the session. Uses ValuEdge market movers, news and daily technical levels.
---

# Pre-market day trading plan

Turn the morning's noise into a short, written plan: a few names, their levels, and exact conditions to trade or stand aside.

## Data source: ValuEdge

This workflow uses two of the plugin's ValuEdge connectors: the main ValuEdge connector (`https://valuedge.app/mcp`) for daily technicals, and Stock Market News & Data (`https://valuedge.app/mcp/market-data`) for briefings, movers, quotes and news.

- If connected, use the tools in the steps below.
- If not, say once: "Connect ValuEdge (free account at valuedge.app/connect) for dated movers, news and daily levels." Then build the plan from levels the user gives you.
- If the user prefers another connected source, use it.

**Data honesty:** ValuEdge provides daily and latest cached data, labeled with dates. It is not a live intraday feed or a scanner of pre-market ticks. Use it for preparation, and tell the user to confirm live prices and volume in their broker platform before acting.

## Match the depth to the question

- **One ticker** ("levels for NVDA"): skip to steps 3 and 4 for that ticker only.
- **"Why is X moving?"**: use `explain_stock_movement` and `get_stock_news`, then give the levels in two lines.
- **Full morning plan**: run every step. US regular trading starts at 9:30 a.m. New York time; plans are most useful made before then. For other markets, use that exchange's session.

## Workflow

### 1. Market context

Call `get_market_briefing` with `mode: "morning"`. Summarize in three lines: index and sector tone, the main scheduled events (economic data, earnings) and the session date the data refers to.

### 2. Find candidates

Call `get_market_movers` for `gainers`, `losers`, `unusual_volume` or `most_active`, depending on the user's style. Always state the session the ranking is from; an end-of-day ranking is not pre-market data.

Use `get_stock_quotes` (up to eight symbols) to see the latest cached price against the prior close, and show the quote status and timestamp it returns.

For each interesting name, check the catalyst with `get_stock_news` or `explain_stock_movement`. Report headlines as publisher reports, and say when timing alone cannot explain a move. No catalyst is itself a warning sign.

Keep 3 to 5 names. Fewer, better-prepared names beat a long list.

### 3. Map the levels

For each name call `get_stock_technicals` and pull, when returned:

- Prior-session high, low and close
- Support and resistance zones
- ATR (average true range) and historical volatility
- Relative volume
- Position versus the 20, 50 and 200-day averages, and RSI

Use the reference close and date the tool returns. Do not invent levels the tool did not return.

### 4. Write the plan for each name

```
[TICKER]: [catalyst in one line] (data as of [date])
Levels: resistance ... / support ... / prior high ... / prior low ...
ATR: ... | Relative volume: ...
Plan A (long or short): trigger ..., entry ..., stop ..., target 1 ..., target 2 ...
Risk per share: ... | Reward-to-risk: ...R
Plan B: ...
Stand aside if: (e.g. opens inside yesterday's range on light volume, or spread is wide)
```

Put the stop where the idea is proven wrong (beyond a level, or a fraction of ATR), never where the loss "feels OK". Use the `day-trading-position-sizing` skill to turn the stop into a share count.

### 5. Session rules

Finish with the user's guardrails for the day, or suggest they set them: maximum loss for the day, maximum number of trades, and a time to stop trading. If the user wants to compare the plan with results later, ask them to keep a copy of the plan for that review. Do not claim the plan was saved in ValuEdge.

## Guardrails

- These are plans and scenarios, not trade signals. Never say "buy now" or promise a move.
- ValuEdge cannot place orders. Never imply it can.
- Day trading is high risk and most short-term traders lose money. Say so plainly if the user is new.
- End with: "Planning aid, not financial advice. Confirm live prices in your broker before trading."
