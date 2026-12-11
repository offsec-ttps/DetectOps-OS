---
icon: material/flask
title: rtlab — RedTeam Labs CLI
---

# rtlab

<span class="status-badge status-badge--oss">Open Source · MIT</span>

**Pick a vulnerable lab, get it running in seconds: isolated, host-only bound,
and auto-destroyed at TTL.** Built for detection engineers who need real attack
telemetry to write and test detections against. `rtlab` is also the engine
behind [BreakPoint Labs](../platforms/breakpoint-labs.md).

<div class="rs-glance" markdown="0">
  <ul class="card-meta">
    <li><b>Repository</b><a href="https://github.com/offsec-ttps/redteam-labs">offsec-ttps/redteam-labs</a></li>
    <li><b>License</b>MIT</li>
    <li><b>Language</b>JavaScript, Node 20+ built-ins only (zero npm dependencies)</li>
    <li><b>Lab domains</b>web · cicd · k8s · linux · ad · service-cve</li>
  </ul>
</div>

```text
$ rtlab deploy juice-shop --ttl 4h

  ⚠  OWASP Juice Shop is intentionally vulnerable.
     Run it only on an isolated lab network you are authorized to use.

▸ Deploying OWASP Juice Shop (docker · bind 10.0.1.1)
  ✓ OWASP Juice Shop is up
  web          http://10.0.1.1:3001
  id juice-shop-i8xd1h   ttl 4h (expires 4h)
```

No daemon, no account, no config file.

---

## Why it exists

Writing a detection and knowing it fires are two different jobs. To validate a
rule you need a target that actually produces the telemetry, which usually means
an afternoon of lab plumbing. `rtlab` collapses that to one command and makes the
safety properties the default.

## Safety model

| Guarantee | How |
| --- | --- |
| **Never published on `0.0.0.0`** | Every port binds to one private address (a host-only interface by preference). `--bind 0.0.0.0` is refused. |
| **Optional egress denial** | `--no-egress` attaches the lab to an `internal` Docker network with no published ports. |
| **Nothing outlives the exercise** | Default `--ttl 4h`. `rtlab reap` destroys anything past its TTL (run it from cron). |
| **Disk guard** | Refuses to deploy below 10 GB free (`RTLAB_MIN_FREE_GB`). |
| **No exploit code shipped** | Orchestrates public upstream lab projects and pins its CVE corpus. It authors no payloads. |

## Install

=== "Linux / macOS"

    ```bash
    curl -fsSL https://labs.rusecure.in/install.sh | sh
    ```

=== "Windows (PowerShell)"

    ```powershell
    irm https://labs.rusecure.in/install.ps1 | iex
    ```

=== "From source"

    ```bash
    git clone https://github.com/offsec-ttps/redteam-labs
    cd redteam-labs
    ./bin/rtlab.mjs doctor      # or: npm link, then `rtlab` anywhere
    ```

**Requirements:** Node ≥ 20. Docker + Compose for container labs; Vagrant +
VirtualBox for VM labs. `rtlab doctor` reports exactly what is missing and which
addresses you can bind to.

## Usage

```bash
# Browse
rtlab list                        # everything
rtlab list --domain web           # web · cicd · k8s · linux · ad · service-cve
rtlab search graphql
rtlab info juice-shop

# Deploy
rtlab deploy juice-shop --ttl 4h
rtlab deploy dvwa --bind 10.0.1.1 --no-egress
rtlab deploy webgoat --dry-run    # show the plan, download nothing

# Full environments (several VMs on their own network)
rtlab deploy splunk-attack-range --windows 1 --domain --ttl 8h

# Service-level CVE labs
rtlab services list tomcat
rtlab services deploy httpd@CVE-2021-41773

# Manage
rtlab status
rtlab logs <id> --follow
rtlab stop <id>  ·  rtlab start <id>
rtlab destroy <id>  ·  rtlab destroy --all --yes
rtlab reap                        # destroy expired labs (cron this)
```

Add `--json` to any read command for scripting.

## Labs on your own VPS

Container labs can run on a Linux server you own; `rtlab` drives its Docker over SSH.

```bash
rtlab remote check root@203.0.113.9 --ssh-key ~/.ssh/id_ed25519 --install-docker
rtlab remote vpn setup --remote root@203.0.113.9 --ssh-key ~/.ssh/id_ed25519
rtlab remote deploy --labs webgoat --remote root@203.0.113.9 --ssh-key ~/.ssh/id_ed25519 --private --ttl 8h
rtlab remote vpn add-peer alice --remote root@203.0.113.9 --ssh-key ~/.ssh/id_ed25519 --out alice.conf
```

`--private` binds labs to the WireGuard address only, so only connected peers can
reach them. Secrets are never stored: the state file keeps a key's path or the
name of the environment variable that holds a password.

## Runner agent

`rtlab agent` connects a host to the BreakPoint Labs control plane so the website
can deploy labs onto it. It only connects out over HTTPS and never opens a port.

```bash
rtlab agent enroll --url https://labs.rusecure.in --code <one-time-code> --name lab-host
rtlab agent run
rtlab agent install-service      # keep it running across reboots
```

## Where labs are stored

| Precedence | Source |
| --- | --- |
| 1 | `RTLAB_HOME` environment variable |
| 2 | `rtlab.config.json` → `{ "home": "…" }` |
| 3 | `~/.rtlab` |

Vagrant's cache (`VAGRANT_HOME`) is pinned inside the same root, because box
images are several GB.

!!! warning "Intentionally vulnerable"
    You are responsible for running these labs only on infrastructure you are
    authorized to use.
