// Task Manager Frontend JavaScript

class TaskManager {
    constructor() {
        this.apiUrl = '/api';  // Will be proxied to backend
        this.tasks = [];
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadTasks();
    }

    bindEvents() {
        const taskForm = document.getElementById('taskForm');
        taskForm.addEventListener('submit', (e) => this.handleAddTask(e));
    }

    async loadTasks() {
        try {
            const response = await fetch(`${this.apiUrl}/tasks`);
            if (!response.ok) throw new Error('Failed to load tasks');
            
            this.tasks = await response.json();
            this.renderTasks();
            this.updateStats();
        } catch (error) {
            this.showError('Failed to load tasks. Make sure the backend is running.');
            console.error('Error loading tasks:', error);
        }
    }

    async handleAddTask(e) {
        e.preventDefault();
        
        const taskInput = document.getElementById('taskInput');
        const taskText = taskInput.value.trim();
        
        if (!taskText) return;

        try {
            const response = await fetch(`${this.apiUrl}/tasks`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ text: taskText })
            });

            if (!response.ok) throw new Error('Failed to add task');

            const newTask = await response.json();
            this.tasks.push(newTask);
            
            taskInput.value = '';
            this.renderTasks();
            this.updateStats();
        } catch (error) {
            this.showError('Failed to add task');
            console.error('Error adding task:', error);
        }
    }

    async toggleTask(taskId) {
        try {
            const task = this.tasks.find(t => t.id === taskId);
            if (!task) return;

            const response = await fetch(`${this.apiUrl}/tasks/${taskId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ completed: !task.completed })
            });

            if (!response.ok) throw new Error('Failed to update task');

            const updatedTask = await response.json();
            const index = this.tasks.findIndex(t => t.id === taskId);
            this.tasks[index] = updatedTask;
            
            this.renderTasks();
            this.updateStats();
        } catch (error) {
            this.showError('Failed to update task');
            console.error('Error updating task:', error);
        }
    }

    async deleteTask(taskId) {
        try {
            const response = await fetch(`${this.apiUrl}/tasks/${taskId}`, {
                method: 'DELETE'
            });

            if (!response.ok) throw new Error('Failed to delete task');

            this.tasks = this.tasks.filter(t => t.id !== taskId);
            this.renderTasks();
            this.updateStats();
        } catch (error) {
            this.showError('Failed to delete task');
            console.error('Error deleting task:', error);
        }
    }

    renderTasks() {
        const container = document.getElementById('taskContainer');
        
        if (this.tasks.length === 0) {
            container.innerHTML = `
                <div class="loading">
                    No tasks yet. Add your first task above! 🎯
                </div>
            `;
            return;
        }

        const tasksHtml = this.tasks.map(task => `
            <div class="task-item ${task.completed ? 'completed' : ''}">
                <span class="task-text">${this.escapeHtml(task.text)}</span>
                <div class="task-actions">
                    <button 
                        class="btn-small btn-complete" 
                        onclick="taskManager.toggleTask('${task.id}')"
                    >
                        ${task.completed ? '↩️ Undo' : '✅ Complete'}
                    </button>
                    <button 
                        class="btn-small btn-delete" 
                        onclick="taskManager.deleteTask('${task.id}')"
                    >
                        🗑️ Delete
                    </button>
                </div>
            </div>
        `).join('');

        container.innerHTML = tasksHtml;
    }

    updateStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(t => t.completed).length;
        const pending = total - completed;

        document.getElementById('totalTasks').textContent = total;
        document.getElementById('completedTasks').textContent = completed;
        document.getElementById('pendingTasks').textContent = pending;
    }

    showError(message) {
        const container = document.getElementById('taskContainer');
        container.innerHTML = `
            <div class="error">
                ⚠️ ${message}
            </div>
        `;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.taskManager = new TaskManager();
});
