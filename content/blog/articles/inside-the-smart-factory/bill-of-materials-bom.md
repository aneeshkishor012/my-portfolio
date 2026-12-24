---
title: "Day 08 — Bill of Materials (BOM)"
slug: "bill-of-materials-bom"
description: "Open up a finished product and discover the information that tells the factory what goes into it."
author: "Aneesh Kishor K"
category: "manufacturing-it"
tags: ["BOM","Manufacturing IT","Product Engineering","ERP","Production Planning"]
series: "inside-the-smart-factory"
seriesOrder: 8
status: "published"
publishedAt: "2026-12-24"
updatedAt: null
coverImage: "/blog/inside-the-smart-factory/day-08/00_Cover.png"
coverImageAlt: "Day 08 — Bill of Materials (BOM) — article cover"
mediumUrl: null
canonicalSource: "portfolio"
featured: false
---

## A device is made of other things

Imagine a Device A sitting on a desk at ABC Manufacturing. It looks like one product, but inside are different components: an assembled circuit board, enclosure, battery, display, connectors and fasteners. To build it consistently, ABC needs more than a product photograph or verbal instruction.

A Bill of Materials (BOM) is a structured list of the components, subassemblies and quantities associated with a product. It answers the question: What goes into making this item? The product at the top is often called the parent; its required items are children.

The BOM matters for engineering, purchasing, planning, manufacturing and cost calculations. If the wrong part number or quantity is entered, the mistake may propagate through many operations.

![Production Planning in an electronics factory](/blog/inside-the-smart-factory/day-08/01_Illustration.jpg)

*Illustrative scene at ABC Manufacturing: production planning.*

## A simple Device A BOM

For our illustrative Device A, assume one board assembly, one enclosure set, one battery, one display module and four screws are required per finished unit. For a 500-unit batch, that means 500 of each one-per-device item and 2,000 screws, before allowances for scrap, yield, existing stock or other rules.

The board assembly itself might have a BOM: a bare printed circuit board, chips, resistors and other components. This is a multi-level product structure. If the factory manufactures boards internally, planning may explode requirements into the board's lower-level components. If boards are purchased as finished assemblies, it may plan the purchased board instead.

![Device A component requirements, per unit](/blog/inside-the-smart-factory/day-08/02_Device_A_component_requirements_per_unit.png)

*Illustrative single-level BOM; each component may itself contain lower-level items.*

## BOM versus routing

A BOM says what items are required. A routing says in what sequence manufacturing operations are carried out, including associated resources where specified. A work instruction describes how to perform a task. Do not confuse these three concepts.

The BOM may contain four screws. The routing may call for enclosure assembly at station 03. The work instruction specifies approved screw placement, tools and checks. A process manufacturing recipe may combine ingredient quantities with processing parameters; product and process definitions vary by industry.

Product lifecycle management (PLM) or engineering systems can manage design structures. Manufacturing systems may use a manufacturing BOM that reflects how the product is actually built. The two structures must be aligned through controlled engineering changes.

![Three related definitions](/blog/inside-the-smart-factory/day-08/03_Three_related_definitions.png)

*A complete production definition requires more than a component list.*

## A change is not just an edit

Suppose Device A revision 2 introduces a different enclosure. Existing orders for revision 1 may still be in process. If someone changes the BOM without revision control, the warehouse may issue the new enclosure to a device designed for the old one.

A controlled revision includes effective dates and approval rules. It determines which product orders use which component list. Approved substitute components may be allowed under defined engineering and quality rules; substitution should not be an arbitrary operator choice.

Quantities also require units. Four screws are four pieces. Solder might be measured in grams. A component that comes in a pack of 100 pieces is not automatically one unit of material. Conversion rules must be accurate.

## A developer's perspective

Useful entities include Item, BOMHeader, BOMLine, Revision and UnitOfMeasure. Each BOM line references a child item, quantity per parent and relevant effectivity. Validate that a parent does not indirectly include itself, because a cycle would make requirement explosion impossible.

For a learning project, create a tree view that expands Device A into its components. Multiply quantities by planned production, preserving units. Add a revision selector and a read-only comparison between versions. A user should see exactly which components changed and which work order uses the selected revision.

If historical orders originally used revision 1, preserve that history. Do not recompute old material consumption records using today's revision. Historical traceability depends on knowing what was expected and what was actually used.

## Follow the BOM one level deeper

Suppose the board assembly itself requires one bare board and two identical connectors. ABC plans 500 Device A units. With one board assembly per device, it requires 500 assemblies. If the boards are made internally specifically for this plan and no board assemblies are already available, their gross lower-level requirement is 500 bare boards and 1,000 connectors.

If the warehouse already has 100 usable completed board assemblies, the internal board build may instead be 400 under our simplified assumptions. Its lower-level gross requirement would then be 400 bare boards and 800 connectors. This is why lower-level requirements depend on planning and inventory at intermediate levels rather than merely multiplying every component by the finished-product target.

A BOM tree is also a communication tool. Engineering, procurement and manufacturing can see the same product structure, with appropriate revisions and item definitions. If a connector changes, the team can identify which parent products use it and review affected plans.

Try drawing the tree and calculating the quantities manually before automating it. This is an ideal first exercise in understanding hierarchical data.

## Key takeaways

- A BOM defines components and quantities.

- Routing and work instructions define different aspects of manufacture.

- Version and unit accuracy matter to planning and traceability.

## Think about it

**If 500 Device A units require four screws each, what is the gross screw requirement?**

Take a moment to work it out before checking the answer.

**Answer:** 2,000 pieces. Multiply quantity per device by the planned unit quantity, before inventory and allowances.

## What’s next?

Day 09 uses the BOM, stock and lead times to calculate Material Requirements Planning.

If this article helped you, follow the series and share your thoughts in the comments. Let’s keep learning, one factory concept at a time.

*ABC Manufacturing, its products and all numerical scenarios are fictional teaching examples. Visuals are original illustrations and conceptual diagrams.*

## Further reading

- [Oracle — MRP overview including bills of material](https://docs.oracle.com/cd/E18727_01/doc.121/e15188/T478564T478850.htm)

- [SAP — Material requirements planning](https://www.sap.com/india/resources/what-is-material-resource-planning-mrp)
