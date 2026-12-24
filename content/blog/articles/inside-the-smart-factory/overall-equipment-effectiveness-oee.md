---
title: "Day 19 — Overall Equipment Effectiveness (OEE)"
slug: "overall-equipment-effectiveness-oee"
description: "Learn why an operating machine can still lose productive time — and calculate OEE step by step."
author: "Aneesh Kishor K"
category: "manufacturing-it"
tags: ["OEE","Manufacturing IT","Manufacturing Analytics","Production","MES"]
series: "inside-the-smart-factory"
seriesOrder: 19
status: "published"
publishedAt: "2026-12-24"
updatedAt: null
coverImage: "/blog/inside-the-smart-factory/day-19/00_Cover.png"
coverImageAlt: "Day 19 — Overall Equipment Effectiveness (OEE) — article cover"
mediumUrl: null
canonicalSource: "portfolio"
featured: false
---

## The machine was running. Was it effective?

ABC's supervisor says the machine ran for most of the shift. The planner says output was lower than expected. The quality engineer says some units failed. Who is right? All three may be right.

Overall Equipment Effectiveness (OEE) combines three dimensions of production loss within a defined planned production window: availability, performance and quality. It helps teams see whether time was lost because equipment stopped, ran slower than the ideal rate or produced non-good units.

OEE = Availability × Performance × Quality. All factors are ratios; multiply by 100 to express the final result as a percentage.

![Quality and Performance in an electronics factory](/blog/inside-the-smart-factory/day-19/01_Illustration.jpg)

*Illustrative scene at ABC Manufacturing: quality and performance.*

## Step 1: Availability

Assume an illustrative work center has 420 minutes of planned production time. It experiences 42 minutes of counted downtime, leaving 378 minutes of run time.

Availability = Run time ÷ Planned production time.

378 ÷ 420 = 0.90, or 90%.

This captures the time loss under the defined downtime and planned-time rules. Calendar time may include periods when no production was scheduled; those must not be mixed into the denominator without defining the metric. Planned breaks and changeovers must be classified consistently according to the site's agreed OEE approach.

## Step 2: Performance

Suppose the ideal cycle time for the product is 0.5 minute per unit, and the machine produces 700 total units during 378 run minutes.

Performance = (Ideal cycle time × Total count) ÷ Run time.

(0.5 × 700) ÷ 378 = 350 ÷ 378 = approximately 92.6%.

This represents speed-related losses compared with the approved ideal rate. If calculated performance exceeds 100%, investigate the ideal cycle time, counts, units or time basis rather than blindly clamping the number or celebrating the result.

## Step 3: Quality

Of the 700 total units, assume 665 qualify as good according to the site's defined OEE counting point. In this example, units requiring rework are not counted as first-pass good.

Quality = Good count ÷ Total count.

665 ÷ 700 = 95%.

The definition of good output matters. Mixing final accepted quantities after rework with first-pass output could distort comparisons.

![OEE factors and result](/blog/inside-the-smart-factory/day-19/02_OEE_factors_and_result.png)

*Illustrative example; OEE uses the unrounded ratios, with the final value rounded.*

## Combine the factors

OEE = 0.90 × (350 ÷ 378) × 0.95 = approximately 79.17%, rounded to 79.2%.

Another equivalent calculation for this consistent single-product example is fully productive time divided by planned production time: (665 × 0.5) ÷ 420 = 332.5 ÷ 420 = approximately 79.2%.

This does not mean the company is profitable or every asset should achieve the same OEE target. It measures the effectiveness of a defined equipment or process scope against its planned time and ideal rate. Utilization, production attainment, throughput and cost answer different questions.

![Interpreting OEE losses](/blog/inside-the-smart-factory/day-19/03_Interpreting_OEE_losses.png)

*Each stage removes a category of time-equivalent loss.*

## A developer's perspective

Store the planned production window, counted downtime events, run time, ideal cycle time by applicable product, total count and good count. Avoid calculating availability from a machine's current green status. Avoid averaging percentages across shifts without considering the underlying time or quantity weights.

For mixed products, calculate fully productive time using approved ideal cycle times for the product mix and consistent definitions. If the denominator is zero, mark the metric not applicable rather than inventing 0% or 100%. Report data freshness and missing downtime reasons.

Create a dashboard with OEE and the three components, a loss breakdown and a drill-down by equipment and shift. Validate the example against a manual calculation and test zero production, no scheduled time and missing ideal cycle time.

## Two shifts can have the same OEE for different reasons

Suppose one simplified shift has availability 80%, performance 100% and quality 100%. OEE is 80%. Another shift has availability 100%, performance 80% and quality 100%. Its OEE is also 80%.

The first shift primarily lost time while stopped within the defined planned window. The second lost speed-equivalent productive time while operating. They have the same overall number, but the improvement conversations differ. The first team might investigate downtime events. The second might review cycle-time observations, small stops, product mix and equipment conditions.

This is why showing OEE without its factors limits its usefulness. Add the underlying planned time, run time, ideal cycle time and counts. Let readers drill down into the reasons and check whether the metric's input definitions are consistent.

Use careful comparisons: a line with different products, measurement scope or ideal cycle definitions may not be directly comparable. Before interpreting an OEE change, establish whether the process changed or the reporting definition changed.

## Key takeaways

- OEE combines availability, performance and quality.

- Consistent time, count and cycle-time definitions are essential.

- Use factors to investigate losses, not just as a score.

## Think about it

**Availability is 90%, performance is about 92.6% and quality is 95%. What is the OEE?**

Take a moment to work it out before checking the answer.

**Answer:** Approximately 79.2%. Multiply the ratios; do not average the three percentages.

## What’s next?

Day 20 takes a closer look at downtime, reliability and maintenance response.

If this article helped you, follow the series and share your thoughts in the comments. Let’s keep learning, one factory concept at a time.

*ABC Manufacturing, its products and all numerical scenarios are fictional teaching examples. Visuals are original illustrations and conceptual diagrams.*

## Further reading

- [Vorne OEE — Calculating OEE](https://www.oee.com/calculating-oee/)

- [Vorne OEE — Availability, performance and quality factors](https://www.oee.com/oee-factors/)
