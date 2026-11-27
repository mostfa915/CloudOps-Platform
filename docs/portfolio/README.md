# CloudOps Platform
## Full Stack Cloud & DevOps Engineering Portfolio

CloudOps Platform is an end-to-end application and DevOps
engineering project designed to demonstrate application
containerization, Kubernetes orchestration, GitOps,
DevSecOps, observability and performance testing.

## Project objectives

- Develop and deploy a full-stack application.
- Containerize application components.
- Automate CI workflows.
- Orchestrate services with Kubernetes.
- Implement GitOps deployment with Argo CD.
- Integrate security scanning.
- Manage secrets with HashiCorp Vault.
- Monitor metrics and application logs.
- Implement distributed tracing.
- Measure application performance with k6.

## Technology stack

| Domain | Technologies |
|---|---|
| Backend | Python, FastAPI |
| Frontend | Angular |
| Database | PostgreSQL |
| Containers | Docker, Docker Compose |
| CI | GitHub Actions |
| Kubernetes | Kubernetes, Kind |
| Packaging | Helm |
| GitOps | Argo CD |
| Security | Trivy, HashiCorp Vault |
| Monitoring | Prometheus, Grafana |
| Logging | Loki, Grafana Alloy |
| Tracing | OpenTelemetry, Jaeger |
| Performance | Grafana k6 |
| Infrastructure | Terraform, Ansible (planned / to be validated) |

## Implemented capabilities

### Application
- FastAPI backend.
- Angular frontend.
- PostgreSQL database.
- Containerized application services.

### CI/CD and Kubernetes
- GitHub Actions workflows.
- Docker image builds.
- Kubernetes deployments.
- Helm chart packaging.
- Argo CD GitOps application deployment.

### DevSecOps
- Trivy security scanning.
- HashiCorp Vault deployment and secret-management environment.

### Observability
- Prometheus metrics.
- Grafana dashboards.
- Loki log aggregation.
- Grafana Alloy log collection.
- OpenTelemetry distributed tracing.
- Jaeger trace visualization.

### Performance testing
- k6 smoke testing.
- k6 progressive load testing.
- HTTP response-time checks.
- Error-rate thresholds.

## Performance test results

Recorded during the k6 test session on the backend `/health` endpoint:

| Metric | Result |
|---|---:|
| Maximum virtual users | 5 |
| HTTP requests | 145 |
| HTTP failure rate | 0% |
| Average request duration | 3.26 ms |
| Maximum request duration | 35.08 ms |
| 95th percentile | 6.39 ms |
| Checks passed | 290/290 |

These results describe the tested health endpoint and
the tested environment. They are not a production capacity benchmark.

## Repository structure

```text
CloudOps-Platform/
├── backend/
├── frontend/
├── docker/
├── .github/
├── k8s/
├── helm/
├── argocd/
├── gitops/
├── security/
├── monitoring/
├── k6/
├── terraform/
├── ansible/
├── tests/
└── docs/
    └── portfolio/
```

## Deployment environment

The current development environment uses:

- GitHub Codespaces
- Docker
- Kind Kubernetes cluster
- Kubernetes namespace: cloudops-dev
- Monitoring namespace: monitoring
- Argo CD namespace: argocd
- Vault namespace: vault

## Demonstration

See:
- [Architecture](architecture.md)
- [Demo scenario](demo.md)
- [CV summary](cv-summary.md)

## Project status

Phases 1 to 14 have been implemented and tested in the
current project workflow.

Terraform and Ansible infrastructure automation, together
with final end-to-end validation, must be verified before
being presented as completed capabilities.

## Author

Cloud & DevOps Engineering Portfolio

GitHub repository:
https://github.com/mostfa915/CloudOps-Platform
