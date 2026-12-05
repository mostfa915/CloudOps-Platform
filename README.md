# CloudOps Platform

A full-stack DevOps and Cloud Engineering portfolio project.

## Overview

CloudOps Platform is designed to demonstrate modern DevOps practices, backend development, automation, security and monitoring.

The platform combines a FastAPI backend, an Angular frontend and a PostgreSQL database. It includes a local Kubernetes environment with Kind, Helm deployments, Argo CD GitOps, security scanning and observability.

## Current Features

- FastAPI REST API
- User registration and authentication
- JWT access tokens
- Password hashing with Argon2
- PostgreSQL database integration
- SQLAlchemy ORM
- Angular frontend served with Nginx
- Local Kubernetes deployment with Kind
- Automated tests with Pytest
- Code quality checks with Ruff
- Local PostgreSQL deployment with Docker Compose

## Technology Stack

| Area | Technologies |
|---|---|
| Backend | Python, FastAPI |
| Frontend | Angular, TypeScript, Nginx |
| Database | PostgreSQL, SQLAlchemy |
| Authentication | JWT, Argon2 |
| Containers | Docker, Docker Compose |
| Testing | Pytest, HTTPX |
| Code Quality | Ruff |

## DevOps & Cloud Capabilities

| Area | Technologies |
|---|---|
| CI/CD | GitHub Actions |
| Orchestration | Kubernetes, Kind |
| Package Management | Helm |
| GitOps | Argo CD |
| Security | Trivy, HashiCorp Vault |
| Monitoring | Prometheus, Grafana |
| Logging | Loki, Grafana Alloy |
| Observability | OpenTelemetry |
| Performance Testing | k6 |
| Infrastructure as Code | Terraform, Ansible |

## Project Structure

- backend/ : FastAPI application and tests
- frontend/ : Angular application
- docker/ : Docker configuration
- k8s/ : Kubernetes manifests
- helm/ : Helm charts
- argocd/ : GitOps configuration
- terraform/ : Infrastructure as Code
- ansible/ : Configuration management
- security/ : Security tools
- monitoring/ : Monitoring and observability
- tests/ : Performance tests
- .github/ : CI/CD workflows

## Getting Started

### Prerequisites

- Python 3.12+
- Docker
- Docker Compose
- Git

### 1. Clone the repository

    git clone https://github.com/mostfa915/CloudOps-Platform.git
    cd CloudOps-Platform

### 2. Configure PostgreSQL

Create a root .env file with:

    POSTGRES_USER=cloudops
    POSTGRES_PASSWORD=cloudops_password
    POSTGRES_DB=cloudops_db

Start PostgreSQL:

    docker compose up -d

### 3. Configure the backend

Copy the example configuration:

    cp backend/.env.example backend/.env

Set DATABASE_URL to:

    postgresql+psycopg://cloudops:cloudops_password@localhost:5432/cloudops_db

Set SECRET_KEY to a secure random value. Never commit real secrets.

### 4. Install dependencies

    python3 -m venv backend/.venv
    source backend/.venv/bin/activate
    python -m pip install -r backend/requirements.txt

### 5. Initialize the database

    PYTHONPATH=backend python -m app.db.init_db

### 6. Start the API

    python -m uvicorn app.main:app --reload --app-dir backend --host 0.0.0.0 --port 8000

API documentation: http://localhost:8000/docs

Health check: http://localhost:8000/health

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Welcome message |
| GET | /health | Health check |
| POST | /api/auth/register | Register a user |
| POST | /api/auth/login | Authenticate and receive a JWT |
| GET | /api/auth/me | Get authenticated user profile |

## Run Automated Tests

    PYTHONPATH=backend python -m pytest backend/tests/ -v

## Run Code Quality Checks

    python -m ruff check backend/app backend/tests

## Project Status

The project includes a full-stack application and a local DevOps platform.

Implemented and documented:
- FastAPI REST API with JWT authentication and Argon2 password hashing
- PostgreSQL integration and SQLAlchemy ORM
- Angular frontend served by Nginx
- Automated backend tests with Pytest and code quality checks with Ruff
- GitHub Actions CI: backend linting, backend tests and Angular production build
- Local Kubernetes deployment with Kind
- Helm chart for application deployment
- Argo CD GitOps configuration
- Trivy filesystem scans for vulnerabilities, misconfigurations and secrets
- HashiCorp Vault lab integration
- Prometheus and Grafana monitoring
- Loki and Grafana Alloy log collection
- k6 performance testing assets
- Terraform and Ansible infrastructure automation assets

### CI and security notes

The CI workflow runs on pushes and pull requests targeting `main`.
The Trivy workflow currently uses `exit-code: '0'`: findings are reported but do not fail the workflow. This is a diagnostic configuration, not an enforced security gate.

The Kubernetes, Vault and observability environment is intended for local portfolio and laboratory demonstrations, not production deployment.

## Author

Mostfa WARRAD

GitHub: https://github.com/mostfa915

## Phase 6 - Kubernetes avec Kind

Cluster local : cloudops-cluster
Namespace : cloudops-dev

| Composant | Technologie | Service |
|---|---|---|
| Frontend | Angular / Nginx | NodePort 30080 |
| Backend | FastAPI | ClusterIP 8000 |
| Base de données | PostgreSQL 16 | ClusterIP 5432 |

### Accès
- Frontend : http://localhost:8081
- API : http://localhost:8081/docs
- Health : http://localhost:8081/health

### Vérification
```bash
kubectl get pods -n cloudops-dev
kubectl get services -n cloudops-dev
kubectl get deployments -n cloudops-dev
```

Les secrets applicatifs sont stockés dans le Secret Kubernetes `cloudops-secrets`. PostgreSQL utilise un stockage persistant local dans le nœud Kind.

## Phase 7 - Helm

Le déploiement de CloudOps est maintenant géré avec Helm.

Chart : helm/cloudops-platform
Release : cloudops
Namespace : cloudops-dev

Commandes utiles :
```bash
helm lint helm/cloudops-platform
helm upgrade --install cloudops ./helm/cloudops-platform -n cloudops-dev
helm list -n cloudops-dev
helm status cloudops -n cloudops-dev
```

## Phase 8 - Argo CD GitOps

### Objectif
Automatiser le déploiement de CloudOps Platform avec Argo CD et GitOps.

### Réalisations
- Installation d'Argo CD dans le namespace argocd.
- Connexion au dépôt GitHub privé CloudOps-Platform.
- Configuration d'une application Argo CD basée sur le Helm Chart.
- Synchronisation de la branche main.
- Activation de l'auto-sync et du self-heal.
- Configuration de prune à false pour protéger les ressources existantes.
- Déploiement ciblant le namespace cloudops-dev.

### Configuration
- Application : cloudops-platform
- Dépôt : https://github.com/mostfa915/CloudOps-Platform.git
- Branche : main
- Chemin Helm : helm/cloudops-platform
- Namespace Argo CD : argocd
- Namespace cible : cloudops-dev

### Vérifications
- Argo CD : Synced
- Application : Healthy
- Backend, Frontend et PostgreSQL : Running
- Frontend : HTTP 200
- Backend Health : healthy
- API Docs : HTTP 200

### Sécurité
Accès au dépôt privé via un token GitHub dédié en lecture seule, stocké dans un Secret Kubernetes. Ne jamais versionner ce secret.

## Phase 9 - Trivy DevSecOps

### Objectif
Intégrer l'analyse de sécurité dans le cycle de développement CloudOps Platform.

### Réalisations
- Installation de Trivy.
- Analyse du système de fichiers du projet.
- Détection des vulnérabilités des dépendances.
- Détection des mauvaises configurations.
- Recherche de secrets exposés.
- Analyse des images Docker Backend, Frontend et PostgreSQL lorsqu'elles sont disponibles localement.
- Création d'un workflow GitHub Actions dédié à la sécurité.

### GitHub Actions
Workflow : .github/workflows/security.yml

Déclenchement :
- Push sur main.
- Pull Request vers main.

Scanners :
- vuln
- misconfig
- secret

Sévérités surveillées :
- HIGH
- CRITICAL

Note : le premier scan est configuré en mode diagnostic avec exit-code 0. Les résultats doivent être analysés et les vulnérabilités corrigées avant de rendre le contrôle bloquant.

## Phase 10 - HashiCorp Vault

### Objectif
Centraliser et sécuriser les secrets de l'application CloudOps Platform.

### Installation
- Déploiement de HashiCorp Vault dans Kubernetes.
- Installation via le chart Helm officiel HashiCorp.
- Namespace Kubernetes : vault.
- Interface Vault accessible localement sur le port 8200.

### Configuration
- Mode dev pour environnement de laboratoire.
- Activation du moteur KV version 2.
- Création du chemin cloudops/backend.
- Stockage de secrets de démonstration :
  - database_password
  - jwt_secret
  - environment
  - application

### Sécurité
- Token racine conservé localement dans .vault-root-token.
- Fichier exclu du dépôt Git avec .gitignore.
- Aucune valeur sensible de démonstration affichée dans les logs.

### Important
Le mode dev est réservé à l'apprentissage : stockage en mémoire,
pas de haute disponibilité ni de persistance garantie.
Ne pas utiliser cette configuration en production.

## Phase 11 - Prometheus et Grafana

### Objectif
Déployer une solution de monitoring Kubernetes.

### Technologies
- Prometheus : collecte des métriques.
- Grafana : visualisation et dashboards.
- Alertmanager : gestion des alertes.
- Node Exporter : métriques des nœuds.
- Kube State Metrics : état des ressources Kubernetes.
- Prometheus Operator : gestion du monitoring.

### Installation
- Helm chart : kube-prometheus-stack.
- Namespace : monitoring.
- Release : monitoring.

### Accès local
- Prometheus : http://localhost:9090
- Grafana : http://localhost:3000
- Identifiant Grafana : admin.
- Mot de passe : fichier local .grafana-admin-password.

### Vérifications
- Pods Kubernetes : Running.
- Prometheus : Healthy.
- Grafana API : database ok.

### Sécurité
Le mot de passe Grafana est exclu du dépôt Git.
Ne jamais publier les secrets.

## Phase 12 - Centralisation des logs avec Loki et Grafana Alloy

### Objectif
Centraliser les logs des workloads Kubernetes et les consulter depuis Grafana.

### Technologies
- Loki : stockage et interrogation des logs.
- Grafana Alloy : collecte et transfert des logs Kubernetes.
- Grafana : visualisation des logs via une source de données Loki.

### Installation
- Loki déployé avec Helm dans le namespace monitoring.
- Grafana Alloy déployé en DaemonSet dans le namespace monitoring.
- Découverte automatique des pods Kubernetes.
- Transmission des logs vers Loki via son endpoint HTTP.

### Configuration
- Collecte des logs des pods Kubernetes avec Alloy.
- Configuration de Loki comme destination des logs.
- Ajout de Loki comme datasource Grafana via ConfigMap.

### Vérifications
- Pods Loki et Alloy : Running.
- Réception des logs confirmée par les réponses HTTP 204 de Loki.
- Requête Loki `/loki/api/v1/query_range` exécutée avec succès.
- Logs du pod `loki-canary` retrouvés dans les résultats de recherche.

### Architecture
Kubernetes Pods -> Grafana Alloy -> Loki -> Grafana

