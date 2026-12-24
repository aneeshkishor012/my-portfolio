---
title: "Day 05 — Understanding Manufacturing IT and the ISA-95 Hierarchy"
slug: "understanding-manufacturing-it-and-the-isa-95-hierarchy"
description: "Discover a map that connects physical machines, factory operations and enterprise systems."
author: "Aneesh Kishor K"
category: "manufacturing-it"
tags: ["ISA-95","Manufacturing IT","MES","ERP","Industrial Automation"]
series: "inside-the-smart-factory"
seriesOrder: 5
status: "published"
publishedAt: "2026-12-24"
updatedAt: null
coverImage: "/blog/inside-the-smart-factory/day-05/00_Cover.png"
coverImageAlt: "Day 05 — Understanding Manufacturing IT and the ISA-95 Hierarchy — article cover"
mediumUrl: null
canonicalSource: "portfolio"
featured: false
---

## Why we need a map

ABC's planner wants to know whether a customer order can be delivered. The operator wants today's work instructions. A control engineer wants to monitor equipment signals. The finance team wants accurate inventory and cost information.

All four want information, but they need different kinds of information at different speeds. A machine controller must respond according to its engineered timing requirements. A production application may update after each operation. Business planning may review the next week or month. Treating these as one giant software system can make responsibilities difficult to understand.

The ISA-95 family of standards (also related to IEC 62264) provides models and terminology for integrating enterprise and manufacturing functions. A useful educational representation is five conceptual levels, numbered 0 through 4. The important distinction is the function performed, because a PLC or SCADA platform may span functions that are illustrated at different levels.

![The ISA-95-oriented view](/blog/inside-the-smart-factory/day-05/02_The_ISA_95_oriented_view.png)

*Conceptual functions, not a mandatory physical network topology.*

![Understanding Manufacturing in an electronics factory](/blog/inside-the-smart-factory/day-05/01_Illustration.jpg)

*Illustrative scene at ABC Manufacturing: understanding manufacturing.*

## Start at the physical process

Level 0 is the actual transformation: components joined, materials heated, motors moving, products being tested. It is the world of real materials and physical equipment.

Level 1 covers sensing and manipulating the physical process. A sensor detects a condition, and an actuator affects a physical process. A Programmable Logic Controller (PLC) or another controller handles engineered control logic, commonly associated with Level 2 or basic control across Levels 1 and 2 in educational diagrams.  Some representations assign sensing devices at the boundary of Levels 0 and 1. What matters is the role, not the label printed on a cabinet.

Level 2 supports supervisory monitoring and control. Supervisory Control and Data Acquisition (SCADA) and Human–Machine Interfaces (HMIs) can give operators visibility into the process and approved supervisory controls. Safety functions remain governed by dedicated approved systems and procedures.

## Move up to manufacturing operations

Level 3 covers manufacturing operations management. A Manufacturing Execution System (MES) often supports work order dispatch, tracking, data collection, traceability and reporting. Manufacturing Operations Management (MOM) describes the broader operational domain, including production, quality, inventory and maintenance operations.

A device test may be reported to MES with order, serial, result and timestamp. The application can then determine manufacturing progress and route work according to approved rules. These are business and operational decisions, not replacements for machine-level controls.

Level 4 concerns business planning and logistics. Enterprise Resource Planning (ERP) and related applications coordinate demand, purchasing, inventory, finance and business planning. A production plan may be sent to manufacturing operations; actual quantities and consumption may flow back.

![Information across functions](/blog/inside-the-smart-factory/day-05/03_Information_across_functions.png)

*Information flows in both directions across business and manufacturing functions.*

## Follow one test result

Suppose ABC's test station checks Device A serial A-0001.

The equipment measures the relevant values. Its approved control logic runs the test. A supervisory interface may display test state. A manufacturing application associates the result with A-0001 and the current operation. A business system receives completion and relevant inventory information.

Each level adds context. Without the serial identifier, the test value may be useful for machine diagnostics but cannot establish that a particular device passed. Without the planned order, the factory cannot compare actual output against its commitment.

Real implementations may combine levels or deploy services at the edge or cloud. ISA-95 is not a requirement that every message must pass through every level or that every factory must buy five separate products.

## A developer's perspective

Before creating a Manufacturing IT feature, ask what business function owns the information. A production order may be mastered in ERP or another planning service; operation results may be mastered in MES; raw time-series values may be stored in an industrial historian. An agreed system of record avoids multiple applications independently modifying the same field.

For ABC, diagram the data flow from a simulated station event to the operations service and enterprise reporting. Add a boundary for operational technology (OT), which interacts with physical processes, and information technology (IT), which manages data and business applications. Use read-only integrations for a learning prototype. Real OT connections require security, reliability and safety review.

## A message is not the same at every level

Imagine a signal indicating that a fixture is occupied. At the basic control layer, that signal is relevant to the engineered equipment logic. At the supervisory level, it could be displayed with its state and quality. At manufacturing operations level, the same observation may be combined with a scanned serial and an authorized work order before it contributes to an operation record. At the business level, the accumulated confirmed completions may update inventory.

The important words are "may be combined." The presence of an item does not prove successful manufacture, and a test value does not define business inventory. Each function must validate the data it owns and provide appropriate information to the others.

Draw the five levels on paper, choose one physical action and identify the information that each level would need. Ask who owns the record, how fast the information is required, and what happens when data is unavailable. This simple exercise will be useful when we later design industrial integrations.

## Key takeaways

- ISA-95 helps explain enterprise and manufacturing responsibilities.

- Levels describe functions, not fixed software or network placement.

- Data needs context as it moves between systems.

## Think about it

**Does the ISA-95 hierarchy mean every factory needs five separate applications?**

Take a moment to work it out before checking the answer.

**Answer:** No. It is a conceptual integration model; actual system boundaries vary.

## What’s next?

With a factory map in mind, Day 06 begins planning: how do we decide what to manufacture?

If this article helped you, follow the series and share your thoughts in the comments. Let’s keep learning, one factory concept at a time.

*ABC Manufacturing, its products and all numerical scenarios are fictional teaching examples. Visuals are original illustrations and conceptual diagrams.*

## Further reading

- [ISA — ISA-95 model and level definitions](https://www.isa.org/standards/isa-95-series-of-standards)

- [ISA — Enterprise-Control System Integration Part 1](https://www.isa.org/standard/isa-95-00-01)

- [ISA — Manufacturing operations activity models](https://www.isa.org/standard/isa-95-00-03)

- [NIST — Operational Technology Security](https://csrc.nist.gov/pubs/sp/800/82/r3/final)
