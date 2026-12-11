# Invoke-AtomicRedTeam

<span class="cat-badge" style="background:#D9724C">module</span>

The PowerShell runner for Atomic Red Team. Auto-imported in every pwsh session.

![Invoke-AtomicRedTeam screenshot](../../assets/screenshots/005-invoke-atomicredteam.png)

## Location

`/opt/detectops/invoke-atomicredteam`

## How to run

```bash
Import-Module Invoke-AtomicRedTeam   # already auto-imported by the profile — shown for clarity
Invoke-AtomicTest T1082
```

!!! note
    loaded by `~/.config/powershell/Microsoft.PowerShell_profile.ps1` — nothing to activate manually


!!! warning "Manual step required"
    this pwsh runs on the Linux DetectOps host. To drive Atomic tests against a remote Windows target, enable PowerShell Remoting there first (`Enable-PSRemoting -Force`, then `Set-Item WSMan:\localhost\Client\TrustedHosts -Value "*" -Force` if it isn't domain-joined), then from here: `$cred = Get-Credential; $session = New-PSSession -ComputerName WINDOWS_IP -Credential $cred -Authentication Negotiate; Invoke-AtomicTest T1059.001 -Session $session` — this ensures the test executes inside the Windows environment so its telemetry actually triggers, instead of running (and mostly no-opping) locally on Linux.


## Reference

[https://github.com/redcanaryco/invoke-atomicredteam](https://github.com/redcanaryco/invoke-atomicredteam)

---

*Part of the **Attack Simulation** toolset in DetectOps.*
