# What’s worth predicting? The value case for fleet maintenance

A prediction has value when it changes a decision. For a transit fleet, start with a disruption the shop could plausibly prevent: a bus pulled from service, a missed trip, a tow, or avoidable diagnostic work. Then ask how much notice would let someone do something different. Do not start with the easiest sensor to model.

## Two real transit examples

### Albany, New York: give the shop time to act

The Capital District Transportation Authority (CDTA) piloted predictive maintenance technology on 22 vehicles starting in 2021. The maintenance director described warnings two to six days ahead that let the agency schedule work at a less disruptive time. The case study also reports an agency estimate of fewer road calls after adoption. Those observations support testing whether a warning is usable; they are not a controlled estimate of how many failures another fleet would prevent.

**Design lesson:** Work backward from the shop window. A technically correct alert that arrives after the last practical time to inspect is a miss for this decision.

Source: [Transit Cooperative Research Program, *Use of Automatic Vehicle Monitoring, Vehicle Health Monitoring, and Diagnostic Systems by Transit Agencies*, chapter 6](https://www.nationalacademies.org/read/29236/chapter/6).

### Ravenna, Italy: start with a specific signal and outcome

The Ravenna demonstrator combined oil-quality readings with onboard data to warn maintenance staff about potential engine issues. Its before-and-after comparison reported an approximately 8% reduction in breakdowns per vehicle per 10,000 km. That is a result for that demonstration, not an isolated causal estimate or a benchmark every fleet should expect. The published comparison also makes implementation effort visible: the U.S. DOT summary reports that data-management workload rose during the trial.

**Design lesson:** Pick one plausible failure mechanism, one signal available before failure, and one intervention. Evaluate the operational result, not just whether the sensor detects something unusual.

Sources: [Corazza et al., *Testing an innovative predictive management system for bus fleets: outcomes from the Ravenna case study*](https://doi.org/10.1049/iet-its.2017.0207); [U.S. DOT evaluation summary](https://www.itskrs.its.dot.gov/2022-b01703).

## How to choose the first target

Pull a representative period of road calls, dispatch swaps, and work orders. Group by confirmed failure mode and fleet cohort. Rank the top three candidates using the same questions:

| Question | Evidence to collect |
| --- | --- |
| How big is the disruption? | Incidents per vehicle-mile; service hours lost, missed trips, tows and incremental repair or diagnostic work. Report passenger impact separately if you cannot price it credibly. |
| Could a warning change it? | A signal that was available before failure, a workable warning window, a specific inspection, and a shop with capacity to act. |
| Is the signal worth the extra work? | Compare with the current rule or inspection schedule at the same alert budget. Count additional inspections, parts, planned downtime, and data and operating costs. |

A simple break-even check: **incremental incidents actually prevented × incremental loss avoided per incident**, minus added inspection, planned intervention, and system costs. Keep costs on the same time basis, do not count a repair as avoided if it is merely moved earlier, and do not count a true alert as a prevented incident. Test pessimistic and optimistic assumptions before quoting savings.

Use a historical replay to estimate how many alerts were timely. Follow it with a silent pilot to learn whether the shop could act, then a controlled rollout where practical to measure whether service outcomes improved. Preserve existing inspection and safety rules throughout.

A useful first interview question: **“What were your top three causes of in-service bus swaps last year, and for which one would two days’ notice have changed what the shop did?”**

Next: turn the chosen target into an [experiment brief](../design/experiment-brief.md) or walk through the [fleet maintenance example](../examples/predictive-maintenance.md).
