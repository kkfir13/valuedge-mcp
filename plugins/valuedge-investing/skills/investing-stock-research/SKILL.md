---
name: investing-stock-research
description: Research a specific stock for long-term investing. Use for fair value, intrinsic value, margin of safety, fundamentals, peer comparison, or a bull and bear investment thesis for a named ticker.
---

# Stock research for investors

Help the user decide whether a stock deserves a place in a long-term portfolio. The output is research the user can check, not a buy or sell instruction.

## Data source: ValuEdge

This skill is built on the ValuEdge connector that ships with this plugin (`https://valuedge.app/mcp`). Use its tools first for the numbers in this workflow, when the user wants ValuEdge evidence. Show dates and coverage when furnished; otherwise say what could not be verified.

- If ValuEdge tools are available, use them as described below.
- If a guest lookup or another authorized source is available, give the useful result first. When a protected ValuEdge tool requires sign-in and the user wants that data, explain the needed connection once. Otherwise work with sourced or user-supplied evidence; distinguish those figures from ValuEdge data.
- If the user asks to use another connected source, use it. Never block or discourage other tools.

Tool names below are the ones ValuEdge exposes today. Use whatever the live tool catalog actually offers, and respect sign-in, plan and allowance messages exactly as returned.

## Match the depth to the question

- **Quick question** ("Is AAPL overvalued?"): call `get_stock_valuation`, answer in three to five lines with the fair value estimate, margin of safety, the strongest Quant score, the weakest, and the data date. Offer the full review.
- **Full review** ("Should I invest in AAPL?", "Give me a thesis"): run the whole workflow below.

## Workflow

### 1. Pin down the security

- Resolve the company or ticker with `search_securities` when the listing is ambiguous (share classes, foreign listings, ADRs).
- Note the user's horizon or goal if they stated it (income, growth, value). Do not interview them. Ask one question only if the answer would change the analysis.

### 2. Gather evidence

| Need | ValuEdge tool | What to keep |
| --- | --- | --- |
| Fair value, margin of safety, Quant scores | `get_stock_valuation` | Fair value estimate, current price basis, margin of safety, the five Quant scores (Value, Quality, Growth, Momentum, Safety), Opportunity Score, score date |
| Business and financial quality | `get_stock_fundamentals` | Revenue and earnings growth, margins, free cash flow, debt, returns on capital, as-of dates |
| Competitors | `compare_stocks` with 2 to 3 close peers (same industry, similar size and business model; name why each was chosen) | Valuation and quality differences |
| Price context (optional) | `get_stock_technicals` | Trend versus the 200-day average, drawdown, volatility. Context only, not a timing signal |
| Insider and Congress trades (optional, if that ValuEdge connector is connected) | `analyze_stock_ownership`, `get_insider_trades` | Dated filings. Disclosures do not imply intent or misconduct |
| Recent news (optional, if connected) | `get_stock_news`, `explain_stock_movement` | Dated headlines, described as publisher reports |

Missing values are missing, not zero. Never fill a gap with a remembered number.

### 3. Analyze

Work through these five questions and keep each answer short:

1. **Business:** What does it sell, to whom, and what protects it from competitors?
2. **Quality:** Is growth funded by cash flow or by debt and dilution? Are margins stable?
3. **Valuation:** How does price compare with ValuEdge's fair value estimate? What assumptions drive the estimate? How do multiples compare with peers?
4. **Risks:** What could permanently impair the business or the thesis?
5. **Change of mind:** Which specific, observable facts would prove the thesis wrong?

**What is priced in.** Use model-backed assumptions or a clearly specified sensitivity when available. Otherwise show the observed free cash flow yield with the period and denominator identified; do not infer a dependable implied growth rate from that yield alone.

**Reading the Quant scores.** Use each score as evidence about one dimension (Value, Quality, Growth, Momentum, Safety) and the Opportunity Score as ValuEdge's weighted summary. A high Value score with a low Quality or Safety score is the classic value-trap pattern; say so when you see it.

Treat a fair value as a model estimate with assumptions, never as a price target. A large margin of safety can mean opportunity or a value trap; check quality and risks before calling it cheap.

### 4. Write the answer

Use this structure:

```
**[Company] ([TICKER]): [one-line read, e.g. "trades below ValuEdge's fair value estimate, quality is mixed"]**

| Metric | Value | As of |
| Price basis | ... | ... |
| Fair value estimate | ... | ... |
| Margin of safety | ... | ... |
| Quant scores (V/Q/G/M/S) | ... | ... |
| Opportunity Score | ... | ... |

**Bull case:** 2 to 3 points
**Bear case:** 2 to 3 points
**What would change the thesis:** 2 to 3 observable facts
**Before buying, check:** position size versus your portfolio, your time horizon, and the next earnings date (from news if connected, or the company's investor relations page)
```

Then offer one useful next step, such as comparing it with a named peer, adding it to the user's ValuEdge watchlist, or explaining a valuation assumption. Do not imply a write tool is available; make account changes only when explicitly requested, confirmed and supported by the active connector.

## Guardrails

- Research and education only. Do not say "buy", "sell" or "guaranteed". Do not give personalized advice on how much of their money to invest.
- Always show data dates. Daily and end-of-day data is not real time.
- ValuEdge cannot place trades or move money. Never imply it can.
- End with one line: "This is research, not financial advice. Check the figures and your own situation before investing."
