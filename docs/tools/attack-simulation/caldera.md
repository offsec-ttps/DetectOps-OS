# CALDERA

<span class="cat-badge" style="background:#D9724C">C2 / BAS</span>

MITRE's automated adversary emulation platform. Full offline pip cache, so it never needs the internet.

![CALDERA screenshot](../../assets/screenshots/001-caldera.png)

## Location

`/opt/detectops/caldera`

## How to run

```bash
cd /opt/detectops/caldera && source venv/bin/activate
python3 server.py --insecure   # or: start-caldera, or menu → 1
```

!!! note
    browse to `http://<vm-ip>:8888` — red/blue credentials print to the console on first start


!!! note
    the VueJS magma UI is already built at ISO-build time (`plugins/magma/dist/`) — add `--build` back to the command above only if you modify plugins/UI source and need to rebuild it


## Reference

[https://github.com/apache/caldera](https://github.com/apache/caldera)

---

*Part of the **Attack Simulation** toolset in DetectOps.*
