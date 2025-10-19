# 🎯 Task Manager - Hands-On Docker & Kubernetes Project

## 📋 What We're Building

A simple task manager with:
- **Frontend**: Web interface to add/view tasks
- **Backend**: REST API to manage tasks
- **Multi-service**: Frontend and Backend as separate containers

## 🏗️ Architecture

```
User Browser → Frontend Container → Backend Container → In-Memory Storage
```

## 📁 Project Structure

```
task-manager/
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── Dockerfile
├── backend/
│   ├── server.js
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml
├── k8s-manifests.yaml
└── README.md
```

## 🚀 Learning Objectives

By building this project, you'll learn:

### 🐳 Docker Skills:
- ✅ Create Dockerfiles for different services
- ✅ Build multiple Docker images
- ✅ Run multi-container applications
- ✅ Container networking and communication

### ☸️ Kubernetes Skills:
- ✅ Deploy multi-service applications
- ✅ Service discovery and networking
- ✅ Load balancing between services
- ✅ ConfigMaps and environment variables

### 🔧 DevOps Skills:
- ✅ Multi-service architecture
- ✅ API design and consumption
- ✅ Container orchestration
- ✅ Production deployment patterns

## 🎯 Step-by-Step Journey

1. **Build Frontend** - Simple HTML task interface
2. **Build Backend** - REST API for tasks
3. **Test Locally** - Run both services
4. **Dockerize Services** - Create containers
5. **Docker Compose** - Multi-container setup
6. **Kubernetes Deploy** - Production orchestration

## 🌟 Features

### Frontend Features:
- ✅ Add new tasks
- ✅ View task list
- ✅ Mark tasks as complete
- ✅ Clean, responsive UI

### Backend Features:
- ✅ GET /api/tasks - List all tasks
- ✅ POST /api/tasks - Add new task
- ✅ PUT /api/tasks/:id - Update task
- ✅ DELETE /api/tasks/:id - Delete task
- ✅ Health check endpoint

## 🚀 Ready to Start?

Follow the step-by-step instructions to build this complete application from scratch!
