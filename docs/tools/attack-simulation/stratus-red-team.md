# Stratus Red Team

<span class="cat-badge" style="background:#D9724C">binary</span>

DataDog's granular attack-technique emulation for AWS/Azure/GCP/K8s.

![Stratus Red Team screenshot](../../assets/screenshots/009-stratus-red-team.png)

## Location

`/usr/local/bin/stratus`

## How to run

```bash
stratus list                                              # browse available techniques
stratus warmup aws.credential-access.ec2-get-password-data    # set up prerequisite infra
stratus detonate aws.credential-access.ec2-get-password-data  # execute the technique
stratus cleanup aws.credential-access.ec2-get-password-data   # tear down what warmup/detonate created
```

!!! warning "Manual step required"
    calls real cloud provider APIs — nothing is bundled. Configure credentials for whichever provider a technique targets first (`aws configure` / `az login` / `gcloud auth login`) — a cloud account with the target service enabled is a hard prerequisite, not optional.


## Reference

[https://github.com/DataDog/stratus-red-team](https://github.com/DataDog/stratus-red-team)

---

*Part of the **Attack Simulation** toolset in DetectOps.*
