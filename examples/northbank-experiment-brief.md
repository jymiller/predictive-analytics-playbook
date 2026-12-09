# Completed fictional experiment brief: Northbank Transit

**Status:** design complete for an illustrative replay and a 30-operating-day silent pilot; no operational deployment or efficacy claim. Northbank Transit, its people, fleet, costs and all results below are invented. This is a teaching example, not Albany, Ravenna or a client project.

[Open the interactive field lab](https://jymiller.github.io/predictive-analytics-playbook/field-lab.html) · [Blank experiment brief](../design/experiment-brief.md) · [Video and media plan](../media/field-lab-storyboard.md)

## 1. Problem and decision

Northbank has 80 buses. Its fictional planning baseline is 48 cooling-system disruptions in 2.4 million vehicle-km per year: 20 per million km. A qualifying disruption is an unplanned in-service removal confirmed by a mechanic as a cooling-system fault. Planned repairs and unrelated road calls do not qualify.

The maintenance planner ranks eligible buses at 18:00 local depot time each operating day. The decision is which **two additional inspections** to propose before the next dispatch. Existing statutory, scheduled and safety-triggered maintenance always takes priority. The shift supervisor can override a recommendation and records why. A mechanic determines any repair; a score never clears a bus for service.

A useful warning arrives **1–7 elapsed days inclusive** before a qualifying event and before the last feasible inspection slot. An event fewer than one day away is late for this experiment; more than seven days is outside its target horizon.

## 2. Data and eligibility

Use pseudonymous asset IDs, daily operating hours, pressure-drop and temperature-rise summaries, source event time, received-at time, dispatch roster, work orders, inspection findings and confirmed disruption records. Score only records received by the cutoff. Never use later diagnoses or post-event readings as features.

Eligible buses are active, scheduled for service, have a complete prior 24-hour sensor summary received by cutoff, and have no open cooling repair, scheduled cooling inspection or active alert suppression. Ineligible buses stay in ordinary maintenance; report their count and reason. Missing records are not zero readings. Use UTC instants for arithmetic and local depot time only for display.

The data steward checks join coverage and timestamp availability; an independent maintenance reviewer adjudicates event type without seeing the candidate score. Freeze a versioned data snapshot, label rules and exclusions before evaluation. No private or client data belongs in this repository.

## 3. Comparison contract

- Baseline: rank eligible buses by operating hours since service, descending.
- Candidate: pressure drop + 0.5 × temperature rise, a fixed illustrative score, not a fitted model.
- Both: two proposals per cutoff, ties broken by asset ID ascending. Apply identical eligibility, capacity and suppression.
- Use early months for design, a later validation window for policy choices, and a final later six-month holdout. Keep final outcomes hidden until rules are frozen. Hold out vehicle groups too where coverage supports it; report any overlap and the resulting limits on generalization.
- Suppress a bus for seven elapsed days after an alert. An open repair extends suppression until return to service; return to service never shortens the seven-day period.
- Match an alert to the earliest subsequent qualifying event for that asset, within 1–7 days inclusive. Each alert and event matches at most once. Later events need a new unsuppressed alert; do not count repeated symptoms as separate disruptions before return to service.
- If follow-up ends before day seven, do not count the record as a confirmed non-event. A confirmed event within observed follow-up can still be matched. Report all incomplete follow-up separately.
- A late alert does not earn timely credit. An alert without a timely event is **unmatched**, not automatically an unnecessary inspection. Report inspection findings and actual work separately.
- Include all qualifying events on eligible scoring occasions in the event-recall denominator; publish excluded and late events separately. Fix eligibility using information available then.

Example: an alert at day 0 matched to an event at day 4 earns four days of warning. A second alert on day 1 is suppressed. An event at day 0.5 is late; an event at day 8 does not match. Follow-up ending at day 3 with no event is unknown.

## 4. Evidence and gates

Report event counts alongside recall, missed events, unmatched alerts, incomplete follow-up, proposals used, and median/range of usable warning time. Report coverage by depot and vehicle cohort. Estimate the paired candidate-minus-baseline recall difference with a 95% interval using resampling by vehicle; preserve each vehicle's time history. Record uncertainty and small-cohort limits.

**Replay → silent pilot:** at least 50 adjudicated qualifying holdout events; at least 10 percentage points more timely recall at the same capacity; lower bound of the paired 95% interval above zero; at least 95% timestamp/join coverage; no known future-data leakage. Any failure is no-go or inconclusive. Do not repeatedly tune against the final test; a changed policy needs new untouched evidence.

**Current toy result:** at one cutoff and capacity two, baseline catches 0 of 3 timely events; candidate catches 2 of 3. Candidate warning times are 4 and 6 days. One other bus has only three days of follow-up. This tiny constructed result does **not** meet the replay gate. The browser and Python demos reproduce this teaching fixture, not the full longitudinal protocol above.

**Silent pilot:** if the replay gate is eventually met, observe 30 operating days and at least 40 delivered proposals. Scores remain observational and do not trigger work orders, removals or schedule changes. Planners annotate hypothetical feasibility after making their normal decisions; conceal scores until then to reduce influence. Record any contamination.

Advance only if at least 90% of proposals are delivered within 15 minutes, at least 80% reviewed within two hours, and at least 70% could have been inspected before next dispatch, with no displacement of mandatory work. These are fictional design thresholds, not industry standards.

**Intervention trial:** not authorized by these teaching results. Before it starts, freeze a separately reviewed protocol: randomize vehicles 1:1 within depot/cohort, preserve assignments, reserve equal extra inspection capacity in both arms, and compare qualifying disruptions per vehicle-km by assigned arm. Count crossovers in the assigned arm and report adherence, spillover and exposure. Use a rate-ratio analysis accounting for repeated events per vehicle. Planned target is at least 25% fewer disruptions, a 95% interval excluding no benefit, and positive incremental net value under conservative costs. A statistician must size the trial for that target and agree an exposure/duration cap before enrollment; if the available fleet cannot support it, do not start or claim causal benefit. A simple before/after comparison is insufficient.

## 5. Economics: six-month decision basis

All amounts are fictional incremental dollars over six months.

| Item | Assumption |
| --- | ---: |
| Setup and system operations | $6,000 |
| Additional inspections, shop time, planned interventions and downtime | $1,500 |
| Total added cost | $7,500 |
| Avoidable loss per incident actually prevented | $2,500 |
| Break-even | 3 incremental avoided incidents |

Sensitivity: 0 prevented → −$7,500; 3 → $0; 6 → +$7,500. These are assumptions, not estimates derived from caught events. Reconcile the $1,500 work allowance with actual inspection count and unit cost before funding. Test cost overruns and lower avoidable loss too. Do not count repair cost as avoided when merely moved earlier, or price passenger effects without support.

## 6. Who operates it and what gets logged

| Owner | Obligation |
| --- | --- |
| Maintenance planner | Review the list; record decision and hypothetical/actual feasibility |
| Shift supervisor | Own capacity and overrides; preserve mandatory work |
| Mechanic | Record findings, work, return to service and incremental shop time |
| Data steward | Verify timestamps, source completeness and stable asset joins |
| Evaluation lead | Freeze rules, adjudicate independently and report gates/uncertainty |
| Operations sponsor | Decide advance, stop or inconclusive against the written gates |

Minimum record: experiment/version, stage, asset, cutoff, alert delivered/reviewed timestamps, baseline/candidate score and rank, eligibility, decision, override/non-action reason, available slot, proposed/completed inspection time, findings, intervention, return to service, qualifying event and observed-through time, exposure, incremental cost. Separate hypothetical annotations from actual actions. Preserve an append-only audit trail in a real pilot.

Stop immediately for displacement of mandatory work, unsafe workflow, a material privacy issue, or known future-data leakage. Pause for three consecutive operating days below 95% source coverage or demand above the reserved inspection capacity; investigate before restarting. Report changes and restarts; do not silently discard bad days.

## 7. What this edition can run

The field lab runs entirely in the browser: one-cutoff ranking, matching, capacity comparison, cost sensitivity, sample action annotations and JSON download. It has no server, telemetry feed or shared database. Changes remain in page memory until reset/reload; export if needed. Use fictional records only. The Python replay remains an independent minimal implementation of the same one-cutoff fixture.

The six-month economics panel is a separate scenario, not an extrapolation from eight buses. No toy result is evidence of an avoided disruption. The Albany and Ravenna public studies remain in the [research value case](../research/fleet-maintenance-value-case.md), separate from this invented brief.
