---
title: "Day 24 — Industrial Communication — OPC UA, MQTT and More"
slug: "industrial-communication-opc-ua-mqtt-and-more"
description: "How do machines, gateways and applications exchange information without speaking the same language?"
author: "Aneesh Kishor K"
category: "manufacturing-it"
tags: ["OPC UA","MQTT","Industrial Communication","Manufacturing IT","Software Development"]
series: "inside-the-smart-factory"
seriesOrder: 24
status: "published"
publishedAt: "2026-12-24"
updatedAt: null
coverImage: "/blog/inside-the-smart-factory/day-24/00_Cover.png"
coverImageAlt: "Day 24 — Industrial Communication — OPC UA, MQTT and More — article cover"
mediumUrl: null
canonicalSource: "portfolio"
featured: false
---

## The same temperature, many languages

An ABC station has a measurement instrument, a controller and a monitoring application. Each must understand what information is available, how it can be transferred and how it should be interpreted.

A communication protocol defines rules for exchanging data. Industrial integration also needs semantic meaning: device identity, characteristic, units, timestamp and validity. The fact that two systems can exchange bytes does not mean they understand the same process.

Different protocols suit different purposes. Choose based on equipment support, performance, reliability, security, information model and site architecture rather than popularity.

![Systems Integration in an electronics factory](/blog/inside-the-smart-factory/day-24/01_Illustration.jpg)

*Illustrative scene at ABC Manufacturing: systems integration.*

## OPC UA: structured industrial information

OPC Unified Architecture (OPC UA) is an industrial interoperability framework with information modelling and secure communication capabilities. It supports ways to organize data and make it available through supported interaction models, including client/server and publish/subscribe.

An approved OPC UA client might read a structured value exposed by a server, along with relevant quality and timestamp information. A node identifier allows systems to identify a particular exposed item when properly configured.

At ABC, a read-only equipment interface could expose station state and measurement values. An integration application needs the agreed meaning, unit and access permission for each value. Security capabilities must be configured correctly; choosing OPC UA does not automatically make a deployment secure.

![OPC UA read-only example](/blog/inside-the-smart-factory/day-24/02_OPC_UA_read_only_example.png)

*The integration reads selected data through an approved interface.*

## MQTT: publish and subscribe

MQTT is a lightweight messaging protocol standardized by OASIS. A publisher sends messages to topics through a broker, and authorized subscribers receive matching messages. The publisher and consumer need not communicate directly.

For example, a simulated gateway publishes a station-status event to abc/line-a/station-t01/status. A monitoring service subscribes to relevant topics. Another authorized service might receive the same information for history.

MQTT quality of service (QoS) defines delivery behavior for protocol interactions. QoS 0 is at most once, QoS 1 is at least once, and QoS 2 is exactly once at the MQTT protocol delivery scope. It does not automatically guarantee exactly-once business processing across the entire application. Use stable event IDs and idempotency when recording operations.

![MQTT publish/subscribe](/blog/inside-the-smart-factory/day-24/03_MQTT_publish_subscribe.png)

*The broker decouples publishers from subscribers; topic permissions and message schema still matter.*

## Other communication approaches

Representational State Transfer (REST) application programming interfaces often exchange business transactions or query data through HTTP. WebSockets support ongoing two-way application communication. Modbus is a commonly encountered industrial protocol with data mapping that depends on the device and configuration. Raw Transmission Control Protocol (TCP) connections may be used by instruments with vendor-specific message framing. Bluetooth Low Energy (BLE) can connect certain portable devices through appropriate profiles or services.

These technologies address different concerns. For instance, MQTT transports messages; a documented payload schema defines the meaning of the messages. OPC UA can provide an information model as well as communication services. REST can be appropriate for business APIs while equipment communication follows approved industrial interfaces.

## A developer's perspective

Build a synthetic gateway that publishes read-only status events. Include event ID, station, observed time, value, unit and validity. A subscriber validates and stores the message, while a browser displays last update time.

Simulate repeated delivery and connection loss. Do not let a duplicate message increment production. When data becomes stale, show that state rather than replacing it with a default value. Use authentication, encrypted transport where supported, authorization and limited topic access in real deployments.

Protocols do not replace site security review, vendor documentation or engineering procedures. Start with simulation and avoid publishing control instructions to live machines.

## Choose technology by the problem

Imagine one application needs to query a measurement exposed by an approved industrial server, another needs to distribute a stream of observations to multiple consumers, and a third needs to submit a confirmed production completion to an enterprise service.

OPC UA can support structured industrial information access. MQTT can support publish/subscribe distribution. An HTTP API can be a practical interface for a validated business transaction. These are illustrative choices rather than a universal architecture. Equipment support, data timing, security, availability and site standards determine the actual selection.

For your first prototype, define the message independent of the transport: station ID, event ID, status, timestamp and validity. Then implement two simulated transports or adapters and verify that downstream logic interprets the same normalized event consistently.

Ask what happens when a message is missing, repeated or received out of order, when credentials expire, and when a subscriber is disconnected. This is the practical engineering value of learning protocols beyond memorizing their names.

## Key takeaways

- A protocol transfers data

-  a schema provides meaning.

- OPC UA supports structured industrial information, MQTT decouples publishers and subscribers.

- Reliability and security require application-level design.

## Think about it

**Does MQTT QoS 2 guarantee that a factory's inventory transaction will never be duplicated?**

Take a moment to work it out before checking the answer.

**Answer:** No. Protocol delivery guarantees are scoped; business processing still needs idempotency and reconciliation.

## What’s next?

Day 25 explores how manufacturers reconstruct the journey of a product or material lot.

If this article helped you, follow the series and share your thoughts in the comments. Let’s keep learning, one factory concept at a time.

*ABC Manufacturing, its products and all numerical scenarios are fictional teaching examples. Visuals are original illustrations and conceptual diagrams.*

## Further reading

- [OPC Foundation — OPC UA concepts](https://reference.opcfoundation.org/specs/OPC-10000-1/4)

- [MQTT — Messaging standard overview](https://mqtt.org/)

- [OASIS — MQTT version 5.0, quality of service (section 4.3)](https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html)

- [NIST — Operational Technology Security](https://csrc.nist.gov/pubs/sp/800/82/r3/final)
