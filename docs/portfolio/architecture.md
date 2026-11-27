# CloudOps Platform - Technical Architecture

## 1. Application architecture

The platform is composed of three main application services:

- Angular frontend
- FastAPI backend
- PostgreSQL database

The frontend communicates with the backend through HTTP APIs.
The backend uses PostgreSQL for persistence.

## 2. Containerization

Docker is used to package application components.

Docker Compose provides a local multi-container development
environment.

Kubernetes is used to deploy and manage application workloads.

## 3. Kubernetes architecture

Development cluster: Kind

Namespaces:

- cloudops-dev: application workloads
- monitoring: observability components
- argocd: GitOps controller
- vault: secrets-management environment

Application services:

- frontend
- backend
- postgres

## 4. Deployment and GitOps

GitHub stores the source code and deployment configuration.

GitHub Actions automates CI workflows.

Helm packages Kubernetes application resources.

Argo CD monitors the Git repository and synchronizes
the application deployment with the declared configuration.

## 5. Security

Trivy is used for vulnerability scanning.

HashiCorp Vault is deployed as the secrets-management
component of the platform.

Secrets must not be committed to Git.

## 6. Observability

Metrics:
- Prometheus
- Grafana

Logs:
- Grafana Alloy
- Loki

Distributed tracing:
- OpenTelemetry
- Jaeger

These components provide complementary visibility into
application behavior and infrastructure operations.

## 7. Performance testing

Grafana k6 executes smoke and load tests.

The current tests target the backend health endpoint.

The load test progressively increases virtual users
from 1 to 5 and then scales down.

## 8. Infrastructure automation

Terraform and Ansible are part of the final infrastructure
automation scope.

Their implementation and validation must be completed
before claiming full infrastructure provisioning and
configuration automation.
