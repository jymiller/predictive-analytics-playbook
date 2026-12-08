# Example: fleet predictive maintenance

**Decision:** Which vehicles should a maintenance planner inspect before they return to service?

Pick one qualifying event and one inspection. For example, rank vehicles at the end of a shift for review before their next dispatch. Choose a useful warning window with the shop; a late warning and one that arrives too early to act are different outcomes. Keep standard maintenance and safety procedures in force.

## Public data to practice on

| Dataset | Useful for | What it does not prove |
| --- | --- | --- |
| [Scania Component X, v3](https://researchdata.se/en/catalogue/dataset/2024-34/3) | Anonymized heavy-duty truck operating histories, vehicle specifications, and time-to-repair/replacement labels. The catalog lists CC BY 4.0. Preserve the supplied vehicle-level splits. | Repair/replacement is not necessarily a roadside failure. Published lead-time buckets are in dataset time steps, not verified clock hours. |
| [MetroPT-3](https://archive.ics.uci.edu/dataset/791/metropt+3+dataset) | A transit train compressor's timestamped pressure, temperature, and current data, with four reported fault intervals. Useful for showing an alert on a timeline. | One asset and four intervals do not establish fleet-wide accuracy; treat this as an illustration. |
| [FTA National Transit Database: Vehicle Maintenance](https://www.transit.dot.gov/ntd/data-product/2025-annual-database-vehicle-maintenance) | Aggregate context for reported mechanical failures and how the industry describes them. | No per-vehicle telemetry or pre-event labels for training this model. |

## Offline proof of concept

1. Score each eligible vehicle at a fixed cutoff, using only history available then. Derive recent trends or changes from the earlier readouts.
2. Compare a simple rule with a candidate model; keep the same split, ranking policy, and inspection budget for both.
3. Replay the holdout in order. Show the ranked list at each cutoff and, for each caught event, its first actionable alert and the warning time. Show missed events and unnecessary inspections too.
4. If the comparison is promising, try a silent pilot: planners can review and annotate recommendations, but scores do not trigger work orders or take vehicles out of service.

For the real-world version, you need a joinable asset ID, dates when telemetry became available, work-order and repair dates, and a reliable distinction between the event you care about and other work. If the evidence cannot support that distinction, fix the label definition before training.
