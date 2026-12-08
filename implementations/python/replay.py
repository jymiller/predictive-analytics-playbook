"""One-cutoff predictive-maintenance replay. All data are fictional."""
from dataclasses import dataclass

MIN_LEAD, HORIZON, MAX_INSPECTIONS = 1, 7, 2


@dataclass(frozen=True)
class Vehicle:
    asset_id: str
    hours_since_service: int
    pressure_drop: float
    temperature_rise: float
    event_in_days: int | None
    observed_for_days: int


# The first four fields represent data available at scoring time.
# Event times and length of follow-up are used only for evaluation.
FLEET = (
    Vehicle("A01", 210, 3.1, 2.6, 4, 7),
    Vehicle("A02", 195, 2.2, 3.8, 6, 7),
    Vehicle("A03", 490, 0.6, 0.1, None, 7),
    Vehicle("A04", 460, 0.2, 0.7, None, 7),
    Vehicle("A05", 120, 0.8, 0.6, None, 7),
    Vehicle("A06", 330, 0.5, 0.2, None, 3),
    Vehicle("A07", 280, 1.1, 0.3, 2, 7),
    Vehicle("A08", 250, 0.7, 0.4, None, 7),
)


def baseline(v):
    return v.hours_since_service


def candidate(v):
    # A fixed illustrative score, not a trained model.
    return v.pressure_drop + 0.5 * v.temperature_rise


def evaluate(score, vehicles=FLEET, budget=MAX_INSPECTIONS):
    ranked = sorted(vehicles, key=lambda v: (-score(v), v.asset_id))
    alerts = ranked[:budget]

    def timely(v):
        return v.event_in_days is not None and MIN_LEAD <= v.event_in_days <= HORIZON

    def unknown(v):
        return v.observed_for_days < HORIZON and (
            v.event_in_days is None or v.event_in_days > v.observed_for_days
        )

    events = sum(timely(v) for v in vehicles)
    caught = sum(timely(v) for v in alerts)
    unknown_alerts = sum(unknown(v) for v in alerts)
    return {
        "inspection_list": [v.asset_id for v in alerts],
        "caught_events": caught,
        "eligible_events": events,
        "missed_events": events - caught,
        "no_timely_event": len(alerts) - caught - unknown_alerts,
        "insufficient_follow_up": unknown_alerts,
        "lead_days": [v.event_in_days for v in alerts if timely(v)],
    }


if __name__ == "__main__":
    b, c = evaluate(baseline), evaluate(candidate)
    assert b["inspection_list"] == ["A03", "A04"]
    assert c["inspection_list"] == ["A01", "A02"]
    assert (b["caught_events"], c["caught_events"], c["eligible_events"]) == (0, 2, 3)
    assert evaluate(lambda v: int(v.asset_id == "A06"), budget=1)["insufficient_follow_up"] == 1
    for label, result in (("service-hours baseline", b), ("illustrative signal score", c)):
        print(f"{label}: {result}")
