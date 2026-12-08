# Implementation patterns

The [design brief](../design/experiment-brief.md) defines the experiment. Implementations adapt it to a particular toolchain. They do not redefine it.

The [local Python replay](python/README.md) is the first runnable example. A SQL-first workflow or a managed batch pipeline can implement the same contract.

## Shared handoff

- **Inputs:** entity ID, event time, availability time, observations, outcome events, and the agreed eligible population and evaluation split.
- **Output:** one row per entity and scoring time, with target event, prediction horizon, score or rank, and a version identifier.
- **Evaluation:** apply the same event-matching rules and inspection budget to the baseline and candidate. Publish the dataset version, split, threshold selection method, metrics and limitations.
- **Reproduction:** state dependencies, commands, expected artifacts and compute requirements. Use public or synthetic data. Do not commit raw datasets, credentials, or operational records.

A platform is interchangeable when another team can reproduce the decision and evaluate it under the same rules.
