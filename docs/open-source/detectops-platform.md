---
icon: material/application-brackets
title: DetectOps Platform (Source)
---

# DetectOps Platform

<span class="status-badge status-badge--oss">Source available</span>

**An end-to-end detection engineering and adversary simulation platform, mapped
to MITRE ATT&CK.** This is the source repository behind the
[DetectOps](../detectops/index.md) product: simulate adversary behavior, detect
it, validate coverage, and report, inside one web application.

<div class="rs-glance" markdown="0">
  <ul class="card-meta">
    <li><b>Repository</b><a href="https://github.com/offsec-ttps/DetectOps-Platform">offsec-ttps/DetectOps-Platform</a></li>
    <li><b>Stack</b>Next.js 16 · React 19 · TypeScript · Prisma 7</li>
    <li><b>Deploy</b>Self-hosted</li>
    <li><b>License</b>See the repository</li>
  </ul>
</div>

> **Emulate** an adversary → **Detect** with rules → **Validate** the detection
> actually fires → **Measure** coverage → **Report**, then improve and repeat.

---

## The four-layer framework

| Layer | Stage | What it does |
| :---: | --- | --- |
| 1 | **Enrichment** | 14,000+ detection rules normalized across SigmaHQ, Splunk, Elastic, Falcon, Panther, Google SecOps and more |
| 2 | **Simulation** | Splunk Attack Range, GOAD, Atomic Red Team, PurpleSharp, Stratus and CALDERA |
| 3 | **Detection & Validation** | Validate detections against Splunk Enterprise Security and Microsoft Defender for Endpoint |
| 4 | **Reporting** | Output to Obsidian, GitHub, GitLab and more |

## Key features

<div class="grid cards" markdown>

-   :material-target: **Adversary simulation & BAS**

    ---

    ATT&CK-mapped scenario runner, a lightweight Rust BAS agent, bring-your-own
    C2 (CALDERA), atomic test catalog and campaign designer.

-   :material-library: **14,000+ rule library**

    ---

    SigmaHQ, Elastic, Splunk, Sentinel, Defender, Wazuh, Panther, Falco, MITRE
    CAR and Google SecOps, continuously synced and searchable by technique.

-   :material-check-decagram: **Validation & coverage**

    ---

    Every simulation run is tied back to the rules that should have fired, with
    ATT&CK heatmaps that surface blind spots.

-   :material-skull: **Ransomware intelligence**

    ---

    350+ tracked ransomware groups with TTPs, IoCs and Sigma/YARA signatures;
    one click turns a group's TTPs into a simulation.

-   :material-email-alert: **Phishing simulation (defensive)**

    ---

    Approval-gated, audited, consent-required training campaigns with a global
    kill switch.

-   :material-connection: **MCP server**

    ---

    Streamable-HTTP MCP endpoint at `/api/mcp` exposing rules, IoCs and threat
    reports to any MCP client, with scoped API keys and quotas.

</div>

## Get the source

```bash
git clone https://github.com/offsec-ttps/DetectOps-Platform
```

Setup, environment variables and architecture are documented in the
repository's README.

## Related

- [DetectOps product docs](../detectops/index.md)
- [Multi-SIEM rule shipping](../detectops/siem-shipping.md)
- [Simulation & ATT&CK coverage](../detectops/simulation-coverage.md)
