# PurpleSharp

<span class="cat-badge" style="background:#D9724C">.net src</span>

C#/PowerShell adversary simulation for Windows Active Directory environments — runs on the Windows target, not this host.

![PurpleSharp screenshot](../../assets/screenshots/007-purplesharp.png)

## Location

`/opt/detectops/attack-simulation/purplesharp`

## How to run

```bash
PurpleSharp.exe                       # embedded default playbook (~47 ATT&CK techniques)
PurpleSharp.exe /t T1003,T1082        # run only specific ATT&CK technique IDs
PurpleSharp.exe /pb playbook.json     # run a custom JSON playbook
```

!!! warning "Manual step required"
    targets classic .NET Framework 4.5 (COM reference, Windows API calls) — this is NOT an SDK-style project, so the system-wide `dotnet` CLI cannot build it. Either download the prebuilt release binary (`github.com/mvelazc0/PurpleSharp/releases`) or build from source on a Windows host with Visual Studio 2019/2020 — see BUILD-README.txt.


## Reference

[https://github.com/mvelazc0/PurpleSharp](https://github.com/mvelazc0/PurpleSharp)

---

*Part of the **Attack Simulation** toolset in DetectOps.*
