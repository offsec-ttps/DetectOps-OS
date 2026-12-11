---
icon: material/home-outline
title: Open-Source Tools & Platforms
---

# RuSecure Open-Source Tools & Platforms

<p class="so-subtitle">The official collection of RuSecure detection engineering products, open-source tools, and platforms documentation</p>

<img class="so-banner" src="assets/images/rusecure-banner.png" alt="RuSecure — Know the Attack Before You Face It.">

<p class="so-badges" markdown="0">
  <a href="https://github.com/offsec-ttps"><img alt="GitHub offsec-ttps" src="https://img.shields.io/badge/GitHub-offsec--ttps-24292f?logo=github&logoColor=white"></a>
  <a href="https://rusecure.in/"><img alt="Weekly threat briefing" src="https://img.shields.io/badge/Weekly%20Briefing-CyberGeoOps-0e7490"></a>
</p>

## Welcome

Welcome to the RuSecure documentation. This collection covers the **DetectOps**
detection engineering suite, the open-source tools RuSecure publishes, and the
platforms it runs for threat intelligence, hands-on labs, brand protection,
training and publishing.

!!! info ""
    All tools are provided for legitimate security research, detection
    engineering, penetration testing and red team operations. Always obtain
    proper authorization before use.

---

## 🛡️ DetectOps Detection Engineering Suite

Three products that work together: learn the tradecraft, simulate it, then validate and ship the detection.

<div class="so-cards" markdown="0">
  <a class="so-card" href="detectops/">
    <img src="assets/logos/detectops.svg" alt="">
    <div class="so-card__body">
      <h3>DetectOps</h3>
      <p class="so-kv"><b>Type:</b> Unified detection engineering platform</p>
      <p class="so-kv"><b>Status:</b> GA</p>
      <p>Simulate adversaries, validate SIEM coverage, author Sigma rules and ship detections to Splunk, Elastic, Sentinel and Panther.</p>
    </div>
  </a>
  <a class="so-card" href="detectops-os/">
    <img src="assets/logos/detectops-os.svg" alt="">
    <div class="so-card__body">
      <h3>DetectOps OS</h3>
      <p class="so-kv"><b>Platform:</b> Debian 12 live ISO</p>
      <p class="so-kv"><b>License:</b> MIT</p>
      <p>A ready-to-boot detection engineering workstation with 94 tools across 10 categories, pre-installed and documented.</p>
    </div>
  </a>
  <a class="so-card" href="detectops-toolkit/">
    <img src="assets/logos/detectops-toolkit.svg" alt="">
    <div class="so-card__body">
      <h3>DetectOps Toolkit</h3>
      <p class="so-kv"><b>Type:</b> All-in-one archive</p>
      <p class="so-kv"><b>For:</b> Red, blue &amp; purple teams</p>
      <p>The Hacker's Backpack: every binary, every command, every detection in one zip, with the telemetry each technique leaves.</p>
    </div>
  </a>
</div>

!!! tip "Looking for 5 testers"
    We want 5 people to install DetectOps OS on real hardware or a VM we don't control and tell us what breaks. [Join the call on GitHub Discussions →](https://github.com/offsec-ttps/DetectOps-OS/discussions/1)

---

## 🧰 Open-Source Tools

Tools RuSecure builds and publishes on GitHub under [offsec-ttps](https://github.com/offsec-ttps).

<div class="so-cards" markdown="0">
  <a class="so-card" href="open-source/rtlab/">
    <img src="assets/logos/rtlab.svg" alt="">
    <div class="so-card__body">
      <h3>rtlab</h3>
      <p class="so-kv"><b>Language:</b> JavaScript (Node 20+)</p>
      <p class="so-kv"><b>Platform:</b> Linux, macOS, Windows</p>
      <p>Deploy an intentionally vulnerable lab in one command: isolated, host-only bound and destroyed automatically at TTL.</p>
    </div>
  </a>
  <a class="so-card" href="open-source/detectops-platform/">
    <img src="assets/logos/detectops-platform.svg" alt="">
    <div class="so-card__body">
      <h3>DetectOps Platform</h3>
      <p class="so-kv"><b>Language:</b> TypeScript</p>
      <p class="so-kv"><b>Platform:</b> Self-hosted web app</p>
      <p>Breach-and-attack simulation, a 14,000+ rule catalog, ATT&amp;CK coverage, ransomware intel and an MCP server.</p>
    </div>
  </a>
</div>

---

## 🌐 RuSecure Platforms

Live services built and operated by RuSecure.

### Threat Intelligence & Brand Protection

<div class="so-cards" markdown="0">
  <a class="so-card" href="platforms/cybergeoops/">
    <img src="assets/logos/cybergeoops.svg" alt="">
    <div class="so-card__body">
      <h3>CyberGeoOps</h3>
      <p class="so-kv"><b>URL:</b> rusecure.in</p>
      <p class="so-kv"><b>Type:</b> Threat intelligence</p>
      <p>A free weekly Cyber Geo-Warfare Briefing, plus STIX 2.1, IoCs and ATT&amp;CK-mapped intel for your SIEM.</p>
    </div>
  </a>
  <a class="so-card" href="platforms/bharatkavach/">
    <img src="assets/logos/bharatkavach.svg" alt="">
    <div class="so-card__body">
      <h3>BharatKavach</h3>
      <p class="so-kv"><b>URL:</b> bharatkavach.rusecure.in</p>
      <p class="so-kv"><b>Type:</b> Brand monitoring</p>
      <p>Check a number, link, UPI ID or app before you trust it. Brands get impersonation and fake-helpline monitoring.</p>
    </div>
  </a>
</div>

### Labs, Training & Publishing

<div class="so-cards" markdown="0">
  <a class="so-card" href="platforms/breakpoint-labs/">
    <img src="assets/logos/breakpoint-labs.svg" alt="">
    <div class="so-card__body">
      <h3>BreakPoint Labs</h3>
      <p class="so-kv"><b>URL:</b> labs.rusecure.in</p>
      <p class="so-kv"><b>Type:</b> Cyber range</p>
      <p>Launch a vulnerable lab in minutes on an isolated VM, destroyed automatically when its timer runs out.</p>
    </div>
  </a>
  <a class="so-card" href="platforms/academy/">
    <img src="assets/logos/academy.svg" alt="">
    <div class="so-card__body">
      <h3>RuSecure Academy</h3>
      <p class="so-kv"><b>URL:</b> academy.rusecure.in</p>
      <p class="so-kv"><b>Type:</b> Training</p>
      <p>Cyber detection engineering training: simulate an attack, find its telemetry, write the rule, prove it fires.</p>
    </div>
  </a>
  <a class="so-card" href="platforms/books/">
    <img src="assets/logos/books.svg" alt="">
    <div class="so-card__body">
      <h3>RuSecure Books</h3>
      <p class="so-kv"><b>URL:</b> books.rusecure.in</p>
      <p class="so-kv"><b>Author:</b> Anand Kumar</p>
      <p>Real-World Cyber Offensive Operations, Capabilities &amp; Warfare: the real stories of how cyber became a weapon.</p>
    </div>
  </a>
</div>

---

## 🧪 DetectOps OS Tool Library

94 third-party tools ship with DetectOps OS, each with its own documentation page.

<div class="so-cards so-cards--plain" markdown="0">
  <a class="so-card" href="tools/attack-simulation/"><div class="so-card__body"><h3>Attack Simulation</h3><p>CALDERA, Atomic Red Team, Stratus Red Team, Metasploit</p></div></a>
  <a class="so-card" href="tools/detection-engineering/"><div class="so-card__body"><h3>Detection Engineering</h3><p>Sigma, pySigma, YARA, YARA-X, osquery</p></div></a>
  <a class="so-card" href="tools/threat-hunting-endpoint-analysis/"><div class="so-card__body"><h3>Threat Hunting &amp; DFIR</h3><p>Velociraptor, Hayabusa, Chainsaw, Volatility3</p></div></a>
  <a class="so-card" href="tools/logging-siem/"><div class="so-card__body"><h3>Logging &amp; SIEM</h3><p>Wazuh, Elastic, OpenSearch, Graylog, Loki</p></div></a>
  <a class="so-card" href="tools/network-security/"><div class="so-card__body"><h3>Network Security</h3><p>Zeek, Suricata, Wireshark, Zui, Maltrail</p></div></a>
  <a class="so-card" href="tools/malware-forensics/"><div class="so-card__body"><h3>Malware &amp; Forensics</h3><p>CAPA, FLOSS, CyberChef, Autopsy</p></div></a>
  <a class="so-card" href="tools/ad-enterprise-security/"><div class="so-card__body"><h3>AD &amp; Enterprise</h3><p>BloodHound CE, Impacket, Certipy, PingCastle</p></div></a>
  <a class="so-card" href="tools/cloud-kubernetes-security/"><div class="so-card__body"><h3>Cloud &amp; Kubernetes</h3><p>Prowler, ScoutSuite, Trivy, Pacu, roadtx</p></div></a>
  <a class="so-card" href="tools/security-utilities/"><div class="so-card__body"><h3>Security Utilities</h3><p>Nmap, ffuf, SQLMap, Hashcat, Hydra</p></div></a>
</div>

---

## 📚 Tool Categories

=== "By Team"

    **Red Team / Pentest**

    - [rtlab](open-source/rtlab.md) (vulnerable labs)
    - [DetectOps Toolkit](detectops-toolkit/index.md) (LOTL & offensive commands)

    **Blue Team / SOC**

    - [DetectOps](detectops/index.md) (coverage & validation)
    - [CyberGeoOps](platforms/cybergeoops.md) (threat intelligence)

    **Purple Team / Detection Engineering**

    - [DetectOps OS](detectops-os/index.md) (workstation)
    - [DetectOps Platform](open-source/detectops-platform.md) (self-hosted BAS)
    - [BreakPoint Labs](platforms/breakpoint-labs.md) (hosted labs)

    **Brand, Fraud & Trust Teams**

    - [BharatKavach](platforms/bharatkavach.md) (impersonation & scam monitoring)

    **Students**

    - [RuSecure Academy](platforms/academy.md) (training)
    - [RuSecure Books](platforms/books.md) (cyber warfare)

=== "By Phase"

    **Learn**

    - [RuSecure Academy](platforms/academy.md), [RuSecure Books](platforms/books.md), [DetectOps Toolkit](detectops-toolkit/index.md)

    **Build a Lab**

    - [DetectOps OS](detectops-os/index.md), [rtlab](open-source/rtlab.md), [BreakPoint Labs](platforms/breakpoint-labs.md)

    **Simulate**

    - [DetectOps Platform](open-source/detectops-platform.md), [Attack Simulation tools](tools/attack-simulation/index.md)

    **Detect & Validate**

    - [DetectOps](detectops/index.md), [Multi-SIEM shipping](detectops/siem-shipping.md)

    **Monitor**

    - [CyberGeoOps](platforms/cybergeoops.md), [BharatKavach](platforms/bharatkavach.md)

=== "By Language"

    **JavaScript**

    - [rtlab](open-source/rtlab.md)

    **TypeScript**

    - [DetectOps Platform](open-source/detectops-platform.md)

    **Shell (Debian live-build)**

    - [DetectOps OS](detectops-os/index.md)

---

## 🎓 Resources & Community

<div class="so-cards so-cards--plain" markdown="0">
  <a class="so-card" href="https://github.com/offsec-ttps"><div class="so-card__body"><h3>GitHub</h3><p>Source for every RuSecure open-source tool</p></div></a>
  <a class="so-card" href="https://rusecure.in/"><div class="so-card__body"><h3>Weekly Threat Briefing</h3><p>Free CyberGeoOps report every Monday</p></div></a>
  <a class="so-card" href="getting-started/"><div class="so-card__body"><h3>Getting Started</h3><p>Boot DetectOps OS and run your first tool</p></div></a>
  <a class="so-card" href="resources/"><div class="so-card__body"><h3>Downloads</h3><p>ISO, checksums and brand assets</p></div></a>
  <a class="so-card" href="tools-suite/"><div class="so-card__body"><h3>Product Catalog</h3><p>Everything RuSecure ships, in one table</p></div></a>
  <a class="so-card" href="contact/"><div class="so-card__body"><h3>Contact Us</h3><p>contact@rusecure.in</p></div></a>
</div>

---

## ⚖️ Responsible Use

!!! warning ""
    These tools are designed for authorized security testing and detection
    engineering only. Unauthorized access to computer systems is illegal.

These tools should only be used for:

- Authorized penetration testing and red team engagements
- Detection engineering and validation in your own lab
- Security research and education
- Training and capture-the-flag exercises

**Always:**

- Obtain written authorization before testing anything you do not own
- Keep vulnerable labs isolated and time-limited
- Follow responsible disclosure practices

Read the full [Responsible Use](resources/responsible-use.md) policy.

---

<p class="so-footnote">Maintained by <a href="https://rusecure.in/">RuSecure</a> · Know the Attack Before You Face It.</p>
