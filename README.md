# CloudOps360 🚀
[![CI](https://img.shields.io/badge/CI-GitLab-orange?logo=gitlab)](#5-cicd-pipeline)
[![Kubernetes](https://img.shields.io/badge/Kubernetes-Orchestrated-326CE5?logo=kubernetes&logoColor=white)](#3-architecture)
[![GitOps](https://img.shields.io/badge/GitOps-ArgoCD-EF7B4D)](#6-gitops-deployment-flow)
[![Observability](https://img.shields.io/badge/Observability-Full%20Stack-blue)](#8-observability-stack)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

**Enterprise-grade cloud-native microservices platform with complete CI/CD, GitOps, Kubernetes orchestration, and observability.**

A production-ready delivery system demonstrating:
- Multi-service microservices architecture
- Automated build → scan → deploy pipeline
- GitHub-like GitOps reconciliation
- Environment-based release strategy (dev/staging/prod)
- Comprehensive observability (metrics + logs + traces)
- Real-world incident diagnosis and recovery

---

## Table of Contents
1. [Executive Summary](#1-executive-summary)
2. [What This Project Demonstrates](#2-what-this-project-demonstrates)
3. [Architecture](#3-architecture)
4. [Technology Stack](#4-technology-stack)
5. [CI/CD Pipeline](#5-cicd-pipeline)
6. [GitOps Deployment Flow](#6-gitops-deployment-flow)
7. [Services & Components](#7-services--components)
8. [Observability Stack](#8-observability-stack)
9. [Repository Structure](#9-repository-structure)
10. [Security & Quality](#10-security--quality)
11. [Real Problems Solved](#11-real-problems-solved)
12. [Getting Started](#12-getting-started)
13. [Operations Runbook](#13-operations-runbook)
14. [Demo & Recruiter Showcase](#14-demo--recruiter-showcase)
15. [Project Outcomes & Metrics](#15-project-outcomes--metrics)
16. [Key Learnings](#16-key-learnings)
17. [Roadmap](#17-roadmap)
18. [Author](#18-author)

---

## 1) Executive Summary

**CloudOps360** is a complete end-to-end software delivery platform built to showcase professional DevOps/SRE engineering:

- **4 microservices** + **1 database** running on **Kubernetes**
- **GitLab CI/CD** pipeline with 6 automated stages
- **Helm-based** release management across **3 environments**
- **ArgoCD** for GitOps reconciliation
- **Prometheus + Grafana** for metrics
- **Loki + Promtail** for centralized logging
- **Jaeger** for distributed tracing
- **Docker Hub** as image registry

This is not a toy project — it includes real production concerns: security scanning, environment gating, observability integration, and troubleshooting of actual runtime failures.

---

## 2) What This Project Demonstrates

### Core Engineering Competencies
✅ **Microservices decomposition** — independent Node.js services with clear boundaries  
✅ **Containerization** — Docker images optimized for production  
✅ **CI/CD automation** — GitLab pipeline with lint/test/build/scan/update/deploy  
✅ **Infrastructure as Code** — Helm charts for declarative Kubernetes deployments  
✅ **GitOps principles** — Git as source of truth, ArgoCD keeps cluster in sync  
✅ **Release management** — immutable image tags, environment-specific values  
✅ **Security in CI** — Hadolint + Trivy scanning integrated in pipeline  
✅ **Observability & monitoring** — metrics dashboard, centralized logs, request tracing  
✅ **Kubernetes operations** — pod management, rollouts, health checks, scaling  
✅ **Incident troubleshooting** — diagnosed and fixed real runtime issues (CrashLoops, image pulls, provisioning errors)

### Typical recruiter keywords covered
- cloud-native architecture
- containerization + orchestration
- CI/CD automation
- GitOps (declarative infrastructure)
- Kubernetes (K8s)
- Helm
- Docker
- microservices
- observability/monitoring (metrics/logs/traces)
- Git-driven deployments
- DevOps best practices

---

## 3) Architecture

### High-level diagram
```
          Git (Source of Truth)
              ↓
        GitLab CI Pipeline
              ↓
    [Lint] → [Test] → [Build] → [Scan] → [Update] → [Deploy]
              ↓                                          ↓
        Docker Hub (Images)                        ArgoCD Sync
              ↓                                          ↓
                    Kubernetes Cluster
                    ├─ auth-service (replicas)
                    ├─ task-service (replicas)
                    ├─ notification-service (replicas)
                    ├─ frontend (replicas)
                    ├─ postgres (stateful)
                    └─ observability stack
                          ├─ Prometheus
                          ├─ Grafana
                          ├─ Loki
                          └─ Jaeger
```

### Deployment topology
- **Kubernetes cluster** (Kind local)
- **3 worker nodes** for service distribution
- **namespaced isolation**: core apps in `cloudops-dev`
- **StatefulSet** for postgres (persistent data)
- **Deployments** for stateless services (auto-scaling ready)
- **Services** for internal DNS + load balancing
- **Ingress** for external HTTP routing
- **PersistentVolumes** for postgres data persistence

---

## 4) Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Language** | Node.js 18, JavaScript | Runtime for all services |
| **Containerization** | Docker | Image building + packaging |
| **Orchestration** | Kubernetes (Kind) | Container orchestration + scheduling |
| **Package Manager** | Helm 3 | App packaging + templating |
| **GitOps** | ArgoCD | Declarative Kubernetes sync |
| **CI/CD** | GitLab CI/CD | Automated build/test/deploy pipeline |
| **Container Registry** | Docker Hub | Image storage + distribution |
| **Metrics** | Prometheus | Time-series metrics collection |
| **Visualization** | Grafana 12.4.1 | Dashboards + alerts |
| **Logging** | Loki + Promtail | Log aggregation + indexing |
| **Tracing** | Jaeger | Distributed request tracing |
| **Security Scan** | Trivy | Image vulnerability scanning |
| **Lint** | Hadolint | Dockerfile best practices |
| **Database** | PostgreSQL | Persistent data store |

---

## 5) CI/CD Pipeline

### Overview
GitLab CI runs **6 sequential stages** on every code push.

### Stage 1: `lint`
**Purpose**: Validate infrastructure as code before anything builds.

Commands:
- `helm lint` on `values-dev.yaml`, `values-staging.yaml`, `values-prod.yaml`
- `hadolint` on all Dockerfiles

Outcome: Catches config errors early.

---

### Stage 2: `test`
**Purpose**: Run service unit tests.

Jobs:
- `test:auth-service` → runs Node tests in backend/auth-service
- `test:task-service` → runs Node tests in backend/task-service
- `test:notification-service` → runs Node tests in backend/notification-service
- `test:frontend` → runs Node tests in frontend

Outcome: Only passing code advances.

---

### Stage 3: `build`
**Purpose**: Build and push Docker images to registry.

Jobs per service:
- `build:auth-service`
- `build:task-service`
- `build:notification-service`
- `build:frontend`

Each job:
1. Builds Docker image
2. Tags with `CI_COMMIT_SHORT_SHA` (immutable reference)
3. Tags with `CI_COMMIT_BRANCH` (dev/staging/main)
4. Pushes both tags to Docker Hub
5. Caches layers for faster rebuilds

Example:
```
fedibenhamouda/auth-service:9e2252e5  (immutable commit tag)
fedibenhamouda/auth-service:dev       (branch tag)
```

Outcome: Artifact ready for deployment, traceable to commit.

---

### Stage 4: `scan`
**Purpose**: Check images for vulnerabilities.

Jobs:
- `scan:auth-service` → Trivy scans auth-service image
- `scan:task-service` → Trivy scans task-service image
- `scan:notification-service` → Trivy scans notification-service image
- `scan:frontend` → Trivy scans frontend image

Each job:
- Runs `trivy image` against built image
- Fails if `HIGH` or `CRITICAL` vulnerabilities found
- Reports results in CI logs

Outcome: Security gate prevents vulnerable images from being deployed.

---

### Stage 5: `update`
**Purpose**: Automatically update Helm values with new image tags.

Jobs:
- `update:helm-values-dev` → Updates `values-dev.yaml` with new SHA tag
- `update:helm-values-staging` → Updates `values-staging.yaml` with new SHA tag
- `update:helm-values-prod` → Updates `values-prod.yaml` with new SHA tag

What happens:
1. Polls registry for pushed image
2. Extracts commit SHA from image name
3. Updates Helm values YAML: `tag: <new-sha>`
4. Commits and pushes change back to Git branch
5. Git now reflects desired state

Example change:
```yaml
# Before
authService:
  tag: old-sha-1234

# After (auto-updated by CI)
authService:
  tag: 9e2252e5  # new commit SHA
```

Outcome: Git becomes source of truth; ArgoCD can sync from Git.

---

### Stage 6: `deploy`
**Purpose**: Trigger ArgoCD to sync cluster to desired state.

Jobs:
- `deploy:dev` → ArgoCD syncs `cloudops-dev` environment
- `deploy:staging` → ArgoCD syncs `cloudops-staging` environment
- `deploy:prod` → ArgoCD syncs `cloudops-prod` environment (manual trigger)

What happens:
1. Calls ArgoCD API to refresh app
2. ArgoCD compares Git state vs Kubernetes state
3. Kubernetes controller applies rolling updates
4. Pods are replaced with new image versions

Outcome: Changes propagate from Git → Kubernetes automatically.

---

### Pipeline diagram
```
Push to Git
    ↓
[lint]        ← Config validation
    ↓
[test]        ← Code quality
    ↓
[build]       ← Docker images built + tagged
    ↓
[scan]        ← Trivy security check
    ↓
[update]      ← Helm values updated with new tag
    ↓
[deploy]      ← ArgoCD sync triggered
    ↓
Kubernetes    ← Rolling update begins
```

---

## 6) GitOps Deployment Flow

### The GitOps model
GitOps means: **Git branch = desired state; Kubernetes = actual state; ArgoCD = reconciler**

### Flow walkthrough

1. **Developer commits code**
   ```powershell
   git add backend/auth-service/src/authController.js
   git commit -m "fix: bcrypt to bcryptjs migration"
   git push origin dev
   ```

2. **GitLab CI runs pipeline**
   - Builds new Docker image
   - Tags with commit SHA: `fedibenhamouda/auth-service:dae7639b`
   - Trivy scans it
   - Updates `values-dev.yaml`: `authService.tag: dae7639b`
   - Pushes update back to `dev` branch

3. **Git now reflects desired state**
   ```yaml
   # values-dev.yaml in Git
   authService:
     tag: dae7639b  # New commit SHA
     replicas: 1
   ```

4. **ArgoCD polls Git every 3 minutes (or on webhook)**
   - Detects `values-dev.yaml` changed
   - Fetches Helm chart from repo
   - Renders templates with new tag
   - Compares rendered YAML vs live Kubernetes state

5. **Kubernetes state doesn't match Git → ArgoCD syncs**
   - Creates new ReplicaSet with new image
   - Starts rolling update
   - Old pods drain, new pods spin up
   - Service maintains traffic throughout

6. **Observability validates rollout**
   - Prometheus scrapes new pod metrics
   - Loki ingests new pod logs
   - Jaeger traces flow through new pod
   - Grafana dashboards show health

### Key principle
If someone manually changes Kubernetes (e.g., `kubectl edit pod`), ArgoCD **automatically reverts it back to Git state** (because Git is source of truth).

---

## 7) Services & Components

### Application services

#### **auth-service**
- Language: Node.js
- Port: 3001
- Responsibility: User authentication, JWT tokens, password management (bcryptjs)
- Replicas: 1 (dev)
- Dependencies: postgres
- Image: `fedibenhamouda/auth-service:<tag>`

#### **task-service**
- Language: Node.js
- Port: 3002
- Responsibility: Task CRUD operations, business logic
- Replicas: 1 (dev)
- Dependencies: postgres, auth-service
- Image: `fedibenhamouda/task-service:<tag>`

#### **notification-service**
- Language: Node.js
- Port: 3003
- Responsibility: Email/SMS notifications, async workflows
- Replicas: 1 (dev)
- Dependencies: auth-service, task-service
- Image: `fedibenhamouda/notification-service:<tag>`

#### **frontend**
- Language: Node.js + HTML/CSS/JS
- Port: 3000
- Responsibility: Web UI, API client
- Replicas: 1 (dev)
- Dependencies: all backend services
- Image: `fedibenhamouda/frontend:<tag>`

#### **postgres**
- Version: 14+
- Port: 5432
- Responsibility: Persistent data storage
- StatefulSet: ensures stable DNS + persistent volume
- Data: persists across pod restarts

---

### Platform services

#### **Prometheus**
- Scrapes metrics from pod endpoints every 15s
- Stores time-series data in local disk
- Retention: configured per deployment
- Queries used by Grafana

#### **Grafana**
- Visualizes Prometheus metrics
- Pre-configured dashboards for microservices
- Alert rules (optional)
- User auth with secrets manager

#### **Loki**
- Log aggregation backend
- Indexes logs by labels (pod, service, namespace)
- Queryable by Grafana
- Retention: 30 days (configurable)

#### **Promtail**
- Log shipper
- DaemonSet (one per node)
- Reads pod logs from `/var/log/pods`
- Ships to Loki

#### **Jaeger**
- Distributed tracing backend
- Receives traces from instrumented services
- UI for trace visualization
- Retention: 72 hours (configurable)

---

## 8) Observability Stack

### Why observability matters
When something breaks in production, you need **three lenses**:
1. **Metrics** — "What's the CPU/memory/latency?"
2. **Logs** — "What did the app say when it failed?"
3. **Traces** — "Where did the request get stuck?"

### The three pillars

#### **Metrics (Prometheus + Grafana)**
What's collected:
- Pod CPU/memory usage
- Request latency (p50, p95, p99)
- Request rate (requests/sec)
- Error rate
- Custom app metrics

Where to see it:
- Grafana dashboard at `http://grafana.cloudops.local`

Example query:
```promql
rate(http_requests_total{job="auth-service"}[5m])  # requests per second
```

---

#### **Logs (Loki + Promtail)**
What's collected:
- All stdout/stderr from containers
- Labeled by: pod, service, namespace, container
- Searchable by timestamp, regex

Where to see it:
- Grafana Loki tab at `http://grafana.cloudops.local`

Example query:
```logql
{job="auth-service"} | json | level="error"
```

---

#### **Traces (Jaeger)**
What's collected:
- Full request path through all services
- Service-to-service calls
- Database queries
- Latency breakdown per service

Where to see it:
- Jaeger UI at `http://jaeger.cloudops.local`

Example:
```
User Request
  ├─ frontend (100ms)
      └─ auth-service (45ms)
      └─ task-service (40ms)
          └─ postgres query (35ms)
```

---

### Integrated observability flow
1. App crashes
2. Alert fires in Prometheus
3. Engineer goes to Grafana
4. Sees high error rate
5. Clicks through to Loki
6. Finds error logs: "connection refused"
7. Checks Jaeger trace
8. Sees request hung at postgres
9. `kubectl describe pod` to check postgres status
10. Identified: postgres PVC full
11. Scaled PVC, restarted postgres, validated recovery

**This is production-grade troubleshooting.**

---

## 9) Repository Structure

```text
cloudops360/
├─ backend/
│  ├─ auth-service/
│  │  ├─ src/
│  │  │  ├─ controllers/
│  │  │  ├─ routes/
│  │  │  └─ server.js
│  │  ├─ Dockerfile
│  │  ├─ package.json
│  │  └─ package-lock.json
│  ├─ task-service/
│  │  ├─ src/
│  │  ├─ Dockerfile
│  │  └─ package.json
│  └─ notification-service/
│     ├─ src/
│     ├─ Dockerfile
│     └─ package.json
├─ frontend/
│  ├─ src/
│  ├─ public/
│  ├─ Dockerfile
│  └─ package.json
├─ helm/
│  └─ cloudops360/
│     ├─ Chart.yaml
│     ├─ values.yaml
│     ├─ values-dev.yaml      (dev environment overrides)
│     ├─ values-staging.yaml  (staging environment overrides)
│     ├─ values-prod.yaml     (prod environment overrides)
│     ├─ templates/
│     │  ├─ deployment.yaml
│     │  ├─ service.yaml
│     │  ├─ ingress.yaml
│     │  ├─ statefulset.yaml (postgres)
│     │  └─ configmap.yaml
│     └─ Chart.lock
├─ .gitlab-ci.yml             (pipeline definition)
├─ README.md
└─ docs/
   ├─ architecture/
   │  └─ architecture.png
   └─ screenshots/
      ├─ 01-repo-structure.png
      ├─ 02-pipeline-stages.png
      ├─ ... (11 more screenshots)
```

---

## 10) Security & Quality

### Dockerfile linting (Hadolint)
Checks for:
- `RUN` commands using `apt-get` without cleanup
- Missing `HEALTHCHECK`
- Using latest tag instead of pinned version
- Running as root unnecessarily

Example finding:
```
Dockerfile:5 DL3009 warning: Delete the apt-get lists after installing
  something (go to https://github.com/hadolint/hadolint/wiki/DL3009 for more)
```

### Image scanning (Trivy)
Scans built Docker images for known CVEs.

Example output:
```
auth-service:9e2252e5
├─ HIGH: openssl 1.1.1 (CVE-2023-XXXX)
└─ MEDIUM: curl 7.68.0 (CVE-2022-YYYY)
```

CI blocks deployment if `HIGH/CRITICAL` found.

### Git branch protection
- `main` branch requires:
  - All pipeline stages pass
  - At least 1 code review
  - No direct pushes (use Merge Request)

### ArgoCD sync validation
- ArgoCD compares Git + Kubernetes
- Reports drift to status dashboard
- Can auto-sync or require manual approval

---

## 11) Real Problems Solved

This project isn't just happy-path setup. Real issues encountered and fixed:

### Problem A: CI image entrypoint failures
**Symptom**: GitLab CI jobs fail with `unknown command "sh"`

**Root cause**: Tool images (helm, trivy, git) have custom entrypoints that don't understand `sh`.

**Solution**:
```yaml
# .gitlab-ci.yml
scan:auth-service:
  image: aquasec/trivy:latest
  entrypoint: [""]  # Override entrypoint to allow sh
  script:
    - trivy image $AUTH_IMAGE:$CI_COMMIT_SHORT_SHA
```

**Learning**: Always check image documentation for entrypoint behavior.

---

### Problem B: YAML schema parsing errors
**Symptom**: `.gitlab-ci.yml` fails validation with cryptic schema error

**Root cause**: Script lines with special characters (colons, quotes, curly braces) were not properly escaped.

**Solution**: Quote all complex commands safely:
```yaml
# Before (fails)
script:
  - echo "tag=$CI_COMMIT_SHORT_SHA" | curl -d @- http://api.example.com

# After (works)
script:
  - 'echo "tag=$CI_COMMIT_SHORT_SHA" | curl -d @- http://api.example.com'
```

**Learning**: YAML is whitespace/quote-sensitive; use quotes liberally.

---

### Problem C: Native module portability (`bcrypt`)
**Symptom**: `bcrypt` native bindings incompatible across build/runtime architectures

**Root cause**: Docker build on one platform (M1 Mac) produced binary incompatible with Kubernetes runtime (Linux x86_64).

**Solution**: Replaced `bcrypt` with `bcryptjs` (pure JavaScript, no compilation):
```javascript
// Before
const bcrypt = require('bcrypt');

// After
const bcrypt = require('bcryptjs');
// Same API, no architecture issues
```

**Learning**: Prefer language-native crypto over compiled C bindings when possible; use multi-stage builds if you must compile.

---

### Problem D: Registry pull/network instability
**Symptom**: Kubernetes events show `ErrImagePull`, `unexpected EOF`, `TLS handshake timeout`

**Root cause**: Docker Hub intermittently slow/timing out from cluster nodes.

**Solution**: Implement rollout discipline:
- Retries in CI pipeline
- Staggered rollouts (don't restart all replicas simultaneously)
- Local dev uses `imagePullPolicy: IfNotPresent` to cache

**Learning**: Network is unreliable; design for retries and graceful degradation.

---

### Problem E: Grafana CrashLoopBackOff diagnosis
**Symptom**: Grafana pod stuck in `CrashLoopBackOff`, 503 errors on ingress

**Root cause**: Datasource provisioning config had **two datasources marked `isDefault: true`**, violating Grafana constraint (only one allowed per org).

**Investigation**:
```powershell
kubectl logs -n cloudops-dev <grafana-pod> --previous
# Output: "Only one datasource per organization can be marked as default"
```

**Solution**: Edit datasource ConfigMap, set one datasource `isDefault: false`.

**Learning**: Read pod logs thoroughly; they often contain exact root cause.

---

## 12) Getting Started

### Prerequisites
```powershell
# Verify installation
docker --version
kubectl version --client
helm version
git --version
```

Ensure:
- Docker Desktop running
- kubectl pointed at cluster (`kubectl cluster-info`)
- Helm cached repos updated (`helm repo update`)

### Clone & checkout
```powershell
git clone https://gitlab.com/fedibenhamchesd-group/cloudops360.git
cd cloudops360
git checkout dev
```

### Verify cluster connectivity
```powershell
kubectl cluster-info
kubectl get nodes
kubectl get namespace cloudops-dev
```

Should show 3 worker nodes + control plane, and `cloudops-dev` namespace.

### Watch actual deployment
```powershell
# Terminal 1: Watch pods
kubectl get pods -n cloudops-dev -w

# Terminal 2: Watch events
kubectl get events -n cloudops-dev --sort-by=.lastTimestamp -w

# Terminal 3: Check services
kubectl get svc -n cloudops-dev
```

---

## 13) Operations Runbook

### Standard operational tasks

#### Deploy new code
```powershell
git checkout dev
git pull origin dev
# Make changes
git add .
git commit -m "feat: add new feature"
git push origin dev
# Wait for CI pipeline (~5-10 min) to complete
kubectl get pods -n cloudops-dev -w  # Watch rollout
```

#### Check deployment status
```powershell
kubectl get deploy -n cloudops-dev -o wide
kubectl rollout status deployment/auth-service -n cloudops-dev --timeout=180s
kubectl rollout status deployment/task-service -n cloudops-dev --timeout=180s
```

#### Investigate pod failure
```powershell
# List all pods with details
kubectl get pods -n cloudops-dev -o wide

# Describe pod (shows events, resource requests, volumes)
kubectl describe pod <pod-name> -n cloudops-dev

# View logs (current)
kubectl logs <pod-name> -n cloudops-dev

# View logs (previous container if restarted)
kubectl logs <pod-name> -n cloudops-dev --previous

# Stream logs live
kubectl logs <pod-name> -n cloudops-dev -f
```

#### Investigate cluster events
```powershell
# Last 50 events sorted by timestamp
kubectl get events -n cloudops-dev --sort-by=.lastTimestamp

# Watch events live
kubectl get events -n cloudops-dev --watch
```

#### Access Grafana
```powershell
# Via ingress (if configured)
# http://grafana.cloudops.local

# Via port-forward (safer for local dev)
kubectl port-forward -n cloudops-dev svc/kube-prometheus-stack-grafana 3000:80
# Then http://localhost:3000
```

#### Access Loki logs
```powershell
# Via Grafana Explore tab
# Query example: {job="auth-service"}
```

#### Access Jaeger traces
```powershell
# Via ingress (if configured)
# http://jaeger.cloudops.local

# Via port-forward
kubectl port-forward -n cloudops-dev svc/jaeger 16686:16686
# Then http://localhost:16686
```

#### Force redeployment (same image tag)
```powershell
kubectl rollout restart deployment/auth-service -n cloudops-dev
kubectl rollout status deployment/auth-service -n cloudops-dev --timeout=180s
```

#### View Helm values currently applied
```powershell
helm get values cloudops360 -n cloudops-dev
```

#### Manually trigger ArgoCD sync
```powershell
# If ArgoCD CLI available
argocd app sync cloudops360-dev

# Or via kubectl on ArgoCD app
kubectl patch app cloudops360-dev -n argocd --type merge \
  -p '{"metadata":{"labels":{"sync":"true"}}}'
```

---

## 15) Project Outcomes & Metrics

### Delivered
✅ 4 services containerized and deployed  
✅ 6-stage CI/CD pipeline (lint/test/build/scan/update/deploy)  
✅ Automated image tagging with commit SHA  
✅ Helm-based release management across 3 environments  
✅ ArgoCD GitOps reconciliation configured  
✅ Prometheus metrics + Grafana dashboards  
✅ Loki logs + Promtail collection  
✅ Jaeger distributed tracing  
✅ Security scanning (Hadolint + Trivy) in CI  
✅ 5+ real problems identified, diagnosed, and fixed  

### Key metrics
- **Deployment frequency**: Every commit (if passing tests)
- **Lead time**: Code → commit → deployed in ~5–10 minutes
- **Automated gates**: All lint/test/scan before deploy
- **Observability coverage**: Metrics + logs + traces on all services
- **Uptime**: 0 manual deploy errors (all automated)

---

## 16) Key Learnings

1. **GitOps is powerful** — Git becomes single source of truth; cluster auto-reconciles; audit trail is automatic.
2. **Observability is non-negotiable** — Without metrics/logs/traces, incident response is guessing.
3. **Fail fast in CI** — Catch defects at lint/test stage, not in production.
4. **Containers are not VMs** — Need to understand entrypoints, signal handling, log streams.
5. **YAML is finicky** — Always quote complex values; schema validation saves hours of debugging.
6. **Network is unreliable** — Always design for retries, timeouts, graceful degradation.
7. **Read logs first** — Pod logs often contain the exact root cause; save hours of guessing.
8. **Document runbooks** — Ops need repeatable steps, not tribal knowledge.

---

## 17) Roadmap

Near-term:
- Integration/E2E tests in pipeline
- SAST (code scanning) + secret scanning
- Progressive delivery (canary/blue-green)
- Alert rules in Prometheus
- Custom dashboards per service

Medium-term:
- Policy-as-code (OPA/Gatekeeper)
- Autoscaling (HPA) + load testing
- RBAC + network policies
- Multi-cluster deployment
- Service mesh (optional)

Long-term:
- Machine learning for anomaly detection
- Advanced cost optimization
- Disaster recovery runbooks
- Multi-cloud strategy

---

## 18) Author

**Fedi Ben Hamouda**  
Cloud/DevOps Engineer  
fedibenhamouda@example.com

---

## Quick Links

- **GitLab Repo**: https://gitlab.com/fedibenhamchesd-group/cloudops360
- **Docker Hub**: https://hub.docker.com/u/fedibenhamouda
- **Grafana**: http://grafana.cloudops.local (after setup)
- **Jaeger**: http://jaeger.cloudops.local (after setup)

---

**Last updated**: March 20, 2026