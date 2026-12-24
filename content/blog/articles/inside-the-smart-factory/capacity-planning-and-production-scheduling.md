---
title: "Day 10 — Capacity Planning and Production Scheduling"
slug: "capacity-planning-and-production-scheduling"
description: "Materials are ready, but do the machines and people have enough time?"
author: "Aneesh Kishor K"
category: "manufacturing-it"
tags: ["Production Scheduling","Capacity Planning","Manufacturing IT","Manufacturing","MES"]
series: "inside-the-smart-factory"
seriesOrder: 10
status: "published"
publishedAt: "2026-12-24"
updatedAt: null
coverImage: "/blog/inside-the-smart-factory/day-10/00_Cover.png"
coverImageAlt: "Day 10 — Capacity Planning and Production Scheduling — article cover"
mediumUrl: null
canonicalSource: "portfolio"
featured: false
---

## A surprising bottleneck

ABC has secured the materials for 1,000 Device A units. The assembly line looks ready, but testing requires a dedicated station. Each unit takes one minute of test-station time. Across two shifts, the station has only 840 planned productive minutes after scheduled nonproduction time.

Even if everything operates perfectly, one station can test at most 840 units in this simplified example. It needs 1,000 minutes to meet the 1,000-unit target — a shortfall of 160 minutes.

Capacity planning evaluates whether available resources can support expected workload. Detailed scheduling decides when work should be performed and which qualified resource should handle it. A plan tells us what we want; capacity and scheduling help establish what is feasible.

![Production Planning in an electronics factory](/blog/inside-the-smart-factory/day-10/01_Illustration.jpg)

*Illustrative scene at ABC Manufacturing: production planning.*

## Calculate workload and available time

Suppose Device A needs 600 units at a particular work center and Device B needs 400. Each A requires 0.5 machine-minutes, each B 1 minute, and the planned setup between them takes 30 minutes.

Workload = (600 × 0.5) + (400 × 1) + 30 = 730 machine-minutes. If scheduled available time is 840 machine-minutes, the simplified load is 730 ÷ 840 = 86.9%. The remaining 110 minutes are not guaranteed free capacity; interruptions, maintenance and resource constraints may reduce the usable time.

Always clarify the time basis, machine count, parallelism and assumed efficiency. A machine-hour and a person-hour are not interchangeable. Two machines double available machine time only if both are independently available and sufficiently staffed.

![Simplified work-center load](/blog/inside-the-smart-factory/day-10/02_Simplified_work_center_load.png)

*The load is about 86.9% under the stated assumptions.*

## Create a feasible schedule

Scheduling considers operation precedence, work-center capacity, shifts, changeover times, tooling, material availability and due dates. Device A cannot be tested before its required assembly operations finish. A tool reserved for another line may constrain an otherwise available station.

Finite scheduling considers resource limits rather than placing unlimited work at the same time. Priority rules may consider due date, product sequence, setup reduction or other objectives. Different organizations choose different approaches.

For example, ABC could schedule Device A in the morning, reserve the required setup time, then schedule Device B. A schedule that overlaps both jobs on the same machine is impossible unless another eligible machine is available.

![A schedule needs constraints](/blog/inside-the-smart-factory/day-10/03_A_schedule_needs_constraints.png)

*A feasible sequence respects resource and operation constraints.*

## Respond to change

A machine breakdown removes two hours from the schedule. Instead of continuing to display a target that cannot be achieved, the planner reviews open orders, remaining work, possible alternatives and delivery impact. The maintenance team assesses restoration and quality ensures alternate resources are approved.

Extra shifts, alternative equipment or revised priorities are possible options, not automatic decisions. The plan must account for trained people, safe operation and quality requirements. A scheduler must not choose unauthorized shortcuts to produce more units.

## A developer's perspective

Start with resource calendars, work order operations, standard durations and required capabilities. A simple Gantt view can show planned start and finish per resource. Validate overlaps and operation precedence. Display unavailable periods, planned setup and exceptions separately.

In a simulator, assign two operations to the same station and calculate the overlap. Move one to the next available time and recalculate the projected completion. Then introduce a maintenance window and compare schedules.

Do not confuse a pretty schedule chart with an optimization engine. If software calculates only a simple heuristic, explain its assumptions and let planners review the result. Record plan version and actual start and finish so future estimates can be compared against evidence.

## Scheduling with a constraint

Imagine that Device A and B both need the same test station, which has 420 planned available minutes in the morning shift. A requires 200 minutes, B requires 180 and a product change requires 30 minutes. The total load is 410 minutes. On paper, the plan fits with ten minutes remaining.

But Device B's required materials will not be released until the last hour of the shift. If its test operations cannot start until materials and prior assembly are ready, there are only 60 minutes available before the shift ends. The total load alone does not prove a feasible schedule.

The scheduler must evaluate timing and precedence, then discuss revised allocation, another eligible station or a different finish time. This example explains why aggregate capacity planning and detailed scheduling serve related but distinct needs.

For a small prototype, represent the station as a timeline. Block the setup interval and set each job's earliest eligible start. Make the constraint visible when a job cannot be placed. A schedule that reports infeasibility is more useful than one that hides an impossible overlap.

## Key takeaways

- Capacity compares resource workload to available time.

- Scheduling assigns work to resources and periods.

- Material readiness still requires a feasible production schedule.

## Think about it

**A center needs 730 machine-minutes and has 840 available. What is the simplified capacity load?**

Take a moment to work it out before checking the answer.

**Answer:** Approximately 86.9%. Divide workload by available time; other constraints may still make the plan infeasible.

## What’s next?

Day 11 begins execution: the Manufacturing Execution System and its role on the shop floor.

If this article helped you, follow the series and share your thoughts in the comments. Let’s keep learning, one factory concept at a time.

*ABC Manufacturing, its products and all numerical scenarios are fictional teaching examples. Visuals are original illustrations and conceptual diagrams.*

## Further reading

- [Oracle — MRP and capacity planning context](https://docs.oracle.com/cd/E18727_01/doc.121/e15188/T478564T478850.htm)

- [ISA — Business-to-manufacturing transactions](https://www.isa.org/standard/isa-95-00-05)
