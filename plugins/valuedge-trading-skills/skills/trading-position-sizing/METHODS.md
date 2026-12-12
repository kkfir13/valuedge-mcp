# Worked arithmetic (hypothetical)
Example A: budget 250 USD, long entry 50, stop 49.20, round-trip variable cost .02/share; risk per share .82; floor(250/.82)=304; planned loss 249.28; notional 15,200. No margin or liquidity assumed.
Example B: budget 100, entry 20, stop 19, fixed cost 5, notional cap 1,000; risk cap 95 shares, notional cap 50; quantity 50; planned loss 55.
Example C: hypothetical short entry 50, stop 51, budget 100, no modeled costs: 100 shares before margin/borrow constraints. This is educational math, not a supported short simulation.
If fees are already included in per-share loss, do not subtract them twice. A stop may execute at a worse price. Never choose the risk budget.
Background: Van Tharp, Trade Your Way to Financial Freedom, 2nd ed., https://vantharpinstitute.com/product/trade-your-way-to-financial-freedom/. This is an original arithmetic implementation of general risk-unit concepts, not a reproduction or endorsement.
