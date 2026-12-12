# Audit rubric
1. Point-in-time: can each input be known before the signal and fill? Are adjustments and unavailable bars disclosed? Unknown is not passed.
2. Execution: same-close after observing close is potentially look-ahead; next-open gaps, costs and stop/target ambiguity matter.
3. Selection: record number of configurations, whether the holdout was predeclared, and whether tests share data. Check security-selection and survivorship biases.
4. Outcomes: report count, dates, costs, drawdown, benchmark and concentration. One huge winner cannot establish robustness. If cashflows or equity series are missing, do not calculate account returns from trades.
5. Evidence grades: observed evidence, limitation, unknown. Do not manufacture confidence intervals or a composite score.
Research background: David H. Bailey, Jonathan M. Borwein, Marcos López de Prado, and Qiji Jim Zhu, The Probability of Backtest Overfitting (2017), and Narasimhan Jegadeesh and Sheridan Titman, Returns to Buying Winners and Selling Losers (1993). The checklist does not replicate either methodology.
