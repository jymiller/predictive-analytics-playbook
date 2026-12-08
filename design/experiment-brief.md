# Predictive analytics experiment brief

Fill this in before choosing a model. For a worked example of choosing a problem worth solving, see the [fleet maintenance value case](../research/fleet-maintenance-value-case.md).

| Decision | What to write down |
| --- | --- |
| Who acts? | Name the role, the decision cadence, and who can override the recommendation. |
| What changes? | Specify the intervention, its cost and capacity. Say what happens today without a score. |
| What is being predicted? | Define the asset or entity, the moment we score it, the qualifying event, and the minimum useful lead time and maximum horizon. |
| What did we know then? | List sources and distinguish event time from when the record became available. Exclude later work-order notes and post-event readings. |
| What counts as evidence? | Compare against the current process or a simple rule. Agree on alert volume, event-level recall, false alerts and usable lead time before tuning. |
| What earns a pilot? | Set minimum evidence and document what would stop the experiment. In a pilot, keep people in control and log whether they could act. |

## Backtest

- Make one prediction per entity and scoring cutoff. Only use data available at or before the cutoff.
- Hold out entities where possible and use a later time window for deployment-like evaluation when date coverage allows. Keep the final test untouched while tuning.
- Do not treat an entity as a negative if its follow-up ends before the horizon. Distinguish planned work from qualifying unplanned events where the source allows it; state when it does not.
- Deduplicate alerts and count each matching event once. Apply the same inspection capacity and alert suppression policy to the baseline and the candidate.
- Report the comparison at the same alert budget: events detected within the useful window, missed events, unnecessary inspections, and the distribution of warning time. Report counts with rates and document missing data.
- Use the backtest to estimate whether an alert could have been useful. Only a real pilot can show whether the intervention prevents disruption.
