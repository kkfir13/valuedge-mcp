# Investing & Stock Research by ValuEdge

**Find undervalued stocks, compare fair-value estimates, and save ideas to your ValuEdge watchlist.** Use ValuEdge in Claude to screen stocks for a long-term investing idea, check a company's margin of safety and fundamentals, or see how much of your portfolio is tied up in a few positions. Results include available data dates and coverage.

This plugin packages four investing skills with the ValuEdge connector. ValuEdge provides research and education. Saving a research idea updates your ValuEdge watchlist after you confirm and grant editing permission.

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

## Connected tool permissions

The Investing skills read research and account information and can add a verified stock or ETF to a ValuEdge watchlist with separate write permission and confirmation. The ValuEdge connector also exposes the actions below. Actions other than adding a watchlist item are outside the packaged Investing workflows.

- **Send feedback.** `send_feedback` sends a product issue or suggestion to the ValuEdge team only under the user's separate ValuEdge feedback permission and any approval required by Claude. Reports omit personal and financial data, tickers, credentials, prompts, and conversation transcripts.
- **Save or edit manual portfolio records.** `record_my_portfolio_transaction` records a trade that already occurred in a manual ValuEdge portfolio. `edit_my_portfolio_transaction` can correct the quantity or entry price of one eligible manually recorded BUY. These actions require portfolio write permission and cannot change broker-synced positions.
- **Permanently delete manual portfolio records.** `remove_my_portfolio_transaction` can delete a specific user-owned manual BUY or SELL. `remove_my_portfolio_holding` can delete the eligible manual transaction history for one holding in one portfolio. Deletion requires write permission and explicit confirmation. Synced and imported records are excluded.
- **Manage ValuEdge watchlists.** `add_to_my_watchlist` saves a verified listing. `remove_from_my_watchlist` deletes a saved watchlist item. `create_my_watchlist` and `rename_my_watchlist` create and rename eligible folders without changing holdings. These tools require separate watchlist write permission. Adding or removing an item requires confirmation.
- **Change stock monitoring.** `manage_my_smart_alert_monitoring` can activate or pause Smart Alerts monitoring for one identified ticker. It requires the user's separate authorization for the AI connection and applies the confirmed monitoring choice.
- **Prepare or save historical simulations.** `preview_backtest` can prepare a bounded historical data cache. `discover_trading_strategies` can compute and cache a historical study. `run_backtest` runs a reviewed simulation and saves the result to the user's ValuEdge account.

These actions cannot place brokerage orders, move funds, make payments, publish content, or grant access to an account.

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
When you use a skill, Claude sends the tickers and questions needed for that request to ValuEdge over the connector you authorize. The portfolio checkup reads holdings from your own signed-in account. The plugin itself stores nothing. See the [ValuEdge privacy policy](https://valuedge.app/privacy).

## Disclaimer

Research and education only, not financial advice. Investing involves risk, including loss of principal. Past performance does not guarantee future results.

## Support

[Contact ValuEdge](https://valuedge.app/contact) · [Terms](https://valuedge.app/terms) · [Privacy](https://valuedge.app/privacy) · [Open your ValuEdge watchlist](https://valuedge.app/watchlist?utm_source=claude.ai&utm_medium=referral&utm_campaign=investing_plugin&utm_content=watchlist)
