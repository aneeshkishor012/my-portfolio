---
title: "Day 15 — Shop Floor Data Collection"
slug: "shop-floor-data-collection"
description: "Every scan, measurement and completed operation tells a story — if we capture it properly."
author: "Aneesh Kishor K"
category: "manufacturing-it"
tags: ["Data Collection","MES","Manufacturing IT","Software Development","Industrial IoT"]
series: "inside-the-smart-factory"
seriesOrder: 15
status: "published"
publishedAt: "2026-12-24"
updatedAt: null
coverImage: "/blog/inside-the-smart-factory/day-15/00_Cover.png"
coverImageAlt: "Day 15 — Shop Floor Data Collection — article cover"
mediumUrl: null
canonicalSource: "portfolio"
featured: false
---

## A single event can change a dashboard

An ABC operator finishes assembly of Device A serial A-0001. If the event is recorded accurately, the supervisor sees one more completed unit and manufacturing history shows which station completed the work. If the event is missed, the dashboard undercounts. If it is recorded twice, the dashboard overcounts.

Shop-floor data collection captures information from manufacturing activities. Inputs may include operator entries, barcode scans, device measurements, controller signals, inspections and material movements. The purpose is to turn observations into reliable records that support execution, quality, performance and improvement.

![Manufacturing Execution in an electronics factory](/blog/inside-the-smart-factory/day-15/01_Illustration.jpg)

*Illustrative scene at ABC Manufacturing: manufacturing execution.*

## Where does information come from?

An operator may scan a serial or choose a reason for production stoppage. A handheld scanner may capture a batch identifier. An approved test-device interface may provide measurement and pass/fail data. A supervisory system may provide equipment running or stopped status. A data historian may store time-series values.

Manual data is useful for context a machine may not know, such as why a material delivery was delayed. Automated collection can reduce transcription effort, but automation alone does not guarantee correct data. A sensor may be misconfigured, units may be inconsistent or a device may report its last value after disconnecting.

![Sources of factory data](/blog/inside-the-smart-factory/day-15/02_Sources_of_factory_data.png)

*Different data sources must be associated with the appropriate production context.*

## From signal to useful event

Imagine a test device sends value 5.02. Alone, that number tells very little. Is it volts, millimeters or something else? Which serial? Which station? Which test requirement? When was it measured? Was the reading valid?

A useful record includes a stable event ID, event type, timestamp with time-zone context, station or equipment ID, work order, serial or lot, measurement and unit where relevant, result and source. Preserve the observed time separately from the server receipt time.

At ABC, a synthetic record might say event EVT-001, operation FunctionalTest, serial A-0001, work order WO-101, station T-01, measured voltage 5.02 V, result Pass under the approved test rule, and source test simulator. This is much more informative than an isolated number.

![A meaningful event](/blog/inside-the-smart-factory/day-15/03_A_meaningful_event.png)

*Context transforms a number into a usable manufacturing record.*

## Network failures and duplicate events

Factory connectivity is not always perfect. A handheld application might submit an operation completion, lose the response and retry. If the first request already succeeded, processing the retry again makes the count wrong.

A stable event identifier and idempotent processing help ensure a logical event is recorded once. A local pending queue may be appropriate if approved by the workflow; show clearly which records are not yet synchronized. Reconcile missing and delayed records after restoration. Do not silently treat an offline entry as confirmed.

Clock drift, late arrivals and out-of-order messages can also affect reports. Use agreed timestamp rules and investigate discrepancies before calculating shift totals.

## A developer's perspective

Create a simulated event producer that sends operation and quality events. A receiving service validates schema, required IDs, allowed state transitions and units. Store accepted events, track failures and expose a freshness indicator.

Test four cases: valid event, duplicate event, unknown serial and delayed event. The duplicate must not increase the count. The unknown serial should raise a clear exception. The delayed event should update the correct historical time window under agreed rules, not simply appear in today's totals.

For production deployments, secure endpoints, authenticate sources, limit permissions, monitor interfaces and follow the factory's operational technology security procedures. Start with read-only or simulated device integration rather than machine commands.

## A mini data-quality investigation

Suppose the dashboard displays 501 completed devices for an order of 500. The first question is not "which operator made the extra device?" It is whether the count represents unique confirmed manufacturing events.

Check the source records. Are two completion events associated with the same serial and operation? Did an equipment counter reset unexpectedly? Did a late event arrive after a shift boundary? Does the report include an approved overproduction event or an unrelated work order?

Trace the record from the producer through network or message handling, the receiving service, the database and the reporting calculation. Check identifiers, units, timestamps and expected state transitions. Read-only investigation is the appropriate first action; avoid changing records until the cause and approved correction process are clear.

A well-designed application provides correlation IDs, source timestamps and an audit record, allowing the team to investigate without guessing. This is one reason manufacturing data platforms need observability and accurate historical logs, not just a live number on a large display.

## Key takeaways

- Good data needs context, time, units and source.

- Manual and automated data have complementary roles.

- Reliable systems handle duplicates, late events and interruptions.

## Think about it

**A test message arrived twice after a retry. Should the production count increase twice?**

Take a moment to work it out before checking the answer.

**Answer:** No. Use stable event identifiers and idempotent processing to count the logical event once.

## What’s next?

Day 16 follows product quality from incoming inspection to final release.

If this article helped you, follow the series and share your thoughts in the comments. Let’s keep learning, one factory concept at a time.

*ABC Manufacturing, its products and all numerical scenarios are fictional teaching examples. Visuals are original illustrations and conceptual diagrams.*

## Further reading

- [IBM — MES data collection and integration](https://www.ibm.com/think/topics/mes-system)

- [NIST — Operational Technology Security](https://csrc.nist.gov/pubs/sp/800/82/r3/final)
