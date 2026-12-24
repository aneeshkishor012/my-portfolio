---
title: "Day 14 — Production Orders and Work in Progress (WIP)"
slug: "production-orders-and-work-in-progress-wip"
description: "Learn how a factory follows unfinished products from the first operation to completion."
author: "Aneesh Kishor K"
category: "manufacturing-it"
tags: ["WIP","MES","Manufacturing IT","Production Orders","Shop Floor"]
series: "inside-the-smart-factory"
seriesOrder: 14
status: "published"
publishedAt: "2026-12-24"
updatedAt: null
coverImage: "/blog/inside-the-smart-factory/day-14/00_Cover.png"
coverImageAlt: "Day 14 — Production Orders and Work in Progress (WIP) — article cover"
mediumUrl: null
canonicalSource: "portfolio"
featured: false
---

## What does an order authorize?

ABC receives production order WO-101 for 500 Device A units. The order references product and revision, planned quantity, dates and a manufacturing definition. It may contain operations, materials, assigned resources and relevant instructions.

A planned order is not necessarily released for execution. After checks and authorization, a released order can be dispatched to eligible resources. The factory records starts, operation completions, holds, rework and final completion according to its procedures.

A production order provides a common reference for planning, material issue, manufacturing progress and actual results.

![Simplified order lifecycle](/blog/inside-the-smart-factory/day-14/02_Simplified_order_lifecycle.png)

*Holds, cancellation and rework are possible controlled exceptions, not always linear transitions.*

![Manufacturing Execution in an electronics factory](/blog/inside-the-smart-factory/day-14/01_Illustration.jpg)

*Illustrative scene at ABC Manufacturing: manufacturing execution.*

## A device is not finished until it is finished

Work in Progress (WIP) is material or product that has entered manufacturing but has not yet reached the defined completion point. Depending on the process, WIP may be tracked by serial, batch, operation or quantity.

Imagine the order has 500 units. 300 have started; 220 have completed all required manufacturing operations and reached the defined WIP exit. Assuming no scrap or other exit transitions, 80 units remain in WIP and 200 have not started.

If 30 of the 80 are waiting for enclosure assembly and 50 are waiting for testing, the supervisor knows where the unfinished work is. That is more useful than a single number of items 'in production'.

![WO-101 quantity reconciliation](/blog/inside-the-smart-factory/day-14/03_WO_101_quantity_reconciliation.png)

*Under these assumptions, all 500 planned units reconcile across mutually exclusive states.*

## Track moves and exceptions

When a unit reaches the next workstation, the operator or approved equipment interface records its arrival and operation result. The record should connect the work order, unit or lot, station, previous step and timestamps.

If a serial fails inspection, it may be held until an authorized disposition determines whether it can be reworked, scrapped or otherwise handled. The original failed result stays in history even if the unit later passes. A product should not silently return to the normal route without the required checks.

Some factories track WIP at batch level rather than unit level. A batch may split or merge during the process. Model the actual physical behavior instead of assuming a one-to-one serial journey.

## Why too much WIP can be a problem

A certain amount of WIP is often necessary because operations have different processing times and small interruptions. But excessive WIP means material is tied up, products wait, space becomes crowded and defects may be discovered later.

If ABC's testing station is the constraint, producing upstream faster can increase the queue rather than the shipment rate. Measuring the quantity and age of WIP helps identify where work is waiting and prompts a review of scheduling and process reliability.

WIP quantity alone is insufficient. A queue of 20 units waiting five minutes has a different operational meaning from 20 waiting two days.

## A developer's perspective

Represent the production route and execution state separately. Store a work order, serial, operation sequence, status transitions and event history. Use transactions and constraints so one unit cannot be counted in two mutually exclusive current states at once.

For a handheld workflow, scan the serial and show the allowed next operation. Validate on the server against authorization, order state, prerequisites and product revision. Preserve event ID and timestamps. When a request is repeated after a network failure, return the previously confirmed result rather than performing the operation twice.

A WIP dashboard can show counts by station, queue age, held units and order progress. Drill down to the individual records behind a count. Define whether the metric includes material awaiting inspection or rework; site-specific definitions matter.

## Reconciling counts after an exception

Imagine the factory initially starts another 100 devices against an authorized order. By the end of the shift, 70 exit WIP as completed, 20 are still on the normal route, eight are held for quality review and two are scrapped. Under this explicitly defined counting convention, both held and normal-route units remain in WIP until they reach an exit state. Current WIP is therefore 28.

The reconciliation is 100 started = 70 completed + 2 scrapped + 28 WIP. A supervisor can see that the eight held units are included in WIP but should not be dispatched as if they were simply waiting for the next normal operation.

If four held units later pass approved rework, the records move accordingly and preserve their previous failure history. If a unit is scrapped, it is removed from the WIP count by an actual recorded exit, not a manual overwrite.

This kind of reasoning is crucial for building accurate dashboards. Every status needs an agreed meaning, and every quantity should reconcile with the events behind it.

## Key takeaways

- Work orders link plans, execution and actual records.

- WIP is unfinished work at a defined point.

- Track states, quantities, exceptions and age consistently.

## Think about it

**300 units started and 220 exited WIP, with no other exits. How many are in WIP?**

Take a moment to work it out before checking the answer.

**Answer:** 80 units. WIP = starts minus defined exits in this simplified scenario.

## What’s next?

Day 15 explains where execution data comes from and how to keep it trustworthy.

If this article helped you, follow the series and share your thoughts in the comments. Let’s keep learning, one factory concept at a time.

*ABC Manufacturing, its products and all numerical scenarios are fictional teaching examples. Visuals are original illustrations and conceptual diagrams.*

## Further reading

- [IBM — Manufacturing execution systems](https://www.ibm.com/think/topics/mes-system)

- [ISA — Manufacturing operations models](https://www.isa.org/standard/isa-95-00-03)
