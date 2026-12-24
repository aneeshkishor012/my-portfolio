---
title: "Day 01 — What Actually Happens Inside a Factory?"
slug: "what-actually-happens-inside-a-factory"
description: "From raw materials to finished products: discovering the world behind the products we use every day."
author: "Aneesh Kishor K"
category: "manufacturing-it"
tags: ["Manufacturing IT","Manufacturing","Engineering","Technology","Industry 4.0"]
series: "inside-the-smart-factory"
seriesOrder: 1
status: "published"
publishedAt: "2026-12-24"
updatedAt: null
coverImage: "/blog/inside-the-smart-factory/day-01/00_Cover.png"
coverImageAlt: "Day 01 — What Actually Happens Inside a Factory? — article cover"
mediumUrl: null
canonicalSource: "portfolio"
featured: false
---

## Welcome to ABC Manufacturing

Have you ever looked at your smartphone and wondered how it was made? We purchase products, unbox them and start using them. But before they reach us, people have already coordinated materials, machines, schedules, assembly and quality.

Today, instead of learning complicated software terms, let's take a virtual tour of ABC Manufacturing. Imagine a fictional electronics company with multiple production lines, a raw material warehouse, a finished goods warehouse and testing stations. Its daily target is 1,000 devices, produced across two shifts. All numbers in our example are illustrative.

![An electronics assembly line brings people, machines and materials together.](/blog/inside-the-smart-factory/day-01/02_Factory_Overview.jpg)

*An electronics assembly line brings people, machines and materials together.*

## 1. Receiving and storing raw materials

Suppliers deliver circuit boards, electronic components, plastic enclosures, screws, connectors and cables. The receiving team checks the delivery against its purchase order and records the quantity. Inspection procedures may require certain incoming components to be tested before acceptance.

Accepted materials enter storage. Materials that do not meet the requirements may be placed on hold or returned using the factory's procedures. The warehouse tracks item identifiers, batches, locations and available quantities. Inventory management helps teams know whether the components required by a production order can actually be issued.

A thousand units might be on the inventory report, but if two hundred are under quality hold, only eight hundred may be usable. Quantity alone does not tell the whole story.

![Warehouse records distinguish what is physically present from what is available for use.](/blog/inside-the-smart-factory/day-01/03_Warehouse.jpg)

*Warehouse records distinguish what is physically present from what is available for use.*

## 2. Planning the work

The planning team decides what should be made, when and in what quantity. It checks materials, equipment, available people and customer requirements before communicating a feasible plan.

For example, Shift A is planned to produce 300 Device A units and 200 Device B units. Shift B is planned to produce 250 of each model. Both shifts have a total target of 500 devices; the daily target is 1,000. These are planned quantities, not guaranteed output.

A production plan is not permission to ignore a shortage or skip quality checks. When conditions change, the team reviews the plan. We will explore how planning systems help with this in Days 6–10.

![Production planning coordinates product mix, materials, people and machine availability.](/blog/inside-the-smart-factory/day-01/04_Production_Planning.jpg)

*Production planning coordinates product mix, materials, people and machine availability.*

## 3. Entering the shop floor

The shop floor is where the physical work takes place. A device progresses through workstations for material preparation, board assembly, component installation, enclosure assembly, software configuration and functional testing.

The precise operations depend on product design. Some work is manual, some automated. Operators follow approved instructions, use tools and record results. Supervisors coordinate the flow between stations. If one station produces faster than the next, unfinished products accumulate in front of the slower station.

A device that has entered production but is not yet finished is known as Work in Progress (WIP). Think of a device without its enclosure. It is neither untouched raw material nor a completed product.

![A device moves through stations](/blog/inside-the-smart-factory/day-01/05_A_device_moves_through_stations.png)

*A simplified route; real factories may use parallel activities and rework loops.*

## 4. Quality is built into production

Making 1,000 devices does not mean 1,000 devices are immediately ready to sell. Inspectors and automated testers check relevant requirements at appropriate stages.

Imagine 970 pass on their first inspection, 20 need rework and 10 are rejected. The first-pass acceptance rate is 970 divided by 1,000, or 97%. The 20 rework units can become good products only after the required rework and verification. The rejected units must be handled under approved procedures.

Testing and recording quality during production helps identify a problem earlier. Inspecting only at the end risks repeating the same defect across many units.

![Testing checks whether the assembled devices meet required specifications.](/blog/inside-the-smart-factory/day-01/06_Quality_Inspection.jpg)

*Testing checks whether the assembled devices meet required specifications.*

## 5. Packing, storage and dispatch

Accepted devices are packed, labelled and recorded as finished goods. A serial number or batch identifier helps connect each unit to its history. The warehouse holds released goods until a shipment is prepared, while logistics checks quantities, addresses and delivery documentation.

![Packed and released products are prepared for customer delivery.](/blog/inside-the-smart-factory/day-01/07_Dispatch.jpg)

*Packed and released products are prepared for customer delivery.*

## 6. Where does Manufacturing IT fit?

Think of every barcode scan, inventory change or completed operation as a digital event. Enterprise Resource Planning (ERP) supports business transactions and planning. Manufacturing Execution System (MES) software supports shop-floor execution and tracking. A Warehouse Management System (WMS) supports storage and movements. A Quality Management System (QMS) supports quality processes. Supervisory Control and Data Acquisition (SCADA) supports process monitoring and supervision.

These capabilities can be provided by separate applications or combined platforms. You do not need to memorize the names today. The important thing is to see how the physical workflow and its information flow are connected.

For a developer, recording a completed operation might involve validating the work order, recording the station and timestamp, updating WIP and refreshing a dashboard. A duplicate message must not count a device twice. That is why real manufacturing applications need both software skills and knowledge of the process.

![Physical flow and information](/blog/inside-the-smart-factory/day-01/08_Physical_flow_and_information.png)

*Each stage creates records that help the next team work with accurate information.*

## Pause at the handovers

Imagine standing between the warehouse and the assembly line. A container has been brought to the station, but it has not yet been issued to the order in the inventory system. Is the material available for the next team? Physically, yes; administratively, the record is incomplete. Now imagine the opposite: the system says the material has been issued, but the actual container is missing. The workstation may still be unable to start.

These are examples of why records and physical activities must stay aligned. The warehouse team should confirm the movement, the production team should verify that the correct component arrived, and both teams should follow the agreed procedure if the records disagree.

As you explore the factory today, notice three distinct things: the thing moving through the process, the person responsible for the next step, and the information that proves the previous step is complete. We will use this way of thinking throughout the series.

## Key takeaways

- Manufacturing is a coordinated process, not one activity.

- WIP means product started but not yet completed.

- Digital systems record events and coordinate departments.

## Think about it

**If production requires 1,000 boards but only 800 usable boards are available, what should planning do?**

Take a moment to work it out before checking the answer.

**Answer:** Review the shortage, coordinate replenishment and adjust or split the plan if necessary. A target must be supported by actual usable resources.

## What’s next?

Day 02 follows one order from sales all the way to the customer, revealing the handovers that make the factory work.

If this article helped you, follow the series and share your thoughts in the comments. Let’s keep learning, one factory concept at a time.

*ABC Manufacturing, its products and all numerical scenarios are fictional teaching examples. Visuals are original illustrations and conceptual diagrams.*

## Further reading

- [IBM — Manufacturing execution systems](https://www.ibm.com/think/topics/mes-system)

- [ASQ — Quality glossary](https://asq.org/quality-resources/quality-glossary)
