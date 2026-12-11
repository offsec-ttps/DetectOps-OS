---
title: Multi-SIEM Rule Shipping
---

# Multi-SIEM Rule Shipping

DetectOps compiles detection logic once and ships native queries across
multiple SIEM and security data lake backends from a single GitHub-native
workflow.

## Supported Targets

| Target Backend | Format / Pipeline | Notes |
|---|---|---|
| **Splunk** | SPL / Saved Searches | Ships via Sigma backend & REST/app deployment |
| **Elastic** | EQL / KQL / ES|QL | Ships directly to Elastic Security detection engine |
| **Microsoft Sentinel** | KQL Analytics Rules | ARM / REST API rule deployment |
| **Panther** | Python / YAML Detections | CI-validated detection-as-code sync |

## Detections-as-Code Workflow

1. **Author** rules in Sigma YAML using your GitHub repository.
2. **Validate** syntax, schema, and logsource mappings automatically on pull request.
3. **Simulate** adversary telemetry to confirm the rule triggers on expected events.
4. **Ship** compiled rules to your configured SIEM backends via pluggable adapters.
