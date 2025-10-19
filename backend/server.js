// Task Manager Backend API
const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage (simple for learning)
let tasks = [
    {
        id: uuidv4(),
        text: "Learn Docker basics",
        completed: true,
        createdAt: new Date().toISOString()
    },
    {
        id: uuidv4(),
        text: "Build containerized applications",
        completed: false,
        createdAt: new Date().toISOString()
    },
    {
        id: uuidv4(),
        text: "Deploy with Kubernetes",
        completed: false,
        createdAt: new Date().toISOString()
    }
];

// API Routes

// GET /api/tasks - Get all tasks
app.get('/api/tasks', (req, res) => {
    console.log(`📋 GET /api/tasks - Returning ${tasks.length} tasks`);
    res.json(tasks);
});

// POST /api/tasks - Create new task
app.post('/api/tasks', (req, res) => {
    const { text } = req.body;
    
    if (!text || text.trim() === '') {
        return res.status(400).json({ 
            error: 'Task text is required' 
        });
    }

    const newTask = {
        id: uuidv4(),
        text: text.trim(),
        completed: false,
        createdAt: new Date().toISOString()
    };

    tasks.push(newTask);
    console.log(`✅ POST /api/tasks - Created task: "${newTask.text}"`);
    
    res.status(201).json(newTask);
});

// PUT /api/tasks/:id - Update task
app.put('/api/tasks/:id', (req, res) => {
    const { id } = req.params;
    const { text, completed } = req.body;

    const taskIndex = tasks.findIndex(task => task.id === id);
    
    if (taskIndex === -1) {
        return res.status(404).json({ 
            error: 'Task not found' 
        });
    }

    // Update task properties
    if (text !== undefined) {
        tasks[taskIndex].text = text.trim();
    }
    if (completed !== undefined) {
        tasks[taskIndex].completed = completed;
    }
    
    tasks[taskIndex].updatedAt = new Date().toISOString();

    console.log(`🔄 PUT /api/tasks/${id} - Updated task: "${tasks[taskIndex].text}"`);
    
    res.json(tasks[taskIndex]);
});

// DELETE /api/tasks/:id - Delete task
app.delete('/api/tasks/:id', (req, res) => {
    const { id } = req.params;
    
    const taskIndex = tasks.findIndex(task => task.id === id);
    
    if (taskIndex === -1) {
        return res.status(404).json({ 
            error: 'Task not found' 
        });
    }

    const deletedTask = tasks[taskIndex];
    tasks.splice(taskIndex, 1);

    console.log(`🗑️ DELETE /api/tasks/${id} - Deleted task: "${deletedTask.text}"`);
    
    res.json({ 
        message: 'Task deleted successfully',
        task: deletedTask 
    });
});

// GET /api/stats - Get task statistics
app.get('/api/stats', (req, res) => {
    const stats = {
        total: tasks.length,
        completed: tasks.filter(task => task.completed).length,
        pending: tasks.filter(task => !task.completed).length,
        timestamp: new Date().toISOString()
    };

    console.log(`📊 GET /api/stats - ${JSON.stringify(stats)}`);
    
    res.json(stats);
});

// Health check endpoint (for Kubernetes)
app.get('/health', (req, res) => {
    res.json({ 
        status: 'healthy',
        service: 'task-manager-backend',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        tasks_count: tasks.length
    });
});

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        message: '🎯 Task Manager API',
        version: '1.0.0',
        endpoints: {
            'GET /api/tasks': 'Get all tasks',
            'POST /api/tasks': 'Create new task',
            'PUT /api/tasks/:id': 'Update task',
            'DELETE /api/tasks/:id': 'Delete task',
            'GET /api/stats': 'Get statistics',
            'GET /health': 'Health check'
        },
        docker: '🐳 Running in container',
        kubernetes: '☸️ Orchestrated by K8s'
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('❌ Error:', err.message);
    res.status(500).json({ 
        error: 'Internal server error',
        message: err.message 
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ 
        error: 'Endpoint not found',
        path: req.path,
        method: req.method
    });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Task Manager Backend running on port ${PORT}`);
    console.log(`📋 API endpoints available at http://localhost:${PORT}/api`);
    console.log(`💚 Health check: http://localhost:${PORT}/health`);
    console.log(`📊 Initial tasks loaded: ${tasks.length}`);
});
