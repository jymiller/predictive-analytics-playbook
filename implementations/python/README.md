# Local Python example

Run from the repository root with Python 3.10 or newer:

```sh
python3 implementations/python/replay.py
```

No dependencies, credentials, downloads, or network access are required. The script uses a fictional eight-vehicle snapshot, ranks vehicles once, and gives both methods the same two-inspection budget. It compares a service-hours rule with a fixed illustrative signal score. The score does not use outcome data.

The example returns 0 of 3 timely events for the baseline and 2 of 3 for the illustrative score, with 4 and 6 days of warning. These are deliberately constructed sample results, not validation of either approach. A check confirms that an alert on a vehicle with inadequate follow-up is not counted as a false alert.

A full implementation would use real timestamped observations, repeated scoring cutoffs, event matching across alerts, vehicle/time holdouts, and a shop-defined intervention window. Keep those rules in the [design brief](../../design/experiment-brief.md), not in platform-specific assumptions.
