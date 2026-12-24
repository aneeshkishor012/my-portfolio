---
title: "Day 23 — How ERP, MES and SCADA Communicate"
slug: "how-erp-mes-and-scada-communicate"
description: "Follow a production order down to the factory and its actual results back to the business."
author: "Aneesh Kishor K"
category: "manufacturing-it"
tags: ["ERP","MES","SCADA","Manufacturing IT","Systems Integration"]
series: "inside-the-smart-factory"
seriesOrder: 23
status: "published"
publishedAt: "2026-12-24"
updatedAt: null
coverImage: "/blog/inside-the-smart-factory/day-23/00_Cover.png"
coverImageAlt: "Day 23 — How ERP, MES and SCADA Communicate — article cover"
mediumUrl: null
canonicalSource: "portfolio"
featured: false
---

## A plan and a physical result

ABC's planning system authorizes 500 Device A units. At the shop floor, a test station completes a measurement. The warehouse needs the quantity of released finished goods. How do these pieces of information meet?

Enterprise Resource Planning (ERP), Manufacturing Execution System (MES) and Supervisory Control and Data Acquisition (SCADA) support different functions in a typical manufacturing environment. Integration exchanges agreed information between them. It does not require every system to expose all of its data or directly control another system.

ISA-95 models help describe functional boundaries and information exchanges between enterprise activities and manufacturing operations. Real architecture may use gateways, integration services, historians, brokers or bundled products.

![The planning and execution relationship](/blog/inside-the-smart-factory/day-23/02_The_planning_and_execution_relationship.png)

*A conceptual two-way flow; data may pass through intermediary services.*

![Systems Integration in an electronics factory](/blog/inside-the-smart-factory/day-23/01_Illustration.jpg)

*Illustrative scene at ABC Manufacturing: systems integration.*

## What travels downward?

The enterprise or planning system may send production order information: identifier, product, revision, planned quantity, target dates and relevant authorized changes. MES validates the order and dispatches appropriate operations.

An operations system may need approved process definitions or associated references. Any interface that changes machine parameters or recipes requires a specific, authorized engineering architecture and site validation. Do not assume that a business system can directly send values to controllers.

For our learning example, integration with equipment is read-only. The equipment simulator produces status and results; the MES links them to the relevant operation.

## What travels upward?

Equipment and supervisory data may include machine state, alarms, measurements and timestamps. An industrial gateway or historian helps make selected observations available under agreed security and data contracts.

MES turns relevant observations into manufacturing events: operation completion, inspection record, material consumption or order progress. ERP may receive completed quantities, relevant consumption, scrap and order status according to the agreed interface.

Imagine WO-101 starts with planned quantity 500. At shift end, 480 are completed and released under the agreed reporting rule, with 10 scrapped and 10 still outstanding. Enterprise and operations teams reconcile the records rather than modifying unrelated totals until they happen to match.

![From observation to business transaction](/blog/inside-the-smart-factory/day-23/03_From_observation_to_business_transaction.png)

*The raw measurement and confirmed business transaction are different levels of information.*

## Reliability is part of integration

Suppose MES sends a completion message but ERP is temporarily unavailable. The factory may operate according to its approved procedures, but the enterprise status remains pending until delivery and acknowledgment.

Use a stable event or transaction identifier. Persist the outgoing record, retry transient failures with bounded backoff and avoid duplicates. Invalid or repeatedly failing records need a review queue and reconciliation, not endless retries.

Also define ownership: which system masters order identity, product revisions, material stock and operation results? Which system can change a value? What occurs when messages arrive late or in a different order?

Security matters because industrial systems interact with physical operations. Network separation, authentication, least privilege, permitted data paths and tested recovery procedures help reduce risk. Real deployments must follow site-specific operational technology policies.

## A developer's perspective

Create a mock order API and a separate completion-event interface. Include order ID, product revision, quantity, unit, event ID, occurred time and source. Validate incoming messages and maintain an acknowledgment log.

Test receiving an order twice, sending completion while the receiving service is down, and then replaying it safely. Update a status view from 'pending acknowledgment' to 'confirmed'. Ensure the business count reflects a logical completion only once.

Do not write to the same database table from multiple unrelated systems just because it is easy in development. Define a contract, owner and reconciliation process. Use a simulator for this exercise, not a live plant connection.

## An integration problem across a shift boundary

Suppose the execution service records a unit completion at 13:55, but the enterprise service receives and acknowledges the transaction at 14:15 after recovering from an interruption. A report based on physical completion time may associate the unit with the earlier shift. An interface delivery report may associate it with the later time window.

Both are valid for different purposes. They should not be mixed without saying which event time is used. Retain both timestamps, define the business reporting rules and let authorized users reconcile any missing or rejected transactions.

Also consider changes to an order. If an approved revision arrives after a station has begun execution, the receiving application should not replace the product definition without checking order state and agreed change procedures. The interface needs a clear acceptance or rejection response so the source can investigate.

These examples explain why a successful network response is not the whole integration story. A manufacturing integration must maintain business meaning, record uncertainty and recover from failures.

## Key takeaways

- Enterprise plans flow toward execution

-  actuals flow back.

- Equipment signals need manufacturing context.

- Reliable integration requires ownership, security and recovery.

## Think about it

**The enterprise system has not acknowledged a completion. Does that necessarily mean the physical product was not completed?**

Take a moment to work it out before checking the answer.

**Answer:** No. Physical execution and interface acknowledgment are distinct states; reconcile them.

## What’s next?

Day 24 introduces communication technologies including OPC UA and MQTT.

If this article helped you, follow the series and share your thoughts in the comments. Let’s keep learning, one factory concept at a time.

*ABC Manufacturing, its products and all numerical scenarios are fictional teaching examples. Visuals are original illustrations and conceptual diagrams.*

## Further reading

- [ISA — Business-to-manufacturing transactions](https://www.isa.org/standard/isa-95-00-05)

- [NIST — Operational Technology Security](https://csrc.nist.gov/pubs/sp/800/82/r3/final)

- [OPC Foundation — Unified Architecture overview](https://opcfoundation.org/about/opc-technologies/opc-ua/)
