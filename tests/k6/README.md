# Phase 14 - Performance Testing with k6

## Objective

Measure the response time and HTTP reliability of the
CloudOps Platform backend using Grafana k6.

## Test environment

- Kubernetes: Kind
- Namespace: cloudops-dev
- Backend: FastAPI
- Endpoint: /health
- Test runner: Grafana k6

## Smoke test

File: smoke.js

- 1 virtual user
- 5 iterations
- HTTP status must be 200
- 95th percentile response time below 1500 ms

## Load test

File: load.js

Stages:
- 1 virtual user for 15 seconds
- 3 virtual users for 20 seconds
- 5 virtual users for 20 seconds
- Ramp down for 10 seconds

Thresholds:
- HTTP failures below 5%
- 95th percentile response time below 1500 ms

## Execution

Tests run as Kubernetes Jobs in the cloudops-dev namespace.

## Important

These tests target the backend health endpoint.
They do not represent the maximum capacity of the
entire application or a production stress test.
