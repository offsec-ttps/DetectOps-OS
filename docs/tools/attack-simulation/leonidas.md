# Leonidas

<span class="cat-badge" style="background:#D9724C">redcloudos</span> <span class="new-badge">NEW</span>

Automated cloud attack simulation with matching detection use cases, deployed as an AWS Lambda pipeline — or run locally as a Flask API for development.

![Leonidas screenshot](../../assets/screenshots/012-leonidas.png)

## Location

`/opt/detectops/attack-simulation/redcloudos/leonidas`

## How to run

```bash
source poetry-venv/bin/activate    # poetry pre-installed here at ISO build time
cd generator
poetry install
poetry run ./generator.py generate-aws-api    # and/or generate-kube-api
cd ../output/leonidas
poetry install
poetry run python leonidas.py      # API now listening on http://127.0.0.1:5000
```

!!! note
    uses whichever AWS credentials are the default profile in `~/.aws/config` and whichever Kubernetes credentials are in the default Kubeconfig, unless overridden per-request. See [detectioninthe.cloud/leonidas-documentation/deploying-leonidas](https://detectioninthe.cloud/leonidas-documentation/deploying-leonidas/).


!!! warning "Manual step required"
    the full AWS Lambda deploy (SAM/CloudFormation) is a separate path — read BUILD-README.txt first


## Reference

[https://github.com/ReversecLabs/leonidas](https://github.com/ReversecLabs/leonidas)

---

*Part of the **Attack Simulation** toolset in DetectOps.*
