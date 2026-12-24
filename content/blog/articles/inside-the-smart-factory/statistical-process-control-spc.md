---
title: "Day 17 — Statistical Process Control (SPC)"
slug: "statistical-process-control-spc"
description: "How can a factory notice a process changing before defects become widespread?"
author: "Aneesh Kishor K"
category: "manufacturing-it"
tags: ["SPC","Quality Management","Manufacturing IT","Statistics","Manufacturing"]
series: "inside-the-smart-factory"
seriesOrder: 17
status: "published"
publishedAt: "2026-12-24"
updatedAt: null
coverImage: "/blog/inside-the-smart-factory/day-17/00_Cover.png"
coverImageAlt: "Day 17 — Statistical Process Control (SPC) — article cover"
mediumUrl: null
canonicalSource: "portfolio"
featured: false
---

## A small variation is normal

At ABC, a test process measures the output voltage of Device A. The target is 5 volts. Measurements vary slightly even when the process appears stable. A series of readings might be 5.00, 5.01, 4.99, 5.02 and 5.00 volts.

Variation is not automatically a defect. Every measurement process and manufacturing process has variability. Statistical Process Control (SPC) uses statistical methods to monitor process behavior over time and identify evidence that its pattern has changed.

Instead of only asking whether today's device meets requirements, SPC asks whether the process is behaving like the established baseline.

![Quality and Performance in an electronics factory](/blog/inside-the-smart-factory/day-17/01_Illustration.jpg)

*Illustrative scene at ABC Manufacturing: quality and performance.*

## Common and special causes

Routine variation may arise from the ordinary combination of factors in a stable process. Special-cause variation is associated with a change or unusual source that warrants investigation. A new material lot, tool wear, setup problem or measurement issue might affect results.

A control chart plots observations or a statistic in time or sample order. It typically has a center line and upper and lower control limits derived from an appropriate baseline and statistical method. Depending on the chart type and data, rules can identify unusual points or patterns.

The chart does not identify a root cause by itself. A signal prompts an investigation according to an approved response plan.

![Illustrative voltage trend](/blog/inside-the-smart-factory/day-17/02_Illustrative_voltage_trend.png)

*The upward pattern illustrates why time order matters. This is a trend illustration, not a validated control chart; no control limits are calculated.*

## Control limits are not specification limits

Specification limits come from product or customer requirements. They determine acceptable values for a characteristic according to the approved test.

Control limits are calculated from process data using an appropriate statistical model and established baseline. They help evaluate stability. A process could be stable but incapable of consistently meeting specifications, or show statistical signals while measured units still fall within specifications.

Suppose the approved illustrative specification for a feature is 4.8 to 5.2 V. A reading of 5.13 V may meet that specification, but a statistically unusual trend might still warrant investigation. Whether it is a control-chart signal depends on actual baseline data and selected rules.

Never choose control limits simply because they look visually convenient. Validate the measurement system, sample approach, stability assumptions and appropriate chart method.

![Two different questions](/blog/inside-the-smart-factory/day-17/03_Two_different_questions.png)

*Acceptance and process stability are related but distinct.*

## Select the right chart

The chart must match the data and sampling plan. Individual measurements may use an individuals and moving range approach. Grouped measurements may use appropriate subgroup charts. Attributes such as counts or proportions of defects use other chart types.

In early learning, focus on interpreting time order, units and trends. Later, study sampling assumptions, control-limit derivation, process capability and measurement system evaluation. Process capability indices compare process spread and location with specification limits under relevant assumptions; they are not reliable substitutes for checking stability.

## A developer's perspective

An SPC application needs characteristic, unit, station, product revision, measurement time, sample or subgroup ID, baseline version and approved rules. Preserve raw values instead of storing only pass/fail. Display both specifications and control limits with clear labels, not identical dashed lines.

When the process changes, do not automatically recalculate limits after every new observation; doing so can hide a shift. Follow approved statistical and engineering procedures for baseline changes. Include a signal acknowledgment workflow and investigation record.

For practice, plot simulated voltage data in chronological order. Use the NIST engineering statistics handbook to learn an appropriate control chart before calculating real control limits. Never connect a training chart to automated machine adjustments.

## The same measurements, different stories

Imagine two sets of ten synthetic voltage readings. In the first, values fluctuate around a similar center. In the second, values gradually rise over time while remaining within the illustrative product specifications. A histogram might show their spread, but only the sequence in time reveals the gradual change.

That is why chronological order is so important in SPC. Two observations with the same value are not necessarily equivalent if they come from different processes, revisions or operating conditions. Mixing data that should be analyzed separately can obscure the very behavior you want to detect.

Begin by identifying the characteristic, measurement system and process context. Choose the approved statistical method and establish a baseline using suitable data. Then evaluate whether new observations behave consistently with that baseline. Investigate a signal with process experts before attributing it to a cause.

As a learning exercise, plot the example trend and then randomly reorder its values. Notice how the visible pattern changes. It is a simple way to understand why a process time series is different from a collection of measurements.

## Key takeaways

- SPC monitors process behavior over time.

- Control limits differ from specification limits.

- A signal prompts investigation, not automatic diagnosis.

## Think about it

**Can a value pass product specifications yet contribute to an SPC signal?**

Take a moment to work it out before checking the answer.

**Answer:** Yes. Product conformity and process stability answer different questions.

## What’s next?

Day 18 compares monitoring measurements as they arrive with reviewing historical data later.

If this article helped you, follow the series and share your thoughts in the comments. Let’s keep learning, one factory concept at a time.

*ABC Manufacturing, its products and all numerical scenarios are fictional teaching examples. Visuals are original illustrations and conceptual diagrams.*

## Further reading

- [NIST — What are control charts?](https://itl.nist.gov/div898/handbook/pmc/section3/pmc31.htm)

- [NIST — Individuals control charts](https://itl.nist.gov/div898/handbook/pmc/section3/pmc312.htm)
