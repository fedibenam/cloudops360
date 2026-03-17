# 🚀 CloudOps360

[![Docker](https://img.shields.io/badge/Docker-Ready-blue?logo=docker)](https://hub.docker.com/u/fedibenhamouda)
[![Kubernetes](https://img.shields.io/badge/Kubernetes-Migration-orange?logo=kubernetes)](docs/kubernetes/MASTER-CHECKLIST.md)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

A production-ready cloud-native DevOps platform demonstrating modern microservices architecture.

## 🎯 Current Status

**Phase:** 🚧 **Kubernetes Migration In Progress**  
**Progress:** See [Master Checklist](docs/kubernetes/MASTER-CHECKLIST.md)

---

## ✨ Features

- 🔐 **Authentication Service** - JWT-based auth with bcrypt
- 📋 **Task Management** - Full CRUD with priorities
- 🔔 **Notifications** - Real-time notification system
- 🎨 **Modern UI** - React 19 + TypeScript
- 🐳 **Docker** - Production-ready containers
- ☸️ **Kubernetes** - Enterprise-grade orchestration (in progress)

---

## 🚀 Quick Start (Current - Docker Compose)

### Using Docker Hub
```bash
git clone https://github.com/fedibenhamouda/cloudops360.git
cd cloudops360
docker-compose -f docker-compose.hub.yml up -d
```

### Building from Source
```bash
docker-compose up --build -d
```

**Access:** http://localhost

---

## 🎓 Kubernetes Migration

This project is being transformed into an **enterprise Kubernetes platform**.

### 📋 Migration Roadmap

| Phase | Description | Status |
|-------|-------------|--------|
| **Phase 0** | Prerequisites & Learning | ⬜ Not Started |
| **Phase 1** | Docker Hardening | ⬜ Not Started |
| **Phase 2** | Local Kubernetes | ⬜ Not Started |
| **Phase 3** | Helm Charts | ⬜ Not Started |
| **Phase 4** | CI/CD Pipeline | ⬜ Not Started |
| **Phase 5** | Observability | ⬜ Not Started |
| **Phase 6** | Security | ⬜ Not Started |
| **Phase 7** | Cloud Deploy | ⬜ Not Started |

**📖 Full Checklist:** [MASTER-CHECKLIST.md](docs/kubernetes/MASTER-CHECKLIST.md)

### 🏆 End Goal

Transform CloudOps360 into:
- ✅ Auto-scaling microservices (HPA)
- ✅ Zero-downtime deployments
- ✅ GitOps with ArgoCD
- ✅ Full observability (Prometheus + Grafana + Loki)
- ✅ Production security (RBAC, NetworkPolicies, non-root)
- ✅ Cloud-ready (AWS EKS / GCP GKE / DigitalOcean)

---

## 🛠️ Tech Stack

### Current (Docker Compose)
- **Frontend:** React 19, TypeScript, Vite, NGINX
- **Backend:** Node.js 18, Express.js, JWT
- **Database:** PostgreSQL 15
- **DevOps:** Docker, Docker Compose

### Target (Kubernetes)
- **Orchestration:** Kubernetes, Helm, ArgoCD
- **Monitoring:** Prometheus, Grafana, Loki, Jaeger
- **Security:** Trivy, RBAC, NetworkPolicies
- **CI/CD:** GitHub Actions, GitOps

---

## 📚 Documentation

- [Main README](README.md) - This file
- [Kubernetes Master Checklist](docs/kubernetes/MASTER-CHECKLIST.md) - Migration tracker
- [Docker Compose README](docs/README.md) - Current setup docs
- [GitLab CI/CD](.gitlab-ci.yml) - Legacy CI/CD pipeline

---

## 🤝 Contributing

We welcome contributions! See the [Kubernetes checklist](docs/kubernetes/MASTER-CHECKLIST.md) for areas needing help.

---

## 👤 Author

**Fedi Ben Hamouda**

- GitHub: [@fedibenhamouda](https://github.com/fedibenhamouda)
- Docker Hub: [fedibenhamouda](https://hub.docker.com/u/fedibenhamouda)

---

## 📄 License

MIT License - See [LICENSE](LICENSE) file

---

⭐ **Star this repo to follow the Kubernetes migration journey!**