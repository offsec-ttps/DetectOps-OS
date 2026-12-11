---
title: Detection Logic & Telemetry Mappings
---

# Detection Logic & Telemetry Mappings

Every offensive technique in **DetectOps Toolkit** is paired with the defensive
telemetry it generates and the detection logic required to catch it.

## Telemetry & Rule Pairing

| Layer | Examples |
|---|---|
| **Endpoint Telemetry** | Sysmon Event IDs (1, 3, 7, 10, 11, 13, 22), Windows Security Event Logs, auditd |
| **Detection Rules** | Sigma YAML rules, YARA signatures, osquery packs |
| **Hunting Queries** | Ready-to-run search patterns for Velociraptor, Hayabusa, Chainsaw, and SIEMs |
| **ATT&CK Mapping** | Technique IDs, sub-techniques, and expected false-positive notes |
