# powershell-yaml

<span class="cat-badge" style="background:#D9724C">module</span>

YAML parser module Invoke-AtomicRedTeam depends on to read atomic test definitions.

![powershell-yaml screenshot](../../assets/screenshots/006-powershell-yaml.png)

## Location

`/opt/detectops/powershell-yaml`

## How to run

```bash
ConvertTo-Yaml @{"hello"="world"; "anArray"=@(1,2,3)}
ConvertFrom-Yaml "hello: world`nanArray:`n- 1`n- 2`n- 3"
```

!!! note
    dependency only — auto-imported, never called directly by test authors. No separate build/install step: it ships prebuilt YamlDotNet assemblies in its own `lib/` folder, nothing to compile.


## Reference

[https://github.com/cloudbase/powershell-yaml](https://github.com/cloudbase/powershell-yaml)

---

*Part of the **Attack Simulation** toolset in DetectOps.*
