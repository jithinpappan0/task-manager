# 🎯 Task Manager - Complete Hands-On Guide

## 🚀 Your Learning Journey

This project will take you through the complete DevOps pipeline:
**Local Development → Docker → Docker Compose → Kubernetes**

## 📁 Project Overview

```
task-manager/
├── frontend/              # Static web interface
│   ├── index.html        # Main HTML page
│   ├── style.css         # Styling
│   ├── script.js         # JavaScript logic
│   ├── nginx.conf        # Nginx configuration
│   └── Dockerfile        # Frontend container
├── backend/               # Node.js API server
│   ├── server.js         # Express API server
│   ├── package.json      # Dependencies
│   └── Dockerfile        # Backend container
├── docker-compose.yml     # Multi-container setup
├── k8s-manifests.yaml    # Kubernetes deployment
└── HANDS-ON-GUIDE.md     # This guide
```

## 🎯 Phase 1: Local Development Testing

### Step 1: Test Backend Locally
```bash
# Navigate to backend
cd task-manager/backend

# Install dependencies
npm install

# Start the backend server
npm start
```

**Expected Output:**
```
🚀 Task Manager Backend running on port 3001
📋 API endpoints available at http://localhost:3001/api
💚 Health check: http://localhost:3001/health
📊 Initial tasks loaded: 3
```

**Test the API:**
```bash
# Test health endpoint
curl http://localhost:3001/health

# Get all tasks
curl http://localhost:3001/api/tasks

# Add a new task
curl -X POST http://localhost:3001/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"text": "My first task"}'
```

### Step 2: Test Frontend Locally
```bash
# Open a new terminal
# Navigate to frontend
cd task-manager/frontend

# Serve with a simple HTTP server (Python)
python -m http.server 8000

# OR with Node.js (if you have it)
npx serve .
```

**Access:** http://localhost:8000

**Note:** Frontend won't work fully yet because it expects backend on `/api/` path.

## 🐳 Phase 2: Docker Containerization

### Step 3: Build Docker Images
```bash
# Navigate to project root
cd task-manager

# Build backend image
docker build -t task-manager-backend ./backend

# Build frontend image  
docker build -t task-manager-frontend ./frontend

# Verify images are created
docker images | grep task-manager
```

### Step 4: Run Containers Individually
```bash
# Run backend container
docker run -d -p 3001:3001 --name backend task-manager-backend

# Run frontend container
docker run -d -p 8080:80 --name frontend task-manager-frontend

# Check running containers
docker ps
```

**Test:**
- Backend: http://localhost:3001/health
- Frontend: http://localhost:8080 (API calls will fail - no connection to backend)

### Step 5: Clean Up Individual Containers
```bash
# Stop and remove containers
docker stop backend frontend
docker rm backend frontend
```

## 🐳 Phase 3: Docker Compose Multi-Service

### Step 6: Run with Docker Compose
```bash
# Build and start all services
docker-compose up --build

# OR run in background
docker-compose up --build -d
```

**Expected Output:**
```
Creating network "task-manager_task-network" with driver "bridge"
Building backend...
Building frontend...
Creating task-manager-backend ... done
Creating task-manager-frontend ... done
```

### Step 7: Test Complete Application
**Access:** http://localhost:8080

**Features to test:**
- ✅ Add new tasks
- ✅ Mark tasks as complete
- ✅ Delete tasks
- ✅ View task statistics

### Step 8: Monitor Services
```bash
# View logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Check service status
docker-compose ps

# Scale services
docker-compose up --scale backend=3 -d
```

### Step 9: Clean Up Docker Compose
```bash
# Stop all services
docker-compose down

# Remove everything including volumes
docker-compose down -v --remove-orphans
```

## ☸️ Phase 4: Kubernetes Deployment

### Step 10: Prepare for Kubernetes

**Option A: Use Play with Kubernetes**
1. Go to https://labs.play-with-k8s.com/
2. Create a new instance
3. Initialize cluster: `kubeadm init --apiserver-advertise-address $(hostname -i) --pod-network-cidr=10.5.0.0/16`

**Option B: Use Local Minikube**
```bash
# Start minikube
minikube start

# Enable ingress (optional)
minikube addons enable ingress
```

### Step 11: Build and Load Images for Kubernetes
```bash
# Build images with proper tags
docker build -t task-manager-backend:latest ./backend
docker build -t task-manager-frontend:latest ./frontend

# For minikube - load images into minikube
minikube image load task-manager-backend:latest
minikube image load task-manager-frontend:latest

# For Play with K8s - images are already available locally
```

### Step 12: Deploy to Kubernetes
```bash
# Apply all manifests
kubectl apply -f k8s-manifests.yaml

# Check deployment status
kubectl get deployments
kubectl get services
kubectl get pods
```

**Expected Output:**
```
NAME                  READY   UP-TO-DATE   AVAILABLE   AGE
backend-deployment    2/2     2            2           30s
frontend-deployment   3/3     3            3           30s

NAME               TYPE           CLUSTER-IP      EXTERNAL-IP   PORT(S)        AGE
backend-service    ClusterIP      10.96.123.45    <none>        3001/TCP       30s
frontend-service   LoadBalancer   10.96.234.56    <pending>     80:30001/TCP   30s
```

### Step 13: Access Kubernetes Application

**For Minikube:**
```bash
# Get service URL
minikube service frontend-service --url

# OR use port forwarding
kubectl port-forward service/frontend-service 8080:80
```

**For Play with K8s:**
```bash
# Use NodePort or port forwarding
kubectl port-forward service/frontend-service 8080:80
```

**Access:** http://localhost:8080

### Step 14: Test Kubernetes Features

**Scaling:**
```bash
# Scale backend
kubectl scale deployment backend-deployment --replicas=5

# Scale frontend
kubectl scale deployment frontend-deployment --replicas=6

# Check auto-scaling (HPA)
kubectl get hpa
```

**Rolling Updates:**
```bash
# Update backend image
kubectl set image deployment/backend-deployment backend=task-manager-backend:v2

# Check rollout status
kubectl rollout status deployment/backend-deployment

# Rollback if needed
kubectl rollout undo deployment/backend-deployment
```

**Monitoring:**
```bash
# Watch pods
kubectl get pods -w

# View logs
kubectl logs -f deployment/backend-deployment
kubectl logs -f deployment/frontend-deployment

# Describe resources
kubectl describe deployment backend-deployment
kubectl describe service frontend-service
```

### Step 15: Clean Up Kubernetes
```bash
# Delete all resources
kubectl delete -f k8s-manifests.yaml

# OR delete by labels
kubectl delete all -l app=task-manager
```

## 🎯 Learning Checkpoints

### ✅ After Phase 1 (Local):
- [ ] Backend API responds to requests
- [ ] Frontend serves static files
- [ ] Understanding of API endpoints

### ✅ After Phase 2 (Docker):
- [ ] Built Docker images successfully
- [ ] Ran individual containers
- [ ] Understanding of Dockerfile structure

### ✅ After Phase 3 (Docker Compose):
- [ ] Multi-service application works
- [ ] Frontend communicates with backend
- [ ] Understanding of service networking

### ✅ After Phase 4 (Kubernetes):
- [ ] Deployed to Kubernetes cluster
- [ ] Services communicate via DNS
- [ ] Scaling and rolling updates work
- [ ] Understanding of K8s resources

## 🚀 Next Steps

1. **Add Database:** Replace in-memory storage with PostgreSQL
2. **Add Authentication:** Implement user login/signup
3. **Add CI/CD:** Automate builds and deployments
4. **Add Monitoring:** Implement logging and metrics
5. **Add Terraform:** Infrastructure as Code

## 🎉 Congratulations!

You've built and deployed a complete multi-service application using:
- **Docker** for containerization
- **Docker Compose** for local multi-service development
- **Kubernetes** for production orchestration

This is the foundation of modern cloud-native development! 🌟
