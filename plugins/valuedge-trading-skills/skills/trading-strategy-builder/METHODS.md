# Hypothesis families and controls
- Trend following: predefine moving-average relationship or crossover with completed close data. Persistent condition versus transition must be explicit.
- Mean reversion: define oversold threshold, crossing direction, exit and a trend/volatility filter if supported. A falling price need not revert.
- Breakout: use a prior range without the signal bar, confirmation and exit rules. Verify the backend's actual indicator lookback semantics.
- Volatility contraction: define quantitative range/volatility measure and comparison window; if unavailable in the preview schema, leave the spec unexecuted.
- Momentum: distinguish cross-sectional ranking from single-security historical momentum. Narasimhan Jegadeesh and Sheridan Titman, Returns to Buying Winners and Selling Losers (1993), provides research background. The paper does not establish that a particular strategy will work.
- Predeclare benchmark, dates, costs, selection objective and holdout. No tuning on holdout. Research Lab's daily long-only scope is not a universal engine.
