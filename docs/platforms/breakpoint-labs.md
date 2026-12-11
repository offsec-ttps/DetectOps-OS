---
icon: material/server
title: BreakPoint Labs — Vulnerable Labs on Demand
---

# BreakPoint Labs

<span class="status-badge status-badge--live">Cyber Range · Free during launch</span>

**Launch a vulnerable lab in minutes. Destroy it when you're done.** BreakPoint
Labs is RuSecure's hosted cyber range for red teams, students and detection
engineers. Pick a lab from the catalog, choose where it runs, and get an isolated
VM with its address, ports and logins.

<div class="rs-glance" markdown="0">
  <ul class="card-meta">
    <li><b>Website</b><a href="https://labs.rusecure.in/">labs.rusecure.in</a></li>
    <li><b>Category</b>On-demand vulnerable lab environments</li>
    <li><b>Engine</b><a href="../../open-source/rtlab/">rtlab</a> (open source, MIT)</li>
    <li><b>Price</b>Free during the initial launch</li>
  </ul>
</div>

[Launch a lab :material-arrow-right:](https://labs.rusecure.in/){ .md-button .md-button--primary }

---

## How it works

1. **Pick a lab** from the catalog (for example OWASP Juice Shop, DVWA, or a full
   Windows domain with Splunk Attack Range).
2. **Readiness check** confirms memory, disk and quota before anything is deployed.
3. **Deploy.** Each lab gets its own VM on a private subnet with no route in from outside.
4. **Use it.** The lab page shows the address, ports and credentials.
5. **Tear down.** A timer destroys the lab automatically, or destroy it yourself.

## Features

| Feature | Detail |
| --- | --- |
| **Isolated VM per deployment** | Its own private subnet, no inbound route |
| **Automatic teardown** | TTL timer plus manual destroy |
| **Encrypted credentials** | Lab logins are stored encrypted; every view is recorded |
| **Audit log** | Deployments, invites and account changes |
| **Organizations** | Separate orgs, with read-only viewer access |
| **Runners** | Labs run on hosts you enroll with `rtlab agent` |

## Where labs run

| Target | Status |
| --- | --- |
| Local host (via an enrolled runner) | Available |
| Your VPS | Planned for the next phase |
| AWS · Azure · Google Cloud | Planned; some cloud labs are plan-only and need your own credentials |

## Connect a runner

Labs are deployed by a runner on a host you control. Install `rtlab` and enroll it
with the one-time code from the **Runners** page:

```bash
curl -fsSL https://labs.rusecure.in/install.sh | sh
rtlab agent enroll --url https://labs.rusecure.in --code <one-time-code> --name lab-host
rtlab agent run
```

The runner only connects out over HTTPS and never opens a port. See
[rtlab](../open-source/rtlab.md) for the full CLI.

!!! warning "Intentionally vulnerable"
    These labs are deliberately exploitable. Run them only on infrastructure you
    own or are authorized to use.
