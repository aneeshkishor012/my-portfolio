---
title: "Day 18 — Real-Time SPC vs Offline SPC"
slug: "real-time-spc-vs-offline-spc"
description: "Two ways to learn from measurements — while the process runs and after it finishes."
author: "Aneesh Kishor K"
category: "manufacturing-it"
tags: ["SPC","Manufacturing IT","Quality Analytics","Real Time Data","Manufacturing"]
series: "inside-the-smart-factory"
seriesOrder: 18
status: "published"
publishedAt: "2026-12-24"
updatedAt: null
coverImage: "/blog/inside-the-smart-factory/day-18/00_Cover.png"
coverImageAlt: "Day 18 — Real-Time SPC vs Offline SPC — article cover"
mediumUrl: null
canonicalSource: "portfolio"
featured: false
---

## When do you want to know?

Yesterday we learned that Statistical Process Control (SPC) monitors the behavior of a process over time. At ABC, a test characteristic begins drifting during a shift. Would it be more useful to detect the change immediately or discover it tomorrow when reviewing the shift report?

Both approaches have value. Real-time or online SPC evaluates incoming process data as operations proceed, within the system's achievable latency. Offline or historical SPC evaluates stored data later, often to investigate patterns, compare periods, validate assumptions or refine analysis.

The distinction is about when and how information is analyzed, not whether one method is inherently more accurate.

![Quality and Performance in an electronics factory](/blog/inside-the-smart-factory/day-18/01_Illustration.jpg)

*Illustrative scene at ABC Manufacturing: quality and performance.*

## Real-time monitoring

An approved measurement device produces a record. The data collection system associates it with a serial or sample, validates units and timestamps, and updates the relevant chart. If an established rule signals an unusual condition, responsible personnel receive an alert according to the response plan.

A useful screen shows the latest value, chart context, signal status, data freshness and which process is being monitored. If the measurement stream stops, the screen should show missing or stale data instead of continuing to display reassuring green status.

Real-time is not a guarantee of instantaneous processing. Acquisition, communication and analysis take time. Requirements should define how quickly a relevant signal must be visible.

![Online SPC workflow](/blog/inside-the-smart-factory/day-18/02_Online_SPC_workflow.png)

*Signals support a defined response; they do not automatically prove a defect or its cause.*

## Offline analysis

At the end of the week, the quality engineer retrieves stored measurements. They may group data by product revision, station, lot, shift or other relevant factors to investigate changes. A historian or database can help reconstruct the order of events.

Offline work is useful for exploring variation, investigating an earlier signal, evaluating the measurement system, studying subgroup design or assessing whether an approved baseline remains appropriate.

Because the analyst has more time and data, the investigation can be more detailed. But a purely historical analysis may discover an issue after many additional units have already been processed. It complements live monitoring rather than necessarily replacing it.

![Historical SPC workflow](/blog/inside-the-smart-factory/day-18/03_Historical_SPC_workflow.png)

*Historical analysis uses context and time ordering to support improvement.*

## A practical scenario

Assume ABC records a voltage characteristic. A live chart indicates a potential change under its approved rule. Staff follow the established action plan and review the affected equipment and product records.

The next day, the engineer compares the time of the signal with a component lot change and instrument records. The coincidence gives a hypothesis, not proof that the lot caused the shift. More evidence is needed, including measurement validity and relevant process history.

Suppose delayed data from a disconnected device arrives after the shift. A historical chart should place it at the measured time where appropriate and identify the delayed arrival. A live screen must not imply that personnel saw the result at its original time if they did not.

## A developer's perspective

Use a consistent measurement schema for both online and offline analysis. Preserve measuredAt, receivedAt, unit, characteristic, source, subgroup and baseline revision. The streaming application evaluates incoming records, while the historical service queries stored measurements by the required time range and context.

Protect against duplicates. Preserve missing observations as missing rather than filling them with zero. Use chart data appropriate to the calculation; a downsampled visualization may not be suitable for statistical analysis. Identify the baseline and rules used for each signal.

Practice with a synthetic stream. Pause it, deliver some events late, show a stale indicator and replay the same observations for a historical report. Compare what was visible during the simulated event with what was available after reconciliation.

## Choosing an alert response and a reporting window

Suppose the latest real-time chart has ten recent measurements and signals an issue according to its configured, approved rule. The operator needs the appropriate response instructions, the station, the characteristic and the time of the signal. They do not need every reading recorded for the past six months on a small station screen.

The offline analyst might need exactly that wider history. They can compare different material lots, inspect revisions or study the timing of equipment changes. Their work may inform a future improvement, but an approved baseline change needs separate validation and review.

Design the interfaces around these different decisions. Live monitoring emphasizes timely visibility, data freshness, context and acknowledgment. Historical analysis emphasizes complete data, reproducible filters, time windows, statistical method and exportable evidence.

In both cases, display the same clearly defined units and chart labels. If a rule changes, retain the relevant configuration version so historical signals can be understood. This makes a live alert and a later investigation parts of one dependable quality process.

## Key takeaways

- Online SPC supports timely monitoring.

- Offline SPC supports detailed investigation and validation.

- Both require reliable data, approved methods and responsible responses.

## Think about it

**A sensor disconnects while a live SPC dashboard shows its last normal value. What should the interface do?**

Take a moment to work it out before checking the answer.

**Answer:** Flag data as stale or unavailable. The last value does not prove that the current process is normal.

## What’s next?

Day 19 combines availability, performance and quality in the Overall Equipment Effectiveness metric.

If this article helped you, follow the series and share your thoughts in the comments. Let’s keep learning, one factory concept at a time.

*ABC Manufacturing, its products and all numerical scenarios are fictional teaching examples. Visuals are original illustrations and conceptual diagrams.*

## Further reading

- [NIST — Process control techniques](https://itl.nist.gov/div898/handbook/pmc/section1/pmc12.htm)

- [NIST — Process control and response plans](https://itl.nist.gov/div898/handbook/pmc/section1/pmc13.htm)
