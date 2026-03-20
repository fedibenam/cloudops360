# CloudOps360 🚀
[![CI](https://img.shields.io/badge/CI-GitLab-orange?logo=gitlab)](#cicd-pipeline)
[![Kubernetes](https://img.shields.io/badge/Kubernetes-Orchestrated-326CE5?logo=kubernetes&logoColor=white)](#architecture)
[![GitOps](https://img.shields.io/badge/GitOps-ArgoCD-EF7B4D)](#gitops-deployment-flow)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

CloudOps360 is an enterprise-style cloud-native project that demonstrates:
- microservices design,
- CI/CD automation,
- GitOps deployment,
- Kubernetes operations,
- security scanning,
- observability (metrics/logs/traces),
- real incident troubleshooting.

---

## Table of Contents
- [1) Project Summary](#1-project-summary)
- [2) What Was Built](#2-what-was-built)
- [3) Architecture](#3-architecture)
- [4) Repository Structure](#4-repository-structure)
- [5) CI/CD Pipeline](#5-cicd-pipeline)
- [6) GitOps Deployment Flow](#6-gitops-deployment-flow)
- [7) Environments & Release Strategy](#7-environments--release-strategy)
- [8) Observability Stack](#8-observability-stack)
- [9) Security & Quality Controls](#9-security--quality-controls)
- [10) Technical Problems Solved](#10-technical-problems-solved)
- [11) Local Setup](#11-local-setup)
- [12) Runbook / Operations Commands](#12-runbook--operations-commands)
- [13) Showcase Guide (Recruiter Demo)](#13-showcase-guide-recruiter-demo)
- [14) Outcomes](#14-outcomes)
- [15) Roadmap](#15-roadmap)
- [16) Author](#16-author)

---

## 1) Project Summary

CloudOps360 is a full delivery platform for a multi-service application running on Kubernetes with production-like DevOps patterns.

### Main objectives
1. Build and package multiple services independently.
2. Automate build/scan/deploy in CI.
3. Use GitOps so cluster state follows Git state.
4. Make runtime observable and debuggable.
5. Handle real failures (pipeline errors, image pull failures, config conflicts).

---

## 2) What Was Built

### Application services
- **auth-service** (Node.js)
- **task-service** (Node.js)
- **notification-service** (Node.js)
- **frontend** (Node.js)
- **postgres** (stateful dependency)

### Platform services
- **GitLab CI/CD**: lint/test/build/scan/update/deploy
- **Helm**: app packaging and values per environment
- **ArgoCD**: GitOps sync and reconciliation
- **Prometheus/Grafana**: metrics and dashboards
- **Loki/Promtail**: centralized logs
- **Jaeger**: distributed tracing

### Infrastructure pattern
- Branch-driven environments:
  - `dev` → development
  - `staging` → pre-prod validation
  - `main` → production flow

---

## 3) Architecture

> Add a diagram image for strongest portfolio impact.

![CloudOps360 Architecture](docs/architecture/architecture.png)

### Logical flow
1. Developer pushes code.
2. GitLab runs CI pipeline.
3. Images are built and pushed to registry.
4. Helm values are updated with commit SHA tags.
5. ArgoCD syncs desired state.
6. Kubernetes rolls out new pods.
7. Monitoring/logging/tracing validates behavior.

---

## 4) Repository Structure

```text
cloudops360/
├─ backend/
│  ├─ auth-service/
│  ├─ task-service/
│  └─ notification-service/
├─ frontend/
├─ helm/
│  └─ cloudops360/
│     ├─ values-dev.yaml
│     ├─ values-staging.yaml
│     └─ values-prod.yaml
├─ .gitlab-ci.yml
└─ README.md
```

---

## 5) CI/CD Pipeline

Pipeline stages:

### Stage: lint
- Helm lint across values files.
- Dockerfile lint (Hadolint).

### Stage: test
- Service-level Node tests.

### Stage: build
- Docker image build per service.
- Dual tagging strategy:
  - immutable: `CI_COMMIT_SHORT_SHA`
  - mutable convenience: `CI_COMMIT_BRANCH`
- Push to Docker Hub.
- Artifacts produced as needed.

### Stage: scan
- Trivy scans built images for `HIGH/CRITICAL`.

### Stage: update
- Automatically updates environment values file:
  - `values-dev.yaml`
  - `values-staging.yaml`
  - `values-prod.yaml`
- Commits updated `tag` back to branch.

### Stage: deploy
- Triggers ArgoCD sync API.
- Structured per environment (`deploy:dev`, `deploy:staging`, `deploy:prod`).
- `main` production deploy can be manual.

---

## 6) GitOps Deployment Flow

1. Push commit to branch.
2. CI builds and scans images.
3. CI updates Helm values to new commit tag.
4. Git commit in repo becomes source of truth.
5. ArgoCD reconciles cluster to that Git state.
6. Kubernetes performs rolling update.
7. Health is verified using kubectl + observability tools.

---

## 7) Environments & Release Strategy

- **dev**: fast feedback, frequent deployments.
- **staging**: validation gate.
- **main/prod**: controlled/manual trigger pattern.

### Image/tag strategy
- immutable SHA tags for traceability,
- branch tags for convenience,
- Helm values map each environment to target tag.

---

## 8) Observability Stack

### Metrics
- Prometheus scrapes cluster/app metrics.
- Grafana dashboards visualize latency, health, resource usage.

### Logs
- Promtail ships logs.
- Loki stores and indexes logs.

### Traces
- Jaeger captures end-to-end request traces.

This gives triage capability across:
- infrastructure,
- service runtime,
- request path.

---

## 9) Security & Quality Controls

- **Hadolint** for Dockerfile hygiene.
- **Trivy** for image vulnerability checks.
- CI branch rules and environment gating.
- GitOps model for auditable deploy history.

---

## 10) Technical Problems Solved

This project includes real troubleshooting work, not only happy-path setup.

### A) CI entrypoint command failures
Observed:
- `unknown command "sh"` for tool images (`helm`, `trivy`),
- `git: 'sh' is not a git command`.

Fix:
- Set explicit CI image entrypoint override:
  - `entrypoint: [""]`.

### B) YAML schema and script parsing issues
Observed:
- `.gitlab-ci.yml` script validation failures due to quoting/special chars.

Fix:
- Strict command quoting and safer script formatting.

### C) Native dependency portability (`bcrypt`)
Observed:
- architecture/runtime incompatibility with native module.

Fix:
- switched to `bcryptjs` (pure JS) in auth-service path to remove native compile dependency in runtime.

### D) Registry pull/network instability
Observed in Kubernetes events:
- `ErrImagePull`,
- `unexpected EOF`,
- `TLS handshake timeout`.

Fix:
- rollout discipline, retries, and environment pull-policy strategy for local development conditions.

### E) Grafana CrashLoop root cause analysis
Observed:
- Grafana pod CrashLoopBackOff.
- Logs showed datasource provisioning error:
  - “Only one datasource per organization can be marked as default”.

Fix:
- ensure only one datasource has `isDefault: true` in provisioning config.

---

## 11) Local Setup

### Prerequisites
- Docker Desktop
- kubectl
- Helm
- Node.js 18+
- Git
- access to GitLab project + Docker Hub repository
- ArgoCD access (optional but recommended)

### Clone
```powershell
git clone https://gitlab.com/fedibenhamchesd-group/cloudops360.git
cd cloudops360
git checkout dev
```

---

## 12) Runbook / Operations Commands

### Deployment status
```powershell
kubectl get pods -n cloudops-dev -o wide
kubectl get deploy -n cloudops-dev
kubectl rollout status deployment/auth-service -n cloudops-dev
kubectl rollout status deployment/task-service -n cloudops-dev
kubectl rollout status deployment/notification-service -n cloudops-dev
kubectl rollout status deployment/frontend -n cloudops-dev
```

### Incident triage
```powershell
kubectl get events -n cloudops-dev --sort-by=.lastTimestamp
kubectl describe pod <pod-name> -n cloudops-dev
kubectl logs <pod-name> -n cloudops-dev --previous
```

### Grafana triage
```powershell
kubectl get pods -n cloudops-dev | findstr grafana
kubectl logs -n cloudops-dev <grafana-pod-name> --previous
kubectl get configmap -A -l grafana_datasource=1
```

-

## 14) Outcomes

- End-to-end CI/CD + GitOps workflow implemented.
- Automated, traceable releases with commit-based tags.
- Security scan integrated in delivery flow.
- Full observability stack operational.
- Demonstrated production-style troubleshooting and recovery process.

---

## 15) Roadmap

- Add integration/E2E tests.
- Add SAST + secret scanning.
- Add progressive delivery (canary/blue-green).
- Add policy-as-code (OPA/Gatekeeper).
- Add performance/load test dashboard integration.

---

## 16) Author

**Fedi Ben Hamouda**  
Cloud/DevOps Engineer

