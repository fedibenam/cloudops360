# 🚀 CloudOps360

A cloud-native DevOps platform demonstrating modern microservices architecture with Docker, React, Node.js, and PostgreSQL.

## ✨ Features

- 🔐 **Authentication Service** - JWT-based user authentication
- 📋 **Task Management** - Create, update, delete tasks with priority levels
- 🔔 **Notifications** - Real-time notification system
- 🎨 **Modern UI** - React-based responsive frontend
- 🐳 **Fully Containerized** - Docker & Docker Compose
- 🗄️ **PostgreSQL Database** - Relational database with proper schema

## 🏗️ Architecture

```
┌─────────────┐
│   Browser   │
│  Port 80    │
└──────┬──────┘
       │
       ▼
┌──────────────┐
│   Frontend   │
│   (React)    │
└──────┬───────┘
       │
       ├──────────────┬──────────────┬──────────────┐
       ▼              ▼              ▼              ▼
┌──────────┐   ┌──────────┐   ┌──────────┐   ┌──────────┐
│   Auth   │   │   Task   │   │  Notify  │   │PostgreSQL│
│Service   │   │ Service  │   │ Service  │   │ Database │
│Port 3001 │   │Port 3002 │   │Port 3003 │   │Port 5432 │
└──────────┘   └──────────┘   └──────────┘   └──────────┘
```

## 🚀 Quick Start

### Prerequisites

- Docker & Docker Compose
- 4GB RAM minimum
- Ports 80, 3001-3003, 5432 available

### Using Docker Hub (Recommended)

1. **Clone the repository:**
```bash
git clone https://github.com/yourusername/cloudops360.git
cd cloudops360
```

2. **Pull and run:**
```bash
docker-compose -f docker-compose.hub.yml up -d
```

3. **Access the application:**
- Frontend: http://localhost
- Auth API: http://localhost:3001
- Task API: http://localhost:3002
- Notification API: http://localhost:3003

### Building from Source

```bash
docker-compose up --build -d
```

## 📖 Usage

1. **Register a new account** at http://localhost/register
2. **Login** with your credentials
3. **Explore:**
   - Dashboard - Overview of your account
   - Tasks - Create and manage tasks
   - Notifications - View and manage notifications

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express.js
- **PostgreSQL** database
- **JWT** authentication
- **bcrypt** for password hashing

### Frontend
- **React 19** with TypeScript
- **React Router** for navigation
- **Axios** for API calls
- **Vite** build tool

### DevOps
- **Docker** containerization
- **Docker Compose** orchestration
- **NGINX** for frontend serving
- **Multi-stage builds** for optimization

## 🔧 Development

### Run Locally (without Docker)

**Backend:**
```bash
# Auth Service
cd backend/auth-service
npm install
npm run dev

# Task Service
cd backend/task-service
npm install
npm run dev

# Notification Service
cd backend/notification-service
npm install
npm run dev
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

**Database:**
```bash
# Create PostgreSQL database
psql -U postgres
CREATE DATABASE cloudopsdb;
\c cloudopsdb
\i init-db.sql
```

## 📦 Docker Images

Available on Docker Hub:

- `yourusername/cloudops360-auth:latest`
- `yourusername/cloudops360-task:latest`
- `yourusername/cloudops360-notification:latest`
- `yourusername/cloudops360-frontend:latest`

## 🔐 Security Notes

⚠️ **For Production:**
- Change `JWT_SECRET` in environment variables
- Use strong database passwords
- Enable HTTPS
- Use environment-specific configurations
- Implement rate limiting
- Add input validation

## 📊 Database Schema

See [init-db.sql](init-db.sql) for complete schema.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - see LICENSE file for details

## 👤 Author

**Fedi Ben Hamouda**

- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Profile](https://linkedin.com/in/yourprofile)

## 🙏 Acknowledgments

- Built as a DevOps learning project
- Demonstrates microservices architecture
- Cloud-native best practices

---

🚀 Complete Command Reference for CloudOps360
📋 Commands to Rerun Everything
Option 1: Complete Fresh Start (Recommended)

# Stop all containers and remove volumes (clean slate)
docker compose down -v

# Remove all unused Docker resources
docker system prune -af --volumes

# Rebuild and start everything
docker compose up --build -d

# Wait for services to start (30 seconds)
Start-Sleep -Seconds 30

# Check all containers are running
docker ps

# View logs if needed
docker compose logs -f

🐳 Docker Hub - Build & Push Commands
Build and Tag Images

# Set your Docker Hub username
$DOCKER_USER = "fedibenhamouda"

# Build all images with tags
docker build -t ${DOCKER_USER}/cloudops360-auth:latest ./backend/auth-service
docker build -t ${DOCKER_USER}/cloudops360-task:latest ./backend/task-service
docker build -t ${DOCKER_USER}/cloudops360-notification:latest ./backend/notification-service
docker build -t ${DOCKER_USER}/cloudops360-frontend:latest ./frontend

# Optional: Tag with version numbers
docker tag ${DOCKER_USER}/cloudops360-auth:latest ${DOCKER_USER}/cloudops360-auth:v1.0.0
docker tag ${DOCKER_USER}/cloudops360-task:latest ${DOCKER_USER}/cloudops360-task:v1.0.0
docker tag ${DOCKER_USER}/cloudops360-notification:latest ${DOCKER_USER}/cloudops360-notification:v1.0.0
docker tag ${DOCKER_USER}/cloudops360-frontend:latest ${DOCKER_USER}/cloudops360-frontend:v1.0.0
⭐ **Star this repository if you found it helpful!**