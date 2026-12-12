---
name: day-trading-position-sizing
description: Calculate hypothetical position size, planned loss, reward-to-risk and remaining risk budget from user-supplied inputs. Use for day trading risk arithmetic and explaining assumptions.
---

# Position-sizing math

Use the user's inputs as a hypothetical calculation. The required inputs are the planned entry and stop, direction, and risk budget. When the user gives an account size and a risk percent they chose, compute their budget from those values. Keep account, order and cost figures in the same currency. Ask only for inputs needed to finish the calculation.

1. For a long, the stop is below entry. For a short, it is above entry. The corresponding positive distance is planned risk per share before costs. If the direction is unspecified and the user asks only for the math, label the direction implied by the stop before calculating. Stop when entry equals stop, the direction is inconsistent, or the costs consume the budget.
2. Subtract any known fixed round-trip costs from the cash risk budget. Add any user-supplied per-share round-trip fees and slippage to the price distance. Clarify whether costs are per fill or round trip. If costs are unknown, label the calculation as before costs.
3. Divide the available risk budget by the risk per share and round down to whole shares. Apply a buying-power, cash or quantity cap only if the user specifies a verified limit. If the user supplies a remaining daily loss budget, cap planned risk at that budget. Show the resulting planned loss and notional.
4. If the user supplies a target, show reward-to-risk with the same cost assumptions. Compare scenarios only if asked.

For the example of a $250 risk budget, a $50 long entry, a $49.20 stop and $0.02 round-trip slippage per share, the distance plus slippage is $0.82 and the hypothetical size is 304 whole shares before any additional fees.

The math does not require an account connection. Use a declared technical tool only for evidence the user actually requests, such as dated ATR. Let the user choose the risk budget, entry and stop. A gap, partial fill or market liquidity can make the actual loss differ from the planned loss. Use the broker's verified limits for any margin question.
