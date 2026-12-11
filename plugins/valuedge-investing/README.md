# Investing & Stock Research by ValuEdge

**Stock research and screening for long-term investors in Claude.** Look up a company's fair value, turn an investing idea into explicit filters, or see how much of your portfolio is tied up in a few positions. Results show data dates when available.

This plugin packages four investing skills with the ValuEdge connector (`https://valuedge.app/mcp`). It is research and education. It does not place trades, move money or give personalized financial advice.

## What you can ask

| Goal | Example prompt | Skill |
| --- | --- | --- |
| Research a stock before investing | "What is Microsoft’s fair value versus its latest available price? Show the estimate date and one key assumption." | `investing-stock-research` |
| Fair value and margin of safety | "What is Costco's fair value and margin of safety on ValuEdge?" | `investing-stock-research` |
| Find investment ideas | "Screen US stocks for positive margin of safety and profitability. Show the filters, coverage and up to five matches." | `investing-idea-screening` |
| International ideas | "Screen London-listed dividend stocks." | `investing-idea-screening` |
| Portfolio review | "Review my portfolio. Am I too concentrated?" | `investing-portfolio-checkup` |
| Dividend income | "How much dividend income does my portfolio produce?" | `investing-portfolio-checkup` |
| Start investing | "I'm new to investing. Index funds or individual stocks?" | `investing-getting-started` |

## How it works

1. Install the plugin. Try a supported ticker lookup first. Connect ValuEdge when Claude prompts for screening, private holdings or another protected tool.
2. Sign in with a ValuEdge account (a free account is available at [valuedge.app/connect](https://valuedge.app/connect)). An account can be created for free; access and usage depend on the tool, your plan and remaining allowance.
3. Ask in plain language. Check the price or data date and any coverage limits in the result.

Without a ValuEdge connection the skills still explain methods and frameworks, and can work with explicitly supplied holdings or cited data without claiming it came from ValuEdge.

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
