---
title: "Day 02 — From Customer Order to Finished Product"
slug: "from-customer-order-to-finished-product"
description: "Follow one order through the factory — and discover why every handover matters."
author: "Aneesh Kishor K"
category: "manufacturing-it"
tags: ["Manufacturing IT","Supply Chain","Manufacturing","Production Planning","Engineering"]
series: "inside-the-smart-factory"
seriesOrder: 2
status: "published"
publishedAt: "2026-12-24"
updatedAt: null
coverImage: "/blog/inside-the-smart-factory/day-02/00_Cover.png"
coverImageAlt: "Day 02 — From Customer Order to Finished Product — article cover"
mediumUrl: null
canonicalSource: "portfolio"
featured: false
---

## One email changes the day

A customer asks ABC Manufacturing for 1,000 Device A units by Friday. It looks like a simple email. For the factory, it is the beginning of a chain of work that requires different departments to agree on the same product, quantity, revision and date.

Sales records the customer order. It should not promise a delivery date simply because a product exists in a catalogue. The team checks available finished inventory and obtains a realistic promise from planning. If 200 released units are already available and reserved for this customer, ABC only needs to make 800 additional units, assuming no safety stock or other commitments.

This is an important distinction: customer demand and production demand are not necessarily equal.

![Customer demand initiates a chain of decisions and commitments.](/blog/inside-the-smart-factory/day-02/02_Customer_Order.jpg)

*Customer demand initiates a chain of decisions and commitments.*

## Turn the promise into a plan

The planner checks the product specification, quantity, due date, material availability and typical production time. A customer order is a commercial commitment. A production order is authorization to manufacture a specified product and quantity internally. One customer order may be fulfilled by several production orders, and one production order may supply several customer demands.

For this scenario, 800 units are required. The planner proposes producing 400 on Wednesday and 400 on Thursday. Procurement checks whether suppliers can deliver shortages on time. The warehouse confirms which material lots can be issued. Production confirms that the line and operators are available.

If testing is limited to 300 units a day, the original plan is not feasible even if assembly can make 400. Planning must agree on a revised schedule, additional approved capacity or a different delivery commitment.

![Order handovers](/blog/inside-the-smart-factory/day-02/03_Order_handovers.png)

*The order becomes a production requirement only after accounting for available finished stock.*

## What happens after release?

The production supervisor receives authorized orders, explains priorities and dispatches work to the stations. Operators use the correct instructions and materials, and report what they complete. Quality checks determine which devices can be released. Warehouse records receipt into finished inventory.

Suppose the first 400 devices yield 390 first-pass accepted, eight requiring rework and two scrapped. The customer order still needs 800 additional released units; 400 completed assembly operations are not the same as 400 accepted finished devices. The planner sees the shortfall and decides whether extra production or approved rework can close it.

When the required quantity is available, logistics allocates the units and checks delivery details. Shipment updates the order status. Finance handles invoicing according to the agreed commercial process, which may happen at different times depending on policy.

## The exception tells us more than the happy path

Imagine that sales changes the requested model revision after production has started. The factory must decide whether the current units can still be used for that order. It cannot silently replace the work instructions on a live production order.

This is why an order needs a reliable identifier, history and revision. A change should be reviewed, authorized and communicated to affected teams. Otherwise, procurement may buy the old component while production works from the new specification and quality tests the wrong requirements.

A shared status is useful only when its meaning is agreed. 'Completed' could mean assembly finished, testing complete, order packed or dispatched. Define the status explicitly.

![Order status is a business conversation](/blog/inside-the-smart-factory/day-02/04_Order_status_is_a_business_conversation.png)

*Status changes are recorded at specific handovers; exceptions can require review.*

## A developer's perspective

A customer order screen should show the original demand and quantity shipped, while the manufacturing screen shows planned versus actual production. Connect them with stable references rather than matching product names in free text.

A useful data model includes customerOrderId, productId, revision, orderedQty, dueDate, allocatedQty, workOrderId, releasedQty and shipmentId. These may belong to different records and systems. If a completion event is sent twice, an idempotent consumer records it once. If the warehouse has held units, the availability calculation must exclude them.

Try designing an order timeline showing the last confirmed status and a separate data freshness indicator. Let the user drill into a delayed stage and its reason, rather than presenting a universal green 'completed' label.

## Look at the order from the customer's perspective

The customer does not care how many individual operations ABC has completed if the ordered devices arrive late or in the wrong condition. They care about the correct product, quantity, quality and committed delivery date. Inside the factory, however, every team needs more detail than that final promise.

Suppose 800 new units are planned, but 790 are ultimately released on time. The available reserved stock is 200, so only 990 eligible units are available. A dashboard reporting 800 assembled units might look successful; a fulfillment view correctly shows a shortage of ten. The team should communicate the impact and review how to supply the balance.

A useful order report answers these questions: What was originally ordered? What stock has been reserved? How much has been authorized for production? What is currently accepted and available? What has actually shipped? Who owns the next action when the quantities do not reconcile?

This distinction will help you appreciate why production execution and business order management are connected but have different responsibilities.

## Key takeaways

- Sales demand, manufacturing demand and shipped quantity are different measures.

- Handover records connect departments.

- Exceptions require explicit authorization and a reliable status history.

## Think about it

**An order is for 1,000 units and 200 released units are available and reserved. How many new units are initially needed?**

Take a moment to work it out before checking the answer.

**Answer:** 800 units. Subtract the allocated finished stock; review yield and capacity separately.

## What’s next?

Day 03 explores how different types of factories manufacture products and why their software workflows differ.

If this article helped you, follow the series and share your thoughts in the comments. Let’s keep learning, one factory concept at a time.

*ABC Manufacturing, its products and all numerical scenarios are fictional teaching examples. Visuals are original illustrations and conceptual diagrams.*

## Further reading

- [SAP — Material requirements planning and master production scheduling](https://www.sap.com/india/resources/what-is-material-resource-planning-mrp)

- [ISA — Business-to-manufacturing transactions](https://www.isa.org/standard/isa-95-00-05)
