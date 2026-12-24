---
title: "Day 06 — Introduction to Production Planning"
slug: "introduction-to-production-planning"
description: "A thousand devices do not happen by accident. Discover how a factory prepares to produce them."
author: "Aneesh Kishor K"
category: "manufacturing-it"
tags: ["Production Planning","Manufacturing IT","Manufacturing","ERP","Engineering"]
series: "inside-the-smart-factory"
seriesOrder: 6
status: "published"
publishedAt: "2026-12-24"
updatedAt: null
coverImage: "/blog/inside-the-smart-factory/day-06/00_Cover.png"
coverImageAlt: "Day 06 — Introduction to Production Planning — article cover"
mediumUrl: null
canonicalSource: "portfolio"
featured: false
---

## The factory receives two demands

It is Monday morning at ABC Manufacturing. Sales expects demand for Device A and Device B. The manager wants 1,000 devices today, but the production supervisor asks a simple question: Which devices, on which lines, with which materials, and by when?

Production planning is the activity of determining what should be produced, when, in what quantities and with what resources. It is a balancing exercise. Demand may be greater than capacity, materials may be delayed, machines may need maintenance and customers may change orders.

A plan is not the same as what actually happens. The plan creates an agreed target against which the factory can measure execution and respond to exceptions.

## The inputs behind a plan

Start with customer orders and forecasts. Check finished goods and existing commitments before deciding how much new production is needed. Then consider product structures, routings, material availability, required people, work centers, lead times and shift calendars.

ABC has a confirmed order for 1,000 Device A units tomorrow. Two hundred released units are already allocated to it. Ignoring additional buffers, ABC needs 800 new units. It has two shifts, each with a realistic capacity of 500 units if the required resources are available. The planner might allocate 400 units per shift, leaving some capacity for other approved work or disruption.

This does not prove feasibility. The factory must also check test capacity, components and timing. A plan that looks reasonable in a spreadsheet is only as good as the constraints behind it.

![The inputs to planning](/blog/inside-the-smart-factory/day-06/02_The_inputs_to_planning.png)

*Planning brings demand and resources together.*

## Different time horizons

A weekly or monthly plan may organize anticipated demand across product families. A master production schedule can turn it into quantities of specific end products for particular periods. Detailed scheduling assigns operations to resources and time slots. Dispatch communicates released work priorities to actual workstations.

Think of a travel itinerary: deciding which cities you will visit is not the same as booking particular journeys or knowing when to leave the hotel. Manufacturing plans also become increasingly specific as execution approaches.

The exact split between planning and scheduling systems varies. Some factories use enterprise planning software with detailed scheduling functions; others use separate applications. What matters is a shared view of the current approved plan.

![Planners turn business needs into work that can be carried out on the floor.](/blog/inside-the-smart-factory/day-06/03_Production_Planning.jpg)

*Planners turn business needs into work that can be carried out on the floor.*

## A plan meets reality

At 11 a.m., the board supplier reports that a delivery will arrive tomorrow afternoon rather than in the morning. The plan now needs review. ABC may manufacture the amount supported by current stock, change the sequence to Device B if feasible, arrange a qualified alternate supply or agree on a revised delivery date. Changes should be authorized and communicated.

Do not measure the planner solely by the number of orders released. Releasing work with missing materials can fill the floor with unfinished units and obscure priorities. Quality, inventory and maintenance status must be incorporated into the decision.

## A developer's perspective

Build a plan-versus-actual view with separate planned, completed and accepted quantities. Include product, line, shift, date, plan version and update time. Show an exception reason rather than only coloring a missed goal red.

Imagine planned output is 400, completed assembly is 370, but only 350 are accepted at the measurement point. Assembly achievement is 370/400 = 92.5%; accepted-output achievement is 350/400 = 87.5%. Both are valid metrics with distinct definitions.

The plan should be auditable when revisions occur. Store previous versions or change events and define which version reports use. In a simple learning project, create a plan entry, simulate an order completion and calculate attainment. Test a partial completion, a duplicate record and a revised plan.

## A realistic planning conversation

Imagine the planner brings the daily target to a meeting. The warehouse reports that all required boards for 800 units are usable. Quality reports that a second component lot is on hold. Maintenance reports a planned service during part of Shift B. The supervisor confirms which technicians are qualified for the relevant test.

The planner cannot treat those four updates as unrelated. The material hold changes available supply; the service changes resource time; the staffing information affects eligible operations. The plan might require a different sequence, smaller quantity or a revised completion date.

A good schedule review records the reasons behind changes. Otherwise, someone seeing a reduced target later may assume that the team lowered its expectations for no reason. Distinguish the original target, the revised authorized target and actual completion.

If you are writing planning software, give each constraint a source, update time and owner. Do not silently turn an unresolved quality hold into available stock. A plan-versus-actual report should allow readers to understand the applicable plan revision and physical outcome without changing historical records.

## Key takeaways

- Planning balances demand and constraints.

- Plan and actual are different data points.

- A realistic plan includes material, capacity and timing checks.

## Think about it

**A plan says 400, assembly completes 370, and 350 pass. Are the assembly and accepted-output attainment rates equal?**

Take a moment to work it out before checking the answer.

**Answer:** No. They are 92.5% and 87.5% respectively. Define what output is being counted before comparing performance.

## What’s next?

Day 07 focuses on the Master Production Schedule, which turns demand into dated finished-product targets.

If this article helped you, follow the series and share your thoughts in the comments. Let’s keep learning, one factory concept at a time.

*ABC Manufacturing, its products and all numerical scenarios are fictional teaching examples. Visuals are original illustrations and conceptual diagrams.*

## Further reading

- [SAP — Master production schedule and MRP](https://www.sap.com/india/resources/what-is-material-resource-planning-mrp)

- [ISA — Business-to-manufacturing transactions](https://www.isa.org/standard/isa-95-00-05)
