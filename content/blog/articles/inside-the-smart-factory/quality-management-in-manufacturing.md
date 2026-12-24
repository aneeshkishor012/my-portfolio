---
title: "Day 16 — Quality Management in Manufacturing"
slug: "quality-management-in-manufacturing"
description: "Making more products is not enough. Learn how factories make sure products meet requirements."
author: "Aneesh Kishor K"
category: "manufacturing-it"
tags: ["Quality Management","Manufacturing IT","Manufacturing","QMS","Engineering"]
series: "inside-the-smart-factory"
seriesOrder: 16
status: "published"
publishedAt: "2026-12-24"
updatedAt: null
coverImage: "/blog/inside-the-smart-factory/day-16/00_Cover.png"
coverImageAlt: "Day 16 — Quality Management in Manufacturing — article cover"
mediumUrl: null
canonicalSource: "portfolio"
featured: false
---

## Two identical-looking devices

Two Device A units come off ABC's assembly line. Both look perfect, but one has an internal connection fault. A customer cannot tell the difference by looking at the box. The factory must define what good means, verify it and respond when requirements are not met.

Quality management organizes the processes, responsibilities and records that help achieve specified requirements. Inspection is one activity within this larger approach. A factory also needs approved specifications, trained people, suitable equipment, measurement methods, nonconformance handling and improvement.

Quality is not simply the inspection department's job. Every activity that influences the product contributes to the result.

![Quality and Performance in an electronics factory](/blog/inside-the-smart-factory/day-16/01_Illustration.jpg)

*Illustrative scene at ABC Manufacturing: quality and performance.*

## Check quality at the right time

Incoming quality control may evaluate materials before they are released to production. In-process inspection checks characteristics while the product is being made. Final inspection or testing verifies defined requirements before release or delivery.

ABC checks supplied components as required, verifies selected assembly characteristics, tests device functions and records the final release status. Early detection reduces the number of products potentially affected by a repeated issue.

Some characteristics can be checked automatically for every unit. Others use approved sampling plans because testing may be expensive, destructive or time-consuming. Sampling does not guarantee that every untested unit is defect-free; it supports decisions according to the approved method.

![Quality throughout manufacture](/blog/inside-the-smart-factory/day-16/02_Quality_throughout_manufacture.png)

*Quality checks can occur at different stages, not only after assembly.*

## Nonconformance, rework and scrap

A nonconformance means a requirement has not been met. A defect is a particular undesirable condition. When an inspection fails, the unit or lot may be put on hold while authorized personnel investigate and decide its disposition.

Rework attempts to bring the product into conformance using approved procedures. It normally requires verification afterward. Scrap is material or product that will not continue as usable production under the defined disposition. Other dispositions may be possible under approved rules.

Imagine ABC inspects 1,000 devices. 970 pass first time, 20 require rework and 10 are rejected for scrap. First Pass Yield (FPY) is 970/1,000 = 97%, assuming all 1,000 entered the same measured inspection process. If 18 of the rework units later pass, final accepted output becomes 988, and two remain unresolved or are scrapped according to the disposition. The first-pass rate remains 97%.

![Inspection outcome, example](/blog/inside-the-smart-factory/day-16/03_Inspection_outcome_example.png)

*The initial outcomes reconcile to the 1,000 inspected units; later release is a separate event.*

## Preventing the next defect

If several units fail because of a connection problem, simply repairing each one may not prevent recurrence. Quality and process engineers can investigate material lots, station results, tooling and conditions. Root-cause analysis seeks to understand why the issue happened.

Corrective action should address an identified cause and be verified for effectiveness. A change to a physical process requires the site's approval and validation procedures. Statistical Process Control, which we explore tomorrow, helps monitor variation and detect changes early.

## A developer's perspective

Model inspection plans and results separately. An inspection plan defines characteristics, units, requirements, method and revision. A result captures the measured value, decision, operator or device, timestamp and relevant serial or lot. A disposition record describes authorized next steps.

Preserve failed results when a product is reworked. A history should show failure, authorized rework, subsequent result and final disposition. If a gauge is out of calibration, site quality procedures determine how to evaluate affected measurements; software should retain the instrument identifier where required.

Design a queue for held products and a dashboard for first-pass yield, defect categories and open nonconformances. Give each KPI an explicit denominator. A quality dashboard should not count reworked-and-passed units as first-pass accepted.

## An inspection result is a decision with evidence

Imagine one device fails the functional test for a display-related characteristic. A record should identify which unit was tested, the approved inspection requirement, the observed result, the test station and when it occurred. The team may decide that the unit requires rework, but that decision must be made under the appropriate quality procedure.

After approved rework, the same characteristic may be retested. If the device passes, its final status changes, but the initial failure remains a meaningful historical record. Quality engineers can use it to investigate repeating issues and calculate first-pass performance.

Now imagine the result was accidentally entered against a different serial. The solution is not to delete the wrong row silently. Follow the data correction process, preserve an audit trail and ensure the actual physical unit is evaluated and correctly identified.

This scenario demonstrates why manufacturing quality software needs controlled master data, validation and permissions. A trustworthy record supports release decisions, customer investigations and continuous improvement.

## Key takeaways

- Quality is managed throughout the production process.

- First-pass acceptance and final acceptance are different.

- Nonconformance history and authorized disposition must be retained.

## Think about it

**970 of 1,000 devices pass first time; 18 more pass after rework. What is first-pass yield?**

Take a moment to work it out before checking the answer.

**Answer:** 97%. Rework improves final accepted output, not first-pass yield.

## What’s next?

Day 17 introduces Statistical Process Control and the idea of monitoring process variation.

If this article helped you, follow the series and share your thoughts in the comments. Let’s keep learning, one factory concept at a time.

*ABC Manufacturing, its products and all numerical scenarios are fictional teaching examples. Visuals are original illustrations and conceptual diagrams.*

## Further reading

- [ASQ — Quality glossary including first pass yield](https://asq.org/quality-resources/quality-glossary)

- [NIST — Process control techniques](https://itl.nist.gov/div898/handbook/pmc/section1/pmc12.htm)
