---
title: "Day 03 — Understanding the Different Types of Manufacturing"
slug: "understanding-the-different-types-of-manufacturing"
description: "Not every factory works like an assembly line. Learn how products shape the process."
author: "Aneesh Kishor K"
category: "manufacturing-it"
tags: ["Manufacturing","Manufacturing IT","Industrial Engineering","Production","Engineering"]
series: "inside-the-smart-factory"
seriesOrder: 3
status: "published"
publishedAt: "2026-12-24"
updatedAt: null
coverImage: "/blog/inside-the-smart-factory/day-03/00_Cover.png"
coverImageAlt: "Day 03 — Understanding the Different Types of Manufacturing — article cover"
mediumUrl: null
canonicalSource: "portfolio"
featured: false
---

## One factory is not every factory

ABC Manufacturing builds electronic devices by assembling components. You can point to each completed device and count it. Now imagine a bakery mixing dough, a paint plant blending liquids and a workshop making one customized machine. All manufacture something, but they do not follow exactly the same workflow.

Manufacturing can be classified in several ways. Two useful distinctions are the nature of the output and the way production is organized. These categories can overlap; a company can use more than one approach in the same plant.

![Understanding Manufacturing in an electronics factory](/blog/inside-the-smart-factory/day-03/01_Illustration.jpg)

*Illustrative scene at ABC Manufacturing: understanding manufacturing.*

## Discrete and process manufacturing

Discrete manufacturing produces identifiable units such as phones, vehicles, appliances or machinery. A unit usually progresses through operations and may have a serial number. ABC is a discrete example: a board, enclosure and other components become one device.

Process manufacturing transforms ingredients through physical, chemical or biological processes, often measured by weight, volume or another continuous measure. A paint factory might blend pigments and liquid ingredients to make a 500-litre batch. The finished paint may later be packed into discrete cans. A bakery similarly combines process steps with individual packages.

A recipe or formula describes quantities of ingredients and process requirements. A Bill of Materials (BOM) is a structured list of components and quantities, common in discrete manufacturing. Both may be used in hybrid industries.

![Two ways to describe output](/blog/inside-the-smart-factory/day-03/02_Two_ways_to_describe_output.png)

*The appropriate unit of measure and traceability model depend on the physical product.*

## Job, batch, repetitive and continuous production

A job shop makes individual or customized items, often with routes that vary. A workshop manufacturing a special inspection fixture might spend several hours on one order and use different machines for the next.

Batch production makes a defined quantity together, then may change product, clean equipment or set up the next lot. ABC might build 500 Device A units before changing the line to Device B.

Repetitive or mass production repeats a relatively stable sequence at high volume. A dedicated line can produce similar devices using standardized stations and instructions. Continuous processes operate over extended periods with material flowing through equipment, such as some chemical or refining processes. They require monitoring quantities, time intervals and operating conditions rather than one individual operation per item.

A factory may combine these patterns. A process plant can operate continuously upstream and pack a batch into individual containers downstream.

![Production organization patterns](/blog/inside-the-smart-factory/day-03/03_Production_organization_patterns.png)

*Production organization changes how orders, resources and measurements are managed.*

## Make to stock or make to order?

ABC may produce popular Device A in advance, holding finished inventory in anticipation of demand. This is make-to-stock. For a custom-configured device, it may only start production after a confirmed order; this is make-to-order. Assemble-to-order combines standard stocked components when a customer chooses a configuration. Engineer-to-order may require new engineering work.

There is no single best strategy. Producing to stock may improve response time but creates inventory risk. Producing after an order may reduce finished stock but increases delivery lead time. Planning balances customer expectations, product variety, resource availability and business objectives.

Imagine a customer asks for an uncommon enclosure color. If ABC makes standard devices for stock, the warehouse might have every component except that enclosure. A new configuration could require material procurement and different work instructions. Simply changing a color field in the sales order is not enough.

## Why this matters to software developers

A discrete MES might track serial S0001 through station completion events. A batch system might track ingredient lots, batch B001, quantity, equipment, recipe version and processing parameters. A continuous system may need time-series measurements and production quantities associated with defined intervals.

Ask three questions before designing a screen: What are we producing? In what unit do we count or measure it? What is the traceable object — a serial, a batch, a container or a time window?

For ABC, a scan-based operator app could associate one serial with one operation. For paint, scanning a batch does not mean exactly one litre has been consumed. Use the correct unit, decimal precision and lot relationships. Avoid forcing every manufacturing process into a product-unit table designed for device assembly.

## Try classifying three examples

Imagine a furniture workshop making a custom cabinet for a customer. Each cabinet can have different dimensions and a different routing. It is both discrete manufacturing and job-oriented production. Now imagine a factory mixing a defined quantity of detergent and filling it into bottles. The mixing is process manufacturing, while individual packaging has discrete characteristics. A line producing thousands of identical electronic devices is discrete and may be repetitive.

Notice that we used two labels for each situation. This is important because a single classification does not fully describe the factory. A manufacturer may produce in batches for stock and switch to made-to-order variants on the same equipment.

When visiting a plant, observe how the output is measured, how often the product changes, whether work starts before or after a customer's request and how items are identified. A good software solution follows these answers. For instance, a large batch needs quantity and lot tracking, while an individually serialized electronic device requires a unit-level history. Some applications need both.

## Key takeaways

- Discrete and process manufacturing describe output.

- Job, batch, repetitive and continuous describe production organization.

- The physical workflow determines the data model.

## Think about it

**Is packaging a paint batch into individual cans proof that the entire factory is discrete manufacturing?**

Take a moment to work it out before checking the answer.

**Answer:** No. A facility may combine process manufacturing with discrete packaging.

## What’s next?

Tomorrow we examine the factory floor itself: workstations, machines, operators and how they interact.

If this article helped you, follow the series and share your thoughts in the comments. Let’s keep learning, one factory concept at a time.

*ABC Manufacturing, its products and all numerical scenarios are fictional teaching examples. Visuals are original illustrations and conceptual diagrams.*

## Further reading

- [ISA — Manufacturing operations activity models](https://www.isa.org/standard/isa-95-00-03)

- [NIST — Digital manufacturing for small manufacturers](https://www.nist.gov/blogs/manufacturing-innovation-blog/digital-manufacturing-small-manufacturers)
