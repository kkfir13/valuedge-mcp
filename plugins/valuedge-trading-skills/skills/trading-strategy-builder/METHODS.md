# Hypothesis families and controls
- Trend following: predefine moving-average relationship or crossover with completed close data. Persistent condition versus transition must be explicit.
- Mean reversion: define oversold threshold, crossing direction, exit and a trend/volatility filter if supported. A falling price need not revert.
- Breakout: use a prior range without the signal bar, confirmation and exit rules. Verify the backend's actual indicator lookback semantics.
- Volatility contraction: define quantitative range/volatility measure and comparison window; if unavailable in the preview schema, leave the spec unexecuted.
- Momentum: distinguish cross-sectional ranking from single-security historical momentum. Jegadeesh and Titman (1993), https://doi.org/10.1111/j.1540-6261.1993.tb04702.x is background, not a guarantee.
- Predeclare benchmark, dates, costs, selection objective and holdout. No tuning on holdout. Research Lab's daily long-only scope is not a universal engine.
