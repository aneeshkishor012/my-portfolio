---
title: "Day 09 — Material Requirements Planning (MRP)"
slug: "material-requirements-planning-mrp"
description: "Having a production target is not enough. Discover how factories calculate which components are needed and when."
author: "Aneesh Kishor K"
category: "manufacturing-it"
tags: ["MRP","Manufacturing IT","Production Planning","ERP","Supply Chain"]
series: "inside-the-smart-factory"
seriesOrder: 9
status: "published"
publishedAt: "2026-12-24"
updatedAt: null
coverImage: "/blog/inside-the-smart-factory/day-09/00_Cover.png"
coverImageAlt: "Day 09 — Material Requirements Planning (MRP) — article cover"
mediumUrl: null
canonicalSource: "portfolio"
featured: false
---

## The missing screw problem

ABC plans 1,000 Device A units. The supervisor asks whether all components are ready. The warehouse has 800 usable boards, 1,050 enclosures, 900 batteries and 3,000 screws. The approved BOM requires one board, one enclosure, one battery and four screws per device.

Without a structured calculation, every shortage becomes a surprise at the station. Material Requirements Planning (MRP) calculates dependent component demand and suggests replenishment quantities and timing. It uses the production plan, BOM, inventory, scheduled receipts, lead times and planning rules.

Think of shopping for a recipe you want to cook for 20 guests. First calculate ingredients required, check what's already in your kitchen, then acquire what's missing before you need it.

![Production Planning in an electronics factory](/blog/inside-the-smart-factory/day-09/01_Illustration.jpg)

*Illustrative scene at ABC Manufacturing: production planning.*

## Calculate the gross requirements

For 1,000 devices, the gross requirements are 1,000 boards, 1,000 enclosures, 1,000 batteries and 4,000 screws.

Assume no open receipts, no assigned allocations, no safety stock, no scrap allowance and no lot-size rules. Net requirement is the larger of zero and gross requirement minus usable available stock.

Boards: 1,000 − 800 = 200. Enclosures: 1,000 − 1,050 = below zero, so net requirement is zero. Batteries: 1,000 − 900 = 100. Screws: 4,000 − 3,000 = 1,000.

The arithmetic looks straightforward, but these results depend on the assumptions. In reality, available stock must reflect other commitments, quality holds, inventory timing and units.

![MRP shortage result](/blog/inside-the-smart-factory/day-09/02_MRP_shortage_result.png)

*Illustrative net requirements after subtracting usable inventory; no open receipts or buffers assumed.*

## Why dates matter

Suppose the boards are needed Wednesday morning, and the approved supplier requires a two-working-day lead time. The replenishment must be planned sufficiently early for the receipt and any inspection. Ordering on Wednesday may be too late.

MRP is time-phased: it evaluates when requirements occur, when existing receipts are expected and when replenishments should be released. An order for 200 boards scheduled to arrive after production begins does not fix the earlier shortage.

A system may propose planned orders, changes to existing order dates or other exception messages. A planner works with procurement or production to review and release the recommendations according to policy. The exact process depends on the system and organization.

![Time-phased logic](/blog/inside-the-smart-factory/day-09/03_Time_phased_logic.png)

*Replenishment must arrive by the relevant need date, not simply exist on an order list.*

## Material requirements do not prove capacity

MRP answers whether the required components are planned to be available. It does not automatically prove that equipment, labor or tooling can process them in time. Some planning engines handle constraints differently; classic MRP calculations may assume capacity is available until separately checked.

Suppose ABC receives every component, but the only qualified test station has limited time. Planning still has to revise the production schedule or arrange approved resources. The steps of planning are connected and may repeat.

## A developer's perspective

A learning MRP calculator can accept an approved BOM, planned quantity, inventory by item and dated receipts. Multiply quantity per parent by the plan quantity, perform unit conversions, and calculate projected availability in date order. Track which demand created a requirement so a planner can investigate the source.

For a multi-level BOM, a board shortage might generate lower-level requirements if the board is manufactured internally. Validate acyclic structures, item effectivity and lead-time calendars. Represent decimal quantities accurately, especially when weight or volume is involved.

Create a screen showing gross requirement, usable stock, scheduled receipts, net shortage, need date and suggested release date. Add assumptions and scenario revision in the UI. If inventory data is stale, make that visible; an exact-looking calculation based on old stock is misleading.

## Add a delivery date to the calculation

Suppose the 200 missing boards are needed Wednesday morning. Procurement already has a confirmed receipt of 100 on Tuesday and another 100 on Thursday. If both receipts become usable immediately on arrival and the other assumptions remain unchanged, Tuesday's receipt reduces Wednesday's projected shortage to 100. Thursday's receipt cannot satisfy Wednesday's earlier requirement.

The planner may propose moving the Thursday receipt earlier, ordering an additional quantity through an approved source, or revising the production timing. If inspection is required after arrival, that time must also be included in the plan.

A useful MRP exception report should make this timing visible. It could show the item, needed date, gross quantity, current usable inventory, scheduled receipts before the requirement, projected shortage and recommended action. The goal is to explain why a recommendation appears, not simply show a red warning.

Try the same calculation if the Tuesday receipt is delayed. The shortage before Wednesday grows from 100 to 200. This is a simple example of why material plans must be recalculated and reviewed when reliable new information arrives.

## Key takeaways

- MRP uses BOM, schedule, stock, receipts, lead times and rules.

- A late receipt does not resolve an earlier requirement.

- Material feasibility and capacity feasibility are different.

## Think about it

**If 1,000 devices require four screws and 3,000 usable screws are available, what is the simplified shortage?**

Take a moment to work it out before checking the answer.

**Answer:** 1,000 screws. Gross need is 4,000; subtract 3,000 available pieces.

## What’s next?

Day 10 asks whether our people and machines have enough time to carry out the plan.

If this article helped you, follow the series and share your thoughts in the comments. Let’s keep learning, one factory concept at a time.

*ABC Manufacturing, its products and all numerical scenarios are fictional teaching examples. Visuals are original illustrations and conceptual diagrams.*

## Further reading

- [Oracle — Material requirements planning overview](https://docs.oracle.com/cd/E18727_01/doc.121/e15188/T478564T478850.htm)

- [SAP — What is MRP?](https://www.sap.com/india/resources/what-is-material-resource-planning-mrp)
