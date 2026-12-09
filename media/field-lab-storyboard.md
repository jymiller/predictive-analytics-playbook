# Field lab media kit: from a warning to a decision

**Edition:** Northbank fictional field lab v1. All fleet records, costs and replay results are invented. Created for John Miller's Predictive Analytics Playbook / Jay Plus One. This is a production source pack; nothing has been uploaded to YouTube or integrated with Milbird.

[Open the field lab](https://jymiller.github.io/predictive-analytics-playbook/field-lab.html) · [Completed fictional brief](../examples/northbank-experiment-brief.md)

## Ready now

[Play or download the rendered 36-second video](https://jymiller.github.io/predictive-analytics-playbook/media/northbank-walkthrough.mp4) (MP4, visible captions, no audio). The ready-made MP4 is encoded from the tested browser recording with H.264/yuv420p and fast-start metadata. The file is also saved in the public site source under docs/media/.

- A six-scene, 36-second browser walkthrough with visible captions and manual scene controls.
- A browser-generated 1280 × 720 WebM download, with captions and no audio, when MediaRecorder and canvas capture are supported. Click **Download captioned video**, keep the tab visible for 36 seconds, and keep the resulting download. The export always uses the fixed default scenario.
- A vector SVG comparison chart that reflects the selected replay capacity, suitable for editing and slide use.
- JSON export of current replay capacity/results, economics assumptions and fictional feasibility annotations. It is a session snapshot, not an operational audit log.
- A full fictional brief and the existing runnable Python fixture. The browser and Python default ranking/results agree.

No account, API key or server is required. There is no cloud save, live operational feed, narration audio or automatic channel publishing. Safari/other browsers without WebM recording can still run the lesson; use the manual scenes and this script for production.

## 36-second storyboard and narration draft

| Time | Visual | Voiceover draft |
| --- | --- | --- |
| 00:00–00:06 | Three decision cards: target, capacity, actor | Start with a decision: which two buses should the planner inspect? This fleet is fictional. |
| 00:06–00:12 | Alert → Inspect → Possible failure timeline | A warning helps only when the shop still has time to act. Here, the useful window is one to seven days. |
| 00:12–00:18 | Baseline 0/3 versus candidate 2/3 | At equal capacity, the signal score catches two timely events. Eight invented buses do not validate a model. |
| 00:18–00:24 | Replay → Silent pilot → Controlled trial | Timely is not prevented. Test whether people can act, then use a controlled trial to measure impact. |
| 00:24–00:30 | Three avoided incidents / six-month cost basis | Three actually avoided incidents cover the sample costs. This is a scenario, not measured savings. |
| 00:30–00:36 | Brief, chart, log and media source collection | Keep the reasoning, chart and action log together. Change the assumptions and explore the playbook. |

The WebM has its own visible captions. The voiceover is a draft for human recording and should be timed in an editor; it is not synthesized audio in the export.

## Hackathon demonstration: approximately three minutes

1. **0:00 — Show the problem.** Open the field lesson. Explain why an actionable maintenance decision comes before a model or vendor.
2. **0:20 — Run the comparison.** Show the default two-inspection replay and its chart. Expand the fictional records; point out that future event fields are evaluation-only.
3. **0:50 — Stress the limits.** Change capacity to four. A06 has incomplete follow-up and must not become a confirmed negative. Restore capacity two.
4. **1:15 — Test the business case.** Set assumed prevention to zero, then three, then six. Explain that the replay cannot choose this number.
5. **1:45 — Make it operational.** Change a sample feasibility reason to “Mandatory work takes priority.” Export the session and explain the gap between a sample annotation and a real audit trail.
6. **2:15 — Show the gates.** Open the completed brief. The toy fixture fails the 50-event evidence gate. A silent pilot measures feasibility; a separately designed controlled trial measures effect.
7. **2:45 — Close with the collection.** Show the blank brief, research sources, implementations and this media pack. Invite the next problem to reuse the same evaluation discipline.

## Visual and claim rules

Use warm paper/brown/rust styling consistent with the existing Jay Plus One field lesson. Keep “fictional” visible in recordings, screenshots, charts and exported filenames. Keep the outcome denominator and inspection capacity beside the comparison. Do not label caught events as savings, failures prevented, production accuracy or causal lift.

The 1–7-day fictional window is a design assumption. It is not the Albany observed 2–6-day warning result. Albany and Ravenna belong to the separately cited public research section; neither study validates Northbank or this score.

## Later Milbird and Jay Plus One edition

Use this repository as the public source of truth for the educational brief, fixture, scripts and assets. A future Milbird edition could arrange these same public assets into an episode workspace, with a human-recorded introduction, narration and YouTube cut. No private sources or client details should enter the source pack.

Before an actual channel release, review the final cut, captions, public source citations, brand spelling, third-party asset terms and the publication destination. The playbook's license decision remains open; this media pack does not select a license or inherit any Client Workbench proposal.
