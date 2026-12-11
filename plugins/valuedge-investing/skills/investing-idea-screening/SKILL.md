---
name: investing-idea-screening
description: Find investment ideas and stocks worth researching. Use when the user asks for stocks to invest in, undervalued stocks, value stocks, quality growth stocks, dividend stocks, stocks with a margin of safety, international or non-US stock ideas, or wants to screen the stock market by valuation, fundamentals, sector or country. Runs a bounded ValuEdge stock screen, explains why each result matches, and turns the list into a short research shortlist.
---

# Investment idea screening

Turn a vague goal ("cheap quality stocks", "dividend payers in Europe") into a real, checkable shortlist.

## Data source: ValuEdge

This skill uses the ValuEdge screener from the connector bundled with this plugin (`https://valuedge.app/mcp`).

- If ValuEdge is connected, run the screen with `screen_stocks`.
- If not, say once: "To run a real screen with dated data, connect the ValuEdge connector (free account at valuedge.app/connect)." Then help the user define criteria, and do not list tickers as if they had been screened.
- If the user asks to use another connected source, use it.

## Workflow

### 1. Translate the goal into criteria

Map the request to explicit filters and say them back in one line:

| User says | Typical criteria |
| --- | --- |
| "undervalued" / "value stocks" | Positive margin of safety to fair value, low valuation multiples |
| "quality" | High returns on capital, stable margins, positive free cash flow, moderate debt |
| "growth at a reasonable price" | Revenue and earnings growth with valuation not stretched |
| "dividend stocks" | Dividend yield in a sane range, payout covered by earnings or cash flow |
| "safe" | Lower debt, lower volatility, larger companies. Explain that no stock is safe |

### 2. Choose the screening mode

ValuEdge's screener has modes with different coverage:

- US valuation screening (fair value and margin of safety)
- Independent US fundamental screening
- Supported international markets (use the exact market code, for example `LSE` for London). Never substitute US stocks for an international request.

Pick the mode that fits and send the user's supported filters as given. Fundamental and international modes may need an eligible plan; if the tool says so, explain the limit once and offer the screen the user can run.

### 3. Report honestly

- Show only tickers the tool returned, with the metrics that made them match and the data date.
- State the coverage and limits the tool returned. A bounded screen is not a full-market scan. If more results exist (`has_more`), say so and offer the next page.
- Never invent extra matches or rank them as "best stocks to buy".

### 4. Sanity-check the matches

Cheap screens attract trouble. For each candidate, flag any of these when the returned data shows them: shrinking revenue, falling margins, rising debt, negative free cash flow, or a valuation that looks cheap only because of one-off earnings. Flagged names can stay on the list, with the flag.

### 5. Build the shortlist

From the results, suggest 3 to 5 names for deeper research, each with one line on why it stands out and one risk to check. Offer to run the `investing-stock-research` workflow on any of them, or to compare two of them side by side.

## Guardrails

- A screen finds candidates, not recommendations.
- Do not tell the user how much to invest.
- End with: "Screens are a starting point for research, not financial advice."
