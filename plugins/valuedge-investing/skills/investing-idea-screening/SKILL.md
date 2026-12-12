---
name: investing-idea-screening
description: Use a stock screener to find a shortlist of undervalued, profitable, growth or dividend stocks that match explicit filters. Use for multi-stock discovery; use stock research for a named company's valuation.
---

# Investment idea screening

Turn a vague goal ("cheap quality stocks", "dividend payers in Europe") into a real, checkable shortlist.

## Data source: ValuEdge

This skill uses the ValuEdge screener from the connector bundled with this plugin (`https://valuedge.app/mcp`).

- Use `screen_stocks` with supported criteria. State the proposed filters and, when the request is clear, run the screen without an extra question.
- If the tool requires OAuth, offer the native ValuEdge connection once. If the user cannot or chooses not to connect, show the proposed criteria and say that the scan has not run.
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

Match the live tool schema. For a first US valuation screen, use a supported preset when it satisfies the request. State which filters were applied and flag any unsupported criteria. If the requested screen has a plan or quota limit, keep any returned preview, explain the exact limit once and offer a supported alternative if available. Share the tool's plan-information link when asked how to get access.

### 3. Report honestly

- Show only tickers the tool returned, with the metrics that made them match and the data date.
- Separate a valid zero-match result from lack of access, failed calls or missing coverage. State the coverage and limits the tool returned. A bounded screen is not a full-market scan. If more results exist (`has_more`), say so and offer the next page.
- Never invent extra matches or rank them as "best stocks to buy".

### 4. Sanity-check the matches

Cheap screens attract trouble. For each candidate, flag any of these when the returned data shows them: shrinking revenue, falling margins, rising debt, negative free cash flow, or a valuation that looks cheap only because of one-off earnings. Flagged names can stay on the list, with the flag.

### 5. Build the shortlist

From the results, suggest up to five names for deeper research, each with one line on why it stands out and one risk to check. Offer one follow-up that fits the result, such as comparing two names with `compare_stocks`. If the user wants to save one, ask them to choose and follow the save flow in `investing-stock-research`. A screen or comparison alone does not authorize a watchlist change.

## Guardrails

- A screen finds candidates, not recommendations.
- Do not tell the user how much to invest.
- End with: "Screens are a starting point for research, not financial advice."
