---
title: "Day 25 — Product Traceability and Genealogy"
slug: "product-traceability-and-genealogy"
description: "Can a factory reconstruct what went into a product, where it was made and where it went?"
author: "Aneesh Kishor K"
category: "manufacturing-it"
tags: ["Traceability","Genealogy","MES","Manufacturing IT","Quality Management"]
series: "inside-the-smart-factory"
seriesOrder: 25
status: "published"
publishedAt: "2026-12-24"
updatedAt: null
coverImage: "/blog/inside-the-smart-factory/day-25/00_Cover.png"
coverImageAlt: "Day 25 — Product Traceability and Genealogy — article cover"
mediumUrl: null
canonicalSource: "portfolio"
featured: false
---

## A customer reports a problem

ABC receives a complaint about Device A serial A-0542. The quality team wants to know which board and battery lot went into it, which operations were performed, which test results were recorded and whether other devices may be affected.

Traceability is the ability to follow the history, application or location of a traceable item through relevant records. Product genealogy describes relationships between materials, components, lots, intermediate products and finished units.

Together they help investigation, containment, product history and supply-chain coordination. A barcode by itself is only an identifier; the relevant events and relationships make it useful.

![Systems Integration in an electronics factory](/blog/inside-the-smart-factory/day-25/01_Illustration.jpg)

*Illustrative scene at ABC Manufacturing: systems integration.*

## Backward traceability

Starting with finished serial A-0542, ABC retrieves its work order, assembly records, material consumption and test results. A record connects the unit to board lot PCB-17, battery lot BAT-09 and component information as required.

If an investigation finds a possible issue with PCB-17, knowing the actual consumed lot is more useful than knowing only what the BOM expected. Actual consumption and planned material requirements are different records.

Some facilities record traceability at batch level rather than every individual component. The needed granularity depends on product, process, requirements and risk.

![Backward trace: device to components](/blog/inside-the-smart-factory/day-25/02_Backward_trace_device_to_components.png)

*The example links a device to actual material and operation records.*

## Forward traceability

Starting with PCB-17, ABC searches for all relevant devices that consumed that lot. It may identify units still in WIP, released inventory and already shipped units. The actual investigation determines which items require containment or other action.

Forward traceability is valuable because a concern about one material lot may affect multiple orders or customers. Accurate records narrow the search and help avoid unnecessary assumptions about unaffected products.

For process manufacturing, lots may be split into smaller lots or combined into a new batch. Genealogy needs to represent those relationships and quantities. A simple parent-to-one-child structure may be insufficient.

![Forward trace: lot to products](/blog/inside-the-smart-factory/day-25/03_Forward_trace_lot_to_products.png)

*Illustrative relationships; the actual affected population requires data and quality review.*

## What makes traceability dependable?

Identifiers must be unique within their agreed scope. Scan verification must associate the correct physical item. Maintain material movement, operation, test and shipping events with time, location and source. Preserve revision and approved correction history.

Consider a rework case where a board is replaced. The old board relationship should remain part of the history, with an event indicating removal and the new board installation. Otherwise, backward traceability could be misleading.

A missing scan or incomplete relationship needs an exception process. Do not invent genealogy based on expected consumption when actual consumption was not captured. Mark uncertainties and investigate them.

## A developer's perspective

A relational data model can include Item, Lot, Serial, WorkOrder, OperationEvent, MaterialConsumption and ShipmentLine. Relationships between lots or units may require a genealogy edge table with quantity, unit, event time and event type.

Create a forward search from a component lot and a backward search from a serial. Show relevant status, product, revision and event history. Allow users to identify incomplete links. Test a lot used across two orders, replacement during rework and a batch split.

Keep audit information and limit access to sensitive operational records. Traceability requirements depend on the industry and customer, so a learning prototype is not automatically compliant with a particular regulation or standard.

## Reconstruct a replacement during rework

Imagine A-0542 originally used board B-017 from lot PCB-17. After an approved rework decision, the board is removed, and a replacement B-028 from lot PCB-18 is installed. The unit then passes its required verification.

A forward trace for PCB-17 must distinguish the historical association from the currently installed material. The original relationship should not disappear merely because a replacement occurred. A backward trace from A-0542 should show both actual events and the final configuration.

A useful genealogy view presents event type, time, component identifier, lot, quantity and current association where applicable. It also shows the rework and test records that establish the history. In batch manufacturing, splits and merges require equivalent relationship tracking at the appropriate granularity.

For a learning project, create a small graph with two component lots, three devices and a replacement event. Search in both directions and verify that all linked records are returned with the correct meaning. Do not equate every historical link with a current physical association; the investigation determines what matters.

## Key takeaways

- Backward trace follows products to inputs and history.

- Forward trace follows inputs to affected outputs.

- Actual material relationships and audit history matter.

## Think about it

**A BOM specifies board type X. Can that alone prove the specific lot installed in serial A-0542?**

Take a moment to work it out before checking the answer.

**Answer:** No. The actual consumption or genealogy record is needed.

## What’s next?

Day 26 shifts from individual systems to Industry 4.0 and the digitally connected smart factory.

If this article helped you, follow the series and share your thoughts in the comments. Let’s keep learning, one factory concept at a time.

*ABC Manufacturing, its products and all numerical scenarios are fictional teaching examples. Visuals are original illustrations and conceptual diagrams.*

## Further reading

- [GS1 — Scope of the global traceability standard](https://support.gs1.org/support/solutions/articles/43000734523-what-is-the-scope-of-the-gs1-global-traceability-standard-)

- [GS1 — How traceability works](https://support.gs1.org/support/solutions/articles/43000734475/)
