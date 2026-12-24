---
title: "Day 22 — Understanding SCADA and HMI"
slug: "understanding-scada-and-hmi"
description: "How do operators see what equipment is doing and supervise an industrial process?"
author: "Aneesh Kishor K"
category: "manufacturing-it"
tags: ["SCADA","HMI","Manufacturing IT","Industrial Automation","OT"]
series: "inside-the-smart-factory"
seriesOrder: 22
status: "published"
publishedAt: "2026-12-24"
updatedAt: null
coverImage: "/blog/inside-the-smart-factory/day-22/00_Cover.png"
coverImageAlt: "Day 22 — Understanding SCADA and HMI — article cover"
mediumUrl: null
canonicalSource: "portfolio"
featured: false
---

## Two different screens

At ABC's test area, the station operator sees equipment status and test progress on an approved interface. In the supervisor's room, another screen displays machine states and alarms across several stations.

Human–Machine Interface (HMI) describes an interface through which authorized people interact with machines or industrial processes. Supervisory Control and Data Acquisition (SCADA) describes systems that collect process data and support supervisory monitoring and control, often across multiple assets or locations. Their functions may overlap, and architecture varies by plant.

Unlike a manufacturing business dashboard, a control-related interface can have specific reliability, performance and safety expectations. It should be engineered accordingly.

![Systems Integration in an electronics factory](/blog/inside-the-smart-factory/day-22/01_Illustration.jpg)

*Illustrative scene at ABC Manufacturing: systems integration.*

## HMI: close to the machine

An HMI might display whether a station is ready, running, stopped or reporting an alarm. It may allow approved users to perform authorized actions, within the engineered controls and safety constraints. The interaction design must make important state and alarms understandable.

Think of the interface as a window into a machine's operational context. Its purpose is not simply to look modern. It must present correct information, acknowledge stale data and support the operator's approved workflow.

A local machine HMI can be connected to a controller. A larger supervisory system can include graphical HMIs, alarms and historical trends. Neither the screen nor its color is proof that the machine is safe to approach.

![A local interface](/blog/inside-the-smart-factory/day-22/02_A_local_interface.png)

*A conceptual data path; approved controls and safety systems determine physical behavior.*

## SCADA: seeing a broader process

SCADA may acquire data from controllers or remote devices, display process conditions, manage alarms and record values or integrate with historical storage. Supervisory commands, where supported, are subject to approved control architecture and authorization.

At ABC, a supervisory view might show the temperature reported by a controlled process, equipment state and test-station availability. An industrial historian could store time-series readings, while MES associates relevant results with work orders and serials.

SCADA is frequently used in process manufacturing, utilities and discrete industrial environments, but not every factory uses a separate SCADA product. Some machines provide local HMIs and exchange selected information with other systems.

![A supervisory information path](/blog/inside-the-smart-factory/day-22/03_A_supervisory_information_path.png)

*Only authorized information crosses system boundaries.*

## Alarm versus business exception

An equipment alarm might indicate an abnormal condition detected by the control system. A manufacturing business exception might say a work order's material is unavailable or a serial is not eligible at a station.

Do not place every event on one alarm list with equal priority. Alarm management belongs to established engineering and operational procedures. A production status screen may consume selected alarms for context while respecting their source and meaning.

Suppose a station reports a fault. MES can record that its scheduled work is blocked and the supervisor can review remaining orders. It should not automatically infer the cause or send an unapproved command to clear the fault.

## A developer's perspective

For a simulated dashboard, model equipmentState, observedAt, receivedAt, alarmCode, alarmStatus and quality. Display 'unknown' or 'stale' when data is unavailable. Use trends for historical values and clearly identify their time window and units.

Separate a live equipment state from a derived production status. A machine may be ready while the work order is waiting for material. Conversely, an approved unit can be in the final inspection queue while a machine elsewhere is stopped.

Real SCADA and HMI engineering requires site-specific standards, authorization, approved vendor tools and safety validation. A modern React dashboard is not automatically an HMI suitable for machine control. Build your first learning example from simulated or read-only data.

## What makes an industrial screen useful?

Imagine a station HMI indicates a normal status, a warning and an alarm. The operator needs to identify the relevant condition quickly and follow the approved response procedures. Clear units, meaningful labels, timing and state information matter more than decorative gradients.

A supervisory view may aggregate many stations, but it should distinguish a genuine current state from a communication failure. If the data path is lost, an apparently stable value may no longer represent the actual equipment. The interface should indicate that visibility is degraded.

Now compare that with an MES view showing open orders. A machine may be running while a particular order is held because of quality. An operational exception view needs work-order context, not merely equipment state. The user should be able to understand why a station or order is blocked without confusing the cause.

When planning a digital manufacturing application, ask the operations team which decisions the screen supports. A display designed for a manager's shift report differs from an interface used during an active process.

## Key takeaways

- HMI is the interface people use to understand and interact with a machine or process.

- SCADA supports data acquisition and supervisory functions.

- Control-system alarms and manufacturing exceptions are distinct.

## Think about it

**If an MES display shows a machine fault, should an unapproved web application clear it?**

Take a moment to work it out before checking the answer.

**Answer:** No. Physical control and alarm handling follow the engineered, authorized process.

## What’s next?

Day 23 connects the business, execution and supervisory systems using a two-way information flow.

If this article helped you, follow the series and share your thoughts in the comments. Let’s keep learning, one factory concept at a time.

*ABC Manufacturing, its products and all numerical scenarios are fictional teaching examples. Visuals are original illustrations and conceptual diagrams.*

## Further reading

- [NIST — Operational technology security and industrial control systems](https://csrc.nist.gov/pubs/sp/800/82/r3/final)

- [ISA — Enterprise-control models and terminology](https://www.isa.org/standard/isa-95-00-01)
