# Investing & Stock Research by ValuEdge

**Find undervalued stocks, compare fair-value estimates, and save ideas to your ValuEdge watchlist.** Use ValuEdge in Claude to screen stocks for a long-term investing idea, check a company's margin of safety and fundamentals, or see how much of your portfolio is tied up in a few positions. Results include available data dates and coverage.

This plugin packages four investing skills with the ValuEdge connector (`https://valuedge.app/mcp`). ValuEdge provides research and education. Saving a research idea updates your ValuEdge watchlist after you confirm and grant editing permission.

## What you can ask

| Goal | Example prompt | Skill |
| --- | --- | --- |
| Research a stock before investing | "What is Microsoft’s fair value versus its latest available price? Show the estimate date and one key assumption." | `investing-stock-research` |
| Fair value and margin of safety | "What is Costco's fair value and margin of safety on ValuEdge?" | `investing-stock-research` |
| Find investment ideas | "Screen US stocks for positive margin of safety and profitability. Show the filters, coverage and up to five matches." | `investing-idea-screening` |
| Save and revisit a research idea | "Compare two names from this shortlist. Ask me which one to save to my ValuEdge watchlist." | `investing-stock-research` |
| International ideas | "Screen London-listed dividend stocks." | `investing-idea-screening` |
| Portfolio review | "Review my portfolio. Am I too concentrated?" | `investing-portfolio-checkup` |
| Dividend income | "How much dividend income does my portfolio produce?" | `investing-portfolio-checkup` |
| Start investing | "I'm new to investing. Index funds or individual stocks?" | `investing-getting-started` |

## How it works

1. Try a ticker lookup or a basic fair-value question. Where Claude offers guest access, you can get the dated estimate before signing in.
2. Connect a ValuEdge account when you want to run a screen or open your saved research. You can create a free account. Access depends on the tool, your plan and your remaining allowance. [ValuEdge setup guide](https://valuedge.app/connect?utm_source=claude.ai&utm_medium=referral&utm_campaign=investing_plugin&utm_content=setup)
3. Pick a name to research further or save it to your watchlist. Return later to check the investment idea against updated data.

The skills can also explain general methods or work with holdings and cited data you supply. ValuEdge fair values are model estimates. The plugin cannot place trades or move funds.

### Install in Claude Code

```
/plugin install valuedge-investing --marketplace kkfir13/valuedge-mcp
```

In Claude and Cowork, add it from the plugin directory once it is listed.

## Skills

- **investing-stock-research:** a five-question research method (business, quality, valuation, risks, what would change your mind) with fair value, margin of safety, the five ValuEdge Quant scores, fundamentals and peer comparison.
- **investing-idea-screening:** turns a goal such as "cheap quality stocks" into explicit filters, runs a bounded ValuEdge screen in the US or supported international markets, and builds a 3 to 5 name research shortlist.
- **investing-portfolio-checkup:** weights, concentration, sector and country split, valuation coverage, dividend income and drift from your target allocation.
- **investing-getting-started:** neutral beginner education on index funds, ETFs, fees, time horizon, dollar-cost averaging and common mistakes.

## Frequently asked questions

### Can Claude tell me if a stock is undervalued?
With ValuEdge connected, Claude can show ValuEdge's fair value estimate, the margin of safety versus the current price basis, and the Quant scores, with dates. A fair value is a model estimate with assumptions, not a price target.

### Does this plugin pick stocks for me?
No. It finds candidates and lays out evidence, risks and what would change the thesis. The decision is yours.

### Can it buy or sell stocks?
No. ValuEdge can update your own watchlist or manual portfolio records only when you ask and confirm. It cannot place trades, rebalance a brokerage account or move money.

### Is the data real time?
No. Prices and indicators are daily or the latest cached values, always shown with their date.

### What does the plugin send and store?
The plugin contains only instructions (skills) and one HTTPS connector address. When you use a skill, Claude sends the tickers and questions needed for that request to ValuEdge over the connector you authorize. Portfolio data is read only from your own signed-in ValuEdge account. The plugin itself stores nothing and runs no scripts. See the [ValuEdge privacy policy](https://valuedge.app/privacy).

## Disclaimer

Research and education only, not financial advice. Investing involves risk, including loss of principal. Past performance does not guarantee future results.

## Support

[valuedge.app/contact](https://valuedge.app/contact) · [Terms](https://valuedge.app/terms) · [Privacy](https://valuedge.app/privacy)
