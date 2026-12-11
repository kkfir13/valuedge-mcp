# Investing & Stock Research by ValuEdge

**Investing research for long-term investors in Claude.** Research a stock before you buy it, find investment ideas with a real stock screener, check fair value and margin of safety, and review your portfolio for diversification and concentration. Every figure comes from ValuEdge with its data date, so you can check it.

This plugin packages four investing skills with the ValuEdge connector (`https://valuedge.app/mcp`). It is research and education. It does not place trades, move money or give personalized financial advice.

## What you can ask

| Goal | Example prompt | Skill |
| --- | --- | --- |
| Research a stock before investing | "Is Microsoft a good long-term investment at today's price? Give me the bull and bear case." | `investing-stock-research` |
| Fair value and margin of safety | "What is Costco's fair value and margin of safety on ValuEdge?" | `investing-stock-research` |
| Find investment ideas | "Find undervalued quality stocks with low debt." | `investing-idea-screening` |
| International ideas | "Screen London-listed dividend stocks." | `investing-idea-screening` |
| Portfolio review | "Review my portfolio. Am I too concentrated?" | `investing-portfolio-checkup` |
| Dividend income | "How much dividend income does my portfolio produce?" | `investing-portfolio-checkup` |
| Start investing | "I'm new to investing. Index funds or individual stocks?" | `investing-getting-started` |

## How it works

1. Install the plugin. Claude asks you to connect ValuEdge the first time a skill needs data.
2. Sign in with a ValuEdge account (a free account is available at [valuedge.app/connect](https://valuedge.app/connect)). Some research uses your plan's allowance, and the tools tell you when a limit applies.
3. Ask in plain language. Claude picks the right skill, calls ValuEdge, and shows each number with its date.

Without a ValuEdge connection the skills still explain methods and frameworks, and they label any figure that did not come from a tool as unverified.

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
