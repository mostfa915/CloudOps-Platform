# CloudOps Platform - Technical Demo

## Objective

Demonstrate the application, Kubernetes deployment,
GitOps workflow, observability and performance testing.

## Step 1 - Check Kubernetes

```bash
kubectl get nodes
kubectl get pods -n cloudops-dev
kubectl get svc -n cloudops-dev
```

Expected:
- Kubernetes node Ready
- Backend Running
- Frontend Running
- PostgreSQL Running

## Step 2 - Open backend

Terminal 1:

```bash
kubectl port-forward -n cloudops-dev svc/backend 8000:8000
```

Open:

http://localhost:8000/docs

Health endpoint:

http://localhost:8000/health

## Step 3 - Open frontend

Terminal 2:

```bash
kubectl port-forward -n cloudops-dev svc/frontend 4200:80
```

Open:

http://localhost:4200

## Step 4 - Check GitOps

```bash
kubectl get applications -n argocd
```

Check synchronization and application health.

## Step 5 - Check monitoring

```bash
kubectl get pods -n monitoring
kubectl get svc -n monitoring
```

Open Grafana using the configured port-forward.

## Step 6 - Check distributed tracing

```bash
kubectl port-forward -n monitoring svc/jaeger 16686:16686
```

Open:

http://localhost:16686

Look for the cloudops-backend service and its HTTP traces.

## Step 7 - Check performance tests

```bash
kubectl get jobs -n cloudops-dev
kubectl logs job/k6-smoke -n cloudops-dev
kubectl logs job/k6-load -n cloudops-dev
```

Review HTTP failures, response duration and p95.

## Interview talking points

1. Why use Kubernetes instead of running containers manually?
2. What is the role of Helm?
3. How does Argo CD implement GitOps?
4. How are secrets handled?
5. What is the difference between metrics, logs and traces?
6. What does the p95 response time represent?
7. How are container vulnerabilities detected?
8. How would you improve the platform for production?

## Production limitations to discuss

The current environment is a development environment
based on Kind and GitHub Codespaces.

The k6 tests are limited to a small number of virtual users
and target the health endpoint.

Production deployment would require additional work on
high availability, resource sizing, TLS, access control,
backup, disaster recovery and external infrastructure.
