# Predictive Analytics Playbook

**[Open the website → What’s worth predicting?](https://jymiller.github.io/predictive-analytics-playbook/)**  
No GitHub login needed. Start there for the visual Jay Plus One field lesson.

A practical playbook by **John Miller** for deciding which predictive analytics problems are worth solving, before choosing a platform or a model. The first example is transit fleet maintenance: can we identify a fault early enough to schedule an inspection rather than swap a bus mid-route?

## Hackathon field lab: from a warning to a decision

**[Open the interactive fictional field lab](https://jymiller.github.io/predictive-analytics-playbook/field-lab.html)** — a completed experiment brief with a runnable browser replay, comparison chart, six-month cost scenarios, fictional feasibility log and downloadable session.

Start with the [completed Northbank brief](examples/northbank-experiment-brief.md), then explore the working demo. All Northbank records and results are invented. The tiny replay does not meet the brief's pilot gate; a timely alert is not an avoided disruption.

The lab also includes a [ready-made 36-second captioned video](https://jymiller.github.io/predictive-analytics-playbook/media/northbank-walkthrough.mp4), a visual walkthrough, a browser WebM video export where supported, and an SVG chart export. The [video script and media kit](media/field-lab-storyboard.md) provide a hackathon demo sequence and a starting point for a future Milbird / Jay Plus One YouTube edition. Video export contains no audio; no channel publication or integration is connected.

The browser lab runs as static HTML, CSS and JavaScript on GitHub Pages. It has no live data feed or shared database. Annotations stay in page memory until reset or reload; download the fictional session to keep them.

## Find your way around

| If you want to… | Start here |
| --- | --- |
| Understand the story | [Browse the website](https://jymiller.github.io/predictive-analytics-playbook/) for Albany and Ravenna, the decision timeline, and the break-even exercise. |
| Decide what’s worth solving | Read the [value-case research](research/fleet-maintenance-value-case.md), then choose a target and the action it could change. |
| Plan a fair experiment | Fill in the [experiment brief](design/experiment-brief.md): who acts, what they know then, useful lead time, a baseline, and the evidence needed for a pilot. |
| Use a completed brief | Read the [fictional Northbank experiment](examples/northbank-experiment-brief.md), including gates, costs, action records and stop conditions. |
| Explain it visually | Watch the [field lab walkthrough](https://jymiller.github.io/predictive-analytics-playbook/field-lab.html#watch), export a chart/video, or use the [production script](media/field-lab-storyboard.md). |
| See a worked example | Walk through [predictive maintenance](examples/predictive-maintenance.md) and its public data sources. |
| Run or extend it | Try the [local Python replay](implementations/python/README.md) or build another [implementation](implementations/README.md) against the same evaluation rules. |

Run the example from the repository root with Python 3.10 or newer:

```sh
python3 implementations/python/replay.py
```

It runs without credentials or a cloud account, and the data and results are deliberately fictional. The research links to public studies and datasets; it does not contain operational records, and the example does not validate a production model.

**Credit:** John Miller, *Predictive Analytics Playbook* (Jay Plus One). Please link back to [this repository](https://github.com/jymiller/predictive-analytics-playbook) when referencing the playbook. Third-party research and datasets retain their own terms.
