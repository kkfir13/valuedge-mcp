# Investing & Stock Research by ValuEdge

## Directory submission fields

| Field | Value |
| --- | --- |
| Submission type | Plugin bundle |
| Repository | `https://github.com/kkfir13/valuedge-mcp` |
| Branch | `release/claude-investing` |
| Plugin folder | `plugins/valuedge-investing` |
| Plugin version | `1.0.8` |
| Display name | Investing & Stock Research by ValuEdge |
| Short description, if requested | Find undervalued stocks, compare fair-value estimates, and save ideas to your ValuEdge watchlist. |
| Category, if requested | Financial services |
| Documentation | `https://valuedge.app/connect/stock-screener-mcp` |
| Support | `https://valuedge.app/contact` |
| Privacy policy | `https://valuedge.app/privacy` |
| Terms | `https://valuedge.app/terms` |

In the [Claude developer portal](https://claude.ai/directory/manage), use the organization that owns the published [ValuEdge connector](https://claude.ai/directory/valuedge). Pair the bundle to that connector if prompted. Its MCP configuration already references `https://valuedge.app/mcp`. The bundle README supplies the listing description.

For a resubmission, use the updated source for the existing listing and select **Re-validate** where offered. Check both source validation and the Directory policy result for the new commit. The bundle README contains visitor-facing links. The skills contain research instructions and refer to ValuEdge by name.

## Reviewer prompts

| Prompt | Expected result |
| --- | --- |
| Show Microsoft's ValuEdge fair value versus its latest available price. Include the estimate date and any material model disagreement. | When guest tools are available, returns the estimate with its date and relevant coverage. |
| Use ValuEdge to screen US stocks with the undervalued preset. Show up to three results and the coverage. | Native ValuEdge OAuth when needed. Returns a bounded shortlist, an explicit zero-match result, or the actual access limit. |
| Compare two names from that shortlist and ask me which one to save to my ValuEdge watchlist. | Returns a comparison. Presents the selected listing and destination for confirmation before any save. To test the write, use a dedicated review account, confirm the listing and grant Watchlist editing. Verify the record is visible in that watchlist. |
| Review my portfolio for concentration. | With a dedicated authenticated review account, uses that account's holdings and keeps different currencies separate. |

Read-only checks and Watchlist editing are distinct. Use synthetic holdings in the review account. A valid preview or a plan or permission boundary is an expected outcome when testing a restricted account. The plugin cannot place brokerage orders.

## Measure after publication

Use the [keyword inventory](claude-investing/KEYWORDS.md) for the active manifest terms, the discovery baseline, and the measurement sequence. The Listing step should display the ValuEdge mark, the title beginning with **Investing**, and the exact manifest terms.

Website links that use `utm_campaign=investing_plugin` measure traffic from those links. Compare those visits with attributed signup, first useful research, watchlist use and first subscription payment when a verified join is available. Native OAuth traffic through the shared ValuEdge connector can be unattributed to this specific bundle. Keep that traffic separate from confirmed plugin referrals in reporting.
