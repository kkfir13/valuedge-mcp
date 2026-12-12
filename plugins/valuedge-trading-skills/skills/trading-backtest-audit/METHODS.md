# Audit rubric
1. Point-in-time: can each input be known before the signal and fill? Are adjustments and unavailable bars disclosed? Unknown is not passed.
2. Execution: same-close after observing close is potentially look-ahead; next-open gaps, costs and stop/target ambiguity matter.
3. Selection: record number of configurations, whether the holdout was predeclared, and whether tests share data. Check security-selection and survivorship biases.
4. Outcomes: report count, dates, costs, drawdown, benchmark and concentration. One huge winner cannot establish robustness. If cashflows or equity series are missing, do not calculate account returns from trades.
5. Evidence grades: observed evidence, limitation, unknown. Do not manufacture confidence intervals or a composite score.
Research background: Bailey et al., https://doi.org/10.21314/JCF.2016.322 and Jegadeesh & Titman, https://doi.org/10.1111/j.1540-6261.1993.tb04702.x. This checklist is original, not a replication of either methodology.
