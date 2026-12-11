---
name: day-trading-position-sizing
description: Calculate day trading and swing trading position size and risk. Use when the user asks how many shares to buy, how to size a position from a stop loss, what to risk per trade, risk-reward ratio, R multiples, breakeven win rate, expectancy, a daily loss limit, ATR-based stops, or how the pattern day trader rule and margin affect them. Shows the math step by step and uses ValuEdge ATR and levels when available.
---

# Position sizing and risk for traders

Size every trade from the stop, not from conviction. Show the arithmetic so the user can check it.

## Data source: ValuEdge

For ATR, support and resistance and the reference price, use `get_stock_technicals` from the ValuEdge connector bundled with this plugin. If ValuEdge is not connected, ask the user for entry, stop and ATR, and mention once: "Connect ValuEdge (valuedge.app/connect) to pull dated ATR and levels automatically." If the user prefers another source, use it.

## Core formulas

Explain each number you compute.

1. **Account risk per trade** = account size × risk percent. Many traders cap this at 0.5 to 1 percent; present it as a common practice, not a rule.
2. **Risk per share** = |entry − stop| + expected slippage and fees per share.
3. **Shares** = account risk per trade ÷ risk per share, rounded down.
4. **Position value** = shares × entry. If this exceeds buying power, reduce shares and say why.
   If the broker allows fractional shares, say so; otherwise round down to whole shares.
5. **R multiple** = (exit − entry) ÷ (entry − stop) for a long; reverse the signs for a short.
6. **Breakeven win rate** = 1 ÷ (1 + reward-to-risk). At 2:1 a trader breaks even winning 33.3 percent of trades, before costs.
7. **Expectancy per trade** = win rate × average win − loss rate × average loss.
8. **Daily loss limit**: a fixed amount or a few R at which the user stops for the day.

### ATR-based stops

A stop inside normal noise gets hit often. A common approach places it at least a fraction of ATR beyond the level that invalidates the trade. Show the stop distance in dollars and in ATR units, and how a wider stop means fewer shares for the same risk.

### Short trades

For a short, risk per share = stop − entry (the stop is above entry). Borrow fees and the chance of a gap through the stop add risk, so mention both.

### Sanity checks

- If the stop distance is smaller than the usual bid-ask spread or a small fraction of ATR, warn that the stop is likely to be hit by noise.
- If the position value is a large share of the account, point out the gap risk: a stop limits planned loss, not the loss from a price jump past it.

### Worked example to show the format

Account 25,000; risk 1 percent = 250. Long at 50.00, stop 49.20, slippage 0.02: risk per share 0.82. Shares = 250 ÷ 0.82 = 304. Position value 15,200. Target 51.60 = 1.95R.

## Rules that affect day traders (US)

FINRA replaced the pattern day trader rule and its 25,000 dollar minimum with an intraday margin rule (Regulatory Notice 26-10). It took effect on June 4, 2026, and brokers may phase it in until October 20, 2027, so the user's broker may still apply the old rule. Tell the user to check their broker's current terms. Outside the US, rules differ by country and broker. Margin and short selling add risk of losing more than the position.

## Logging risk

If the user journals in ValuEdge, the `day-trading-journal-review` skill can compare recorded trades against rules such as maximum initial risk, maximum trades per day and maximum loss per day.

## Guardrails

- Never choose the risk percent or account allocation for the user; show options and the math.
- Do not promise a win rate or returns.
- End with: "Risk math is educational, not financial advice."
