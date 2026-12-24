---
title: "Day 21 — Understanding PLCs, Sensors and Industrial Devices"
slug: "understanding-plcs-sensors-and-industrial-devices"
description: "Discover how the physical world becomes meaningful signals and controlled actions."
author: "Aneesh Kishor K"
category: "manufacturing-it"
tags: ["PLC","Sensors","Industrial Automation","Manufacturing IT","OT"]
series: "inside-the-smart-factory"
seriesOrder: 21
status: "published"
publishedAt: "2026-12-24"
updatedAt: null
coverImage: "/blog/inside-the-smart-factory/day-21/00_Cover.png"
coverImageAlt: "Day 21 — Understanding PLCs, Sensors and Industrial Devices — article cover"
mediumUrl: null
canonicalSource: "portfolio"
featured: false
---

## What does the machine know?

An electronic device arrives at ABC's testing station. A presence sensor detects the item. The equipment may verify that the fixture is in its approved state and run its engineered test sequence. The tester reports measurements and status. The operator sees information at the station.

A sensor converts a physical condition into a signal that can be observed. Sensors may detect presence, temperature, pressure, position, speed or other characteristics. An actuator produces a physical action, such as moving a mechanism, under an appropriate control system.

A Programmable Logic Controller (PLC) is an industrial control device that executes programmed logic and interacts with equipment inputs and outputs. The exact timing, architecture and responsibilities depend on the engineered system. PLCs are not generally replaced by web applications running ordinary business logic.

![Physical process and control](/blog/inside-the-smart-factory/day-21/02_Physical_process_and_control.png)

*A simplified control loop; protection and safety functions require approved engineering.*

![Systems Integration in an electronics factory](/blog/inside-the-smart-factory/day-21/01_Illustration.jpg)

*Illustrative scene at ABC Manufacturing: systems integration.*

## Inputs, logic and outputs

An input may be digital, such as a presence indication, or analog, such as a temperature measurement. The controller interprets inputs and internal state according to the configured program. Outputs may interact with indicators, drives or other equipment through engineered interfaces.

Consider a simple educational simulator: a presence sensor changes from false to true when an item enters a station. A simulated controller reports that the station is occupied. This illustrates signals and state without controlling any actual equipment.

A sensor reading is not the same as a business event. A presence signal does not prove a product passed an operation. Manufacturing software needs context, such as a verified serial, work order, required process and accepted result.

## Measuring and identifying

Industrial devices include barcode readers, measurement instruments, machine vision systems and torque tools, among many others. A device may communicate values or results through a supported interface. The correct interpretation depends on its documentation, calibration, data format and configuration.

For ABC, a barcode identifies the device while a test instrument records a characteristic. The system must associate the measurement with the correct serial and timestamp. If two devices are present or identification is ambiguous, the application should not silently assign the reading to the most recent scan.

A measurement includes a unit and a quality indication. A missing value is not zero. A disconnected sensor's last value is not a current observation.

![Turning device output into an operation record](/blog/inside-the-smart-factory/day-21/03_Turning_device_output_into_an_operation_record.png)

*Context connects real-world signals to manufacturing history.*

## Control versus monitoring

A monitoring application may read equipment status and show it to a supervisor. A control application can issue approved commands within an engineered and authorized architecture. These have very different risk and reliability requirements.

Safety PLCs, emergency stops, interlocks and guarding are not normal web app features. Physical controls and protection must remain with approved industrial systems and site procedures. A dashboard's stale connection or a browser crash must not compromise machine safety.

In learning projects, simulate equipment and use read-only interfaces. Real device connection and control work requires vendor documentation, engineering approval, cybersecurity review and site validation.

## A developer's perspective

Design a device adapter that converts a synthetic device payload into a normalized read-only status event. Include equipment ID, observed time, received time, unit, value, source and validity. Handle disconnected, stale and invalid states distinctly.

A handheld station application may receive a scan and a measurement. Ensure the workflow validates the association on the server and protects against duplicate results. Keep communication handling separate from UI rendering so a disconnected device does not freeze the operator workflow.

Test the adapter with invalid units, missing IDs, a repeated test result and a disconnection. Use mock equipment data only. The objective for a Manufacturing IT developer is often to integrate and contextualize authorized observations, not to program the machine's safety or control behavior.

## Start by asking what a signal means

A sensor may report that a fixture is occupied. A barcode reader may report an identifier. A tester may report a numerical result. These observations are not automatically synchronized. The manufacturing application must establish which product and operation the result belongs to.

Suppose the barcode reader reports A-0007, but the next measurement arrives with no serial and after another device has entered the station. A weak design simply associates the value with whichever serial was most recently scanned. A reliable design uses the approved station workflow and device interface to establish valid correlation. If the association is uncertain, the result is flagged for review instead of silently assigned.

For a simulator, generate independent events for a scan, occupied state and test result. Give them stable identifiers and observation times. Introduce delays and check whether the application can detect an ambiguous relationship. This exercise teaches a software developer why device integration is not just a successful connection; it requires correct data interpretation and a well-defined workflow.

## Key takeaways

- Sensors observe

-  actuators act

-  controllers execute engineered logic.

- Raw signals need manufacturing context.

- Monitoring and machine control have different requirements.

## Think about it

**A presence sensor is true. Does that prove a device passed quality inspection?**

Take a moment to work it out before checking the answer.

**Answer:** No. Presence is a physical observation; quality acceptance requires the approved test result.

## What’s next?

Day 22 explores how operators monitor processes through SCADA and Human–Machine Interfaces.

If this article helped you, follow the series and share your thoughts in the comments. Let’s keep learning, one factory concept at a time.

*ABC Manufacturing, its products and all numerical scenarios are fictional teaching examples. Visuals are original illustrations and conceptual diagrams.*

## Further reading

- [NIST — Guide to operational technology security](https://csrc.nist.gov/pubs/sp/800/82/r3/final)

- [OPC Foundation — PLC information model overview](https://reference.opcfoundation.org/specs/OPC-30000-1/4.2.1)
