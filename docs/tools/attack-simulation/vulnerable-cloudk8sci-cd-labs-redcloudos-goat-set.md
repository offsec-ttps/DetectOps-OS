# Vulnerable cloud/K8s/CI-CD labs (RedCloudOS "goat" set)

<span class="cat-badge" style="background:#D9724C">lab / billable</span> <span class="new-badge">NEW</span>

Hands-on practice labs you deploy and attack locally to train against, not an adversary-simulation tool — 11 intentionally-vulnerable environments cloned as editable source: AzureGoat, AWSGoat, GCPGoat, EntraGoat, CloudGoat, CloudFoxable, Kubernetes Goat, EKS Goat, TerraGoat, CI/CD Goat, GitHub Actions Goat.

![Vulnerable cloud/K8s/CI-CD labs (RedCloudOS "goat" set) screenshot](../../assets/screenshots/014-redcloudos-goats.png)

## Location

`/opt/detectops/attack-simulation/redcloudos/goats/<name>`

!!! warning "Manual step required"
    none are deployed at build time — each provisions real, billable cloud infra via its own Terraform/CloudFormation script using your own credentials, EXCEPT Kubernetes Goat and CI/CD Goat which run fully locally via `docker-compose` at zero cloud cost. Both prerequisites (`terraform`, `docker.io`/`docker-compose`) are already installed system-wide on this ISO — nothing extra to install. Always run each goat's own teardown step when done. See goats/README.txt


## Reference

[https://github.com/RedCloudOS/vm-packages](https://github.com/RedCloudOS/vm-packages)

---

*Part of the **Attack Simulation** toolset in DetectOps.*
