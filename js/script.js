/* ===================================
   TaskFlow Pro - JavaScript
   Smart Task Management System
   =================================== */

// ===== Application State =====
let tasks = [];
let currentFilter = {
    category: 'all',
    status: 'all',
    priority: 'all',
    search: ''
};
let currentSection = 'dashboard';
let editingTaskId = null;

// ===== DOM Elements =====
const elements = {
    // Theme
    themeToggle: document.getElementById('themeToggle'),
    
    // Sidebar
    sidebar: document.getElementById('sidebar'),
    sidebarToggle: document.getElementById('sidebarToggle'),
    navItems: document.querySelectorAll('.nav-item'),
    categoryItems: document.querySelectorAll('.category-item'),
    
    // Sections
    sections: document.querySelectorAll('.section'),
    dashboardSection: document.getElementById('dashboardSection'),
    tasksSection: document.getElementById('tasksSection'),
    analyticsSection: document.getElementById('analyticsSection'),
    
    // Dashboard Stats
    totalTasks: document.getElementById('totalTasks'),
    completedTasks: document.getElementById('completedTasks'),
    pendingTasks: document.getElementById('pendingTasks'),
    completionRate: document.getElementById('completionRate'),
    progressFill: document.getElementById('progressFill'),
    progressText: document.getElementById('progressText'),
    recentTasksList: document.getElementById('recentTasksList'),
    
    // Task Management
    addTaskBtns: [
        document.getElementById('addTaskBtn'),
        document.getElementById('addTaskBtn2'),
        document.getElementById('addTaskBtn3')
    ],
    tasksContainer: document.getElementById('tasksContainer'),
    emptyState: document.getElementById('emptyState'),
    
    // Filters
    searchInput: document.getElementById('searchInput'),
    statusFilter: document.getElementById('statusFilter'),
    priorityFilter: document.getElementById('priorityFilter'),
    sortBy: document.getElementById('sortBy'),
    
    // Modal
    taskModal: document.getElementById('taskModal'),
    modalTitle: document.getElementById('modalTitle'),
    taskForm: document.getElementById('taskForm'),
    modalClose: document.getElementById('modalClose'),
    cancelBtn: document.getElementById('cancelBtn'),
    
    // Form Inputs
    taskTitle: document.getElementById('taskTitle'),
    taskDescription: document.getElementById('taskDescription'),
    taskCategory: document.getElementById('taskCategory'),
    taskPriority: document.getElementById('taskPriority'),
    taskDueDate: document.getElementById('taskDueDate'),
    
    // Notifications
    toast: document.getElementById('toast'),
    toastMessage: document.getElementById('toastMessage'),
    
    // Loading
    loadingSpinner: document.getElementById('loadingSpinner'),
    
    // Analytics
    categoryChart: document.getElementById('categoryChart'),
    priorityChart: document.getElementById('priorityChart'),
    streakDays: document.getElementById('streakDays'),
    totalCompleted: document.getElementById('totalCompleted'),
    todayCompleted: document.getElementById('todayCompleted'),
    avgCompletion: document.getElementById('avgCompletion')
};

// ===== Initialization =====
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM Content Loaded - Initializing TaskFlow Pro...');
    initializeApp();
});

function initializeApp() {
    console.log('Initializing application...');
    
    // Verify all elements are loaded
    if (!elements.themeToggle) {
        console.error('Theme toggle not found!');
        return;
    }
    
    loadTasksFromStorage();
    setupEventListeners();
    updateDashboard();
    renderTasks();
    updateCategoryCounts();
    setGreeting();
    checkTheme();
    
    console.log('Application initialized successfully!');
    console.log('Total tasks loaded:', tasks.length);
}

// ===== Event Listeners =====
function setupEventListeners() {
    // Theme Toggle
    elements.themeToggle.addEventListener('click', toggleTheme);
    
    // Sidebar Toggle (Mobile)
    elements.sidebarToggle.addEventListener('click', toggleSidebar);
    
    // Navigation
    elements.navItems.forEach(item => {
        item.addEventListener('click', () => switchSection(item.dataset.section));
    });
    
    // Category Filter
    elements.categoryItems.forEach(item => {
        item.addEventListener('click', () => filterByCategory(item.dataset.category));
    });
    
    // Add Task Buttons
    elements.addTaskBtns.forEach(btn => {
        if (btn) btn.addEventListener('click', openTaskModal);
    });
    
    // Modal Controls
    elements.modalClose.addEventListener('click', closeTaskModal);
    elements.cancelBtn.addEventListener('click', closeTaskModal);
    elements.taskModal.addEventListener('click', (e) => {
        if (e.target === elements.taskModal) closeTaskModal();
    });
    
    // Task Form
    elements.taskForm.addEventListener('submit', handleTaskSubmit);
    
    // Search and Filters
    elements.searchInput.addEventListener('input', debounce(handleSearch, 300));
    elements.statusFilter.addEventListener('change', handleStatusFilter);
    elements.priorityFilter.addEventListener('change', handlePriorityFilter);
    elements.sortBy.addEventListener('change', renderTasks);
    
    // Keyboard Shortcuts
    document.addEventListener('keydown', handleKeyboardShortcuts);
}

// ===== Theme Management =====
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Update icon
    const icon = elements.themeToggle.querySelector('i');
    icon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    
    showToast(`${newTheme === 'dark' ? 'Dark' : 'Light'} mode activated`);
}

function checkTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    const icon = elements.themeToggle.querySelector('i');
    icon.className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// ===== Sidebar Management =====
function toggleSidebar() {
    elements.sidebar.classList.toggle('active');
}

// ===== Section Navigation =====
function switchSection(section) {
    currentSection = section;
    
    // Update active nav item
    elements.navItems.forEach(item => {
        item.classList.toggle('active', item.dataset.section === section);
    });
    
    // Update active section
    elements.sections.forEach(sec => {
        sec.classList.toggle('active', sec.id === `${section}Section`);
    });
    
    // Update content based on section
    if (section === 'dashboard') {
        updateDashboard();
    } else if (section === 'analytics') {
        updateAnalytics();
    }
    
    // Close sidebar on mobile
    if (window.innerWidth <= 768) {
        elements.sidebar.classList.remove('active');
    }
}

// ===== Task Management =====
function openTaskModal(isEdit = false, taskId = null) {
    editingTaskId = taskId;
    
    if (isEdit && taskId) {
        const task = tasks.find(t => t.id === taskId);
        if (task) {
            elements.modalTitle.textContent = 'Edit Task';
            elements.taskTitle.value = task.title;
            elements.taskDescription.value = task.description;
            elements.taskCategory.value = task.category;
            elements.taskPriority.value = task.priority;
            elements.taskDueDate.value = task.dueDate || '';
        }
    } else {
        elements.modalTitle.textContent = 'Create New Task';
        elements.taskForm.reset();
        // Set default due date to today
        elements.taskDueDate.value = new Date().toISOString().split('T')[0];
    }
    
    elements.taskModal.classList.add('show');
}

function closeTaskModal() {
    elements.taskModal.classList.remove('show');
    elements.taskForm.reset();
    editingTaskId = null;
}

function handleTaskSubmit(e) {
    e.preventDefault();
    
    const taskData = {
        title: elements.taskTitle.value.trim(),
        description: elements.taskDescription.value.trim(),
        category: elements.taskCategory.value,
        priority: elements.taskPriority.value,
        dueDate: elements.taskDueDate.value,
        completed: false,
        createdAt: new Date().toISOString()
    };
    
    if (editingTaskId) {
        updateTask(editingTaskId, taskData);
        showToast('Task updated successfully!');
    } else {
        createTask(taskData);
        showToast('Task created successfully!');
    }
    
    closeTaskModal();
}

function createTask(taskData) {
    const task = {
        id: generateId(),
        ...taskData
    };
    
    tasks.unshift(task);
    saveTasksToStorage();
    renderTasks();
    updateDashboard();
    updateCategoryCounts();
    animateCounter(elements.totalTasks, tasks.length);
}

function updateTask(taskId, taskData) {
    const index = tasks.findIndex(t => t.id === taskId);
    if (index !== -1) {
        tasks[index] = {
            ...tasks[index],
            ...taskData,
            updatedAt: new Date().toISOString()
        };
        saveTasksToStorage();
        renderTasks();
        updateDashboard();
        updateCategoryCounts();
    }
}

function deleteTask(taskId) {
    if (confirm('Are you sure you want to delete this task?')) {
        tasks = tasks.filter(t => t.id !== taskId);
        saveTasksToStorage();
        renderTasks();
        updateDashboard();
        updateCategoryCounts();
        showToast('Task deleted successfully!');
        animateCounter(elements.totalTasks, tasks.length);
    }
}

function toggleTaskComplete(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        task.completed = !task.completed;
        task.completedAt = task.completed ? new Date().toISOString() : null;
        saveTasksToStorage();
        renderTasks();
        updateDashboard();
        updateCategoryCounts();
        
        if (task.completed) {
            showToast('Task completed! Great job! 🎉');
            animateCounter(elements.completedTasks, getCompletedTasks().length);
        } else {
            showToast('Task marked as incomplete');
        }
    }
}

// ===== Task Rendering =====
function renderTasks() {
    const filteredTasks = getFilteredTasks();
    const sortedTasks = sortTasks(filteredTasks);
    
    elements.tasksContainer.innerHTML = '';
    
    if (sortedTasks.length === 0) {
        elements.emptyState.classList.add('show');
        elements.tasksContainer.style.display = 'none';
    } else {
        elements.emptyState.classList.remove('show');
        elements.tasksContainer.style.display = 'grid';
        
        sortedTasks.forEach(task => {
            const taskCard = createTaskCard(task);
            elements.tasksContainer.appendChild(taskCard);
        });
        
        // Add drag and drop
        initializeDragAndDrop();
    }
    
    // Update recent tasks on dashboard
    updateRecentTasks();
}

function createTaskCard(task) {
    const card = document.createElement('div');
    card.className = `task-card priority-${task.priority} ${task.completed ? 'completed' : ''}`;
    card.setAttribute('data-task-id', task.id);
    card.setAttribute('draggable', 'true');
    
    const dueDate = task.dueDate ? new Date(task.dueDate).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    }) : 'No due date';
    
    const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && !task.completed;
    
    card.innerHTML = `
        <div class="task-header">
            <div class="task-left">
                <h3 class="task-title">${escapeHtml(task.title)}</h3>
                ${task.description ? `<p class="task-description">${escapeHtml(task.description)}</p>` : ''}
                <div class="task-meta">
                    <span class="task-badge badge-category">
                        <i class="fas fa-${getCategoryIcon(task.category)}"></i>
                        ${capitalizeFirst(task.category)}
                    </span>
                    <span class="task-badge badge-priority ${task.priority}">
                        <i class="fas fa-flag"></i>
                        ${capitalizeFirst(task.priority)}
                    </span>
                    <span class="task-badge badge-date ${isOverdue ? 'overdue' : ''}">
                        <i class="fas fa-calendar"></i>
                        ${dueDate}
                    </span>
                </div>
            </div>
            <div class="task-actions">
                <button class="task-action-btn complete" onclick="toggleTaskComplete('${task.id}')" title="${task.completed ? 'Mark as incomplete' : 'Mark as complete'}">
                    <i class="fas fa-${task.completed ? 'undo' : 'check'}"></i>
                </button>
                <button class="task-action-btn edit" onclick="editTask('${task.id}')" title="Edit task">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="task-action-btn delete" onclick="deleteTask('${task.id}')" title="Delete task">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `;
    
    return card;
}

// Make functions globally accessible
window.toggleTaskComplete = toggleTaskComplete;
window.editTask = (taskId) => openTaskModal(true, taskId);
window.deleteTask = deleteTask;

// ===== Drag and Drop =====
function initializeDragAndDrop() {
    const taskCards = document.querySelectorAll('.task-card');
    
    taskCards.forEach(card => {
        card.addEventListener('dragstart', handleDragStart);
        card.addEventListener('dragend', handleDragEnd);
        card.addEventListener('dragover', handleDragOver);
        card.addEventListener('drop', handleDrop);
    });
}

let draggedElement = null;

function handleDragStart(e) {
    draggedElement = this;
    this.style.opacity = '0.5';
    e.dataTransfer.effectAllowed = 'move';
}

function handleDragEnd(e) {
    this.style.opacity = '1';
    
    document.querySelectorAll('.task-card').forEach(card => {
        card.classList.remove('drag-over');
    });
}

function handleDragOver(e) {
    if (e.preventDefault) {
        e.preventDefault();
    }
    
    e.dataTransfer.dropEffect = 'move';
    
    if (this !== draggedElement) {
        this.classList.add('drag-over');
    }
    
    return false;
}

function handleDrop(e) {
    if (e.stopPropagation) {
        e.stopPropagation();
    }
    
    if (draggedElement !== this) {
        const draggedId = draggedElement.getAttribute('data-task-id');
        const targetId = this.getAttribute('data-task-id');
        
        const draggedIndex = tasks.findIndex(t => t.id === draggedId);
        const targetIndex = tasks.findIndex(t => t.id === targetId);
        
        if (draggedIndex !== -1 && targetIndex !== -1) {
            const [draggedTask] = tasks.splice(draggedIndex, 1);
            tasks.splice(targetIndex, 0, draggedTask);
            
            saveTasksToStorage();
            renderTasks();
            showToast('Task order updated');
        }
    }
    
    this.classList.remove('drag-over');
    return false;
}

// ===== Filtering and Searching =====
function filterByCategory(category) {
    currentFilter.category = category;
    
    elements.categoryItems.forEach(item => {
        item.classList.toggle('active', item.dataset.category === category);
    });
    
    renderTasks();
}

function handleSearch(e) {
    currentFilter.search = e.target.value.toLowerCase();
    renderTasks();
}

function handleStatusFilter(e) {
    currentFilter.status = e.target.value;
    renderTasks();
}

function handlePriorityFilter(e) {
    currentFilter.priority = e.target.value;
    renderTasks();
}

function getFilteredTasks() {
    return tasks.filter(task => {
        // Category filter
        if (currentFilter.category !== 'all' && task.category !== currentFilter.category) {
            return false;
        }
        
        // Status filter
        if (currentFilter.status === 'completed' && !task.completed) {
            return false;
        }
        if (currentFilter.status === 'pending' && task.completed) {
            return false;
        }
        
        // Priority filter
        if (currentFilter.priority !== 'all' && task.priority !== currentFilter.priority) {
            return false;
        }
        
        // Search filter
        if (currentFilter.search) {
            const searchLower = currentFilter.search;
            return task.title.toLowerCase().includes(searchLower) ||
                   (task.description && task.description.toLowerCase().includes(searchLower));
        }
        
        return true;
    });
}

function sortTasks(tasksToSort) {
    const sortBy = elements.sortBy.value;
    
    return [...tasksToSort].sort((a, b) => {
        switch (sortBy) {
            case 'date-desc':
                return new Date(b.createdAt) - new Date(a.createdAt);
            case 'date-asc':
                return new Date(a.createdAt) - new Date(b.createdAt);
            case 'priority':
                const priorityOrder = { high: 3, medium: 2, low: 1 };
                return priorityOrder[b.priority] - priorityOrder[a.priority];
            case 'due-date':
                if (!a.dueDate) return 1;
                if (!b.dueDate) return -1;
                return new Date(a.dueDate) - new Date(b.dueDate);
            default:
                return 0;
        }
    });
}

// ===== Dashboard Updates =====
function updateDashboard() {
    const total = tasks.length;
    const completed = getCompletedTasks().length;
    const pending = total - completed;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    // Update stats with animation
    animateCounter(elements.totalTasks, total);
    animateCounter(elements.completedTasks, completed);
    animateCounter(elements.pendingTasks, pending);
    
    elements.completionRate.textContent = `${completionRate}%`;
    
    // Update progress bar
    elements.progressFill.style.width = `${completionRate}%`;
    elements.progressText.textContent = `${completionRate}% Complete`;
    
    updateRecentTasks();
}

function updateRecentTasks() {
    const recentTasks = tasks.slice(0, 5);
    
    elements.recentTasksList.innerHTML = '';
    
    if (recentTasks.length === 0) {
        elements.recentTasksList.innerHTML = '<p style="color: var(--text-secondary); text-align: center;">No tasks yet</p>';
        return;
    }
    
    recentTasks.forEach(task => {
        const taskPreview = document.createElement('div');
        taskPreview.className = 'task-card';
        taskPreview.style.cursor = 'pointer';
        taskPreview.onclick = () => {
            switchSection('tasks');
            setTimeout(() => {
                const taskCard = document.querySelector(`[data-task-id="${task.id}"]`);
                if (taskCard) {
                    taskCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    taskCard.style.animation = 'pulse 0.5s ease';
                }
            }, 100);
        };
        
        taskPreview.innerHTML = `
            <div class="task-header">
                <div class="task-left">
                    <h3 class="task-title" style="font-size: 1rem;">${escapeHtml(task.title)}</h3>
                    <div class="task-meta">
                        <span class="task-badge badge-category">
                            <i class="fas fa-${getCategoryIcon(task.category)}"></i>
                            ${capitalizeFirst(task.category)}
                        </span>
                        <span class="task-badge badge-priority ${task.priority}">
                            ${capitalizeFirst(task.priority)}
                        </span>
                    </div>
                </div>
                ${task.completed ? '<i class="fas fa-check-circle" style="color: var(--success-color); font-size: 1.5rem;"></i>' : ''}
            </div>
        `;
        
        elements.recentTasksList.appendChild(taskPreview);
    });
}

function updateCategoryCounts() {
    const counts = {
        all: tasks.length,
        personal: tasks.filter(t => t.category === 'personal').length,
        study: tasks.filter(t => t.category === 'study').length,
        work: tasks.filter(t => t.category === 'work').length,
        fitness: tasks.filter(t => t.category === 'fitness').length
    };
    
    document.getElementById('countAll').textContent = counts.all;
    document.getElementById('countPersonal').textContent = counts.personal;
    document.getElementById('countStudy').textContent = counts.study;
    document.getElementById('countWork').textContent = counts.work;
    document.getElementById('countFitness').textContent = counts.fitness;
}

// ===== Analytics =====
function updateAnalytics() {
    updateCategoryChart();
    updatePriorityChart();
    updateProductivityStats();
}

function updateCategoryChart() {
    const categories = ['personal', 'study', 'work', 'fitness'];
    const total = tasks.length || 1;
    
    elements.categoryChart.innerHTML = '';
    
    categories.forEach(category => {
        const count = tasks.filter(t => t.category === category).length;
        const percentage = Math.round((count / total) * 100);
        
        const chartItem = document.createElement('div');
        chartItem.className = 'chart-item';
        chartItem.innerHTML = `
            <span class="chart-label">${capitalizeFirst(category)}</span>
            <div class="chart-bar-container">
                <div class="chart-bar" style="width: ${percentage}%">${count}</div>
            </div>
        `;
        
        elements.categoryChart.appendChild(chartItem);
    });
}

function updatePriorityChart() {
    const priorities = ['high', 'medium', 'low'];
    const total = tasks.length || 1;
    
    elements.priorityChart.innerHTML = '';
    
    priorities.forEach(priority => {
        const count = tasks.filter(t => t.priority === priority).length;
        const percentage = Math.round((count / total) * 100);
        
        const chartItem = document.createElement('div');
        chartItem.className = 'chart-item';
        chartItem.innerHTML = `
            <span class="chart-label">${capitalizeFirst(priority)}</span>
            <div class="chart-bar-container">
                <div class="chart-bar" style="width: ${percentage}%">${count}</div>
            </div>
        `;
        
        elements.priorityChart.appendChild(chartItem);
    });
}

function updateProductivityStats() {
    const completed = getCompletedTasks();
    const todayCompleted = getTodayCompletedTasks();
    const avgCompletion = tasks.length > 0 ? Math.round((completed.length / tasks.length) * 100) : 0;
    
    animateCounter(elements.streakDays, calculateStreak());
    animateCounter(elements.totalCompleted, completed.length);
    animateCounter(elements.todayCompleted, todayCompleted.length);
    elements.avgCompletion.textContent = `${avgCompletion}%`;
}

// ===== Helper Functions =====
function getCompletedTasks() {
    return tasks.filter(t => t.completed);
}

function getTodayCompletedTasks() {
    const today = new Date().toDateString();
    return tasks.filter(t => {
        if (!t.completed || !t.completedAt) return false;
        return new Date(t.completedAt).toDateString() === today;
    });
}

function calculateStreak() {
    // Simple streak calculation - can be enhanced
    const completedTasks = getCompletedTasks();
    if (completedTasks.length === 0) return 0;
    
    const today = new Date().toDateString();
    const hasCompletedToday = completedTasks.some(t => 
        t.completedAt && new Date(t.completedAt).toDateString() === today
    );
    
    return hasCompletedToday ? Math.min(completedTasks.length, 30) : 0;
}

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function getCategoryIcon(category) {
    const icons = {
        personal: 'user',
        study: 'book',
        work: 'briefcase',
        fitness: 'dumbbell'
    };
    return icons[category] || 'tasks';
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function setGreeting() {
    const hour = new Date().getHours();
    let greeting = 'Good Evening';
    
    if (hour < 12) greeting = 'Good Morning';
    else if (hour < 18) greeting = 'Good Afternoon';
    
    document.getElementById('userGreeting').textContent = `${greeting}! Let's be productive today`;
}

function animateCounter(element, target) {
    const current = parseInt(element.textContent) || 0;
    
    // If already at target, just set it
    if (current === target) {
        element.textContent = target;
        return;
    }
    
    // Clear any existing animation on this element
    if (element.animationTimer) {
        clearInterval(element.animationTimer);
    }
    
    const increment = target > current ? 1 : -1;
    const duration = 500;
    const steps = Math.abs(target - current);
    
    // If too many steps, just set the value directly
    if (steps === 0 || steps > 100) {
        element.textContent = target;
        return;
    }
    
    const stepDuration = duration / steps;
    
    let count = current;
    element.animationTimer = setInterval(() => {
        count += increment;
        element.textContent = count;
        
        if (count === target) {
            clearInterval(element.animationTimer);
            element.animationTimer = null;
        }
    }, stepDuration);
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===== Notifications =====
function showToast(message, duration = 3000) {
    elements.toastMessage.textContent = message;
    elements.toast.classList.add('show');
    
    setTimeout(() => {
        elements.toast.classList.remove('show');
    }, duration);
}

function showLoading() {
    elements.loadingSpinner.classList.add('show');
}

function hideLoading() {
    elements.loadingSpinner.classList.remove('show');
}

// ===== Local Storage =====
function saveTasksToStorage() {
    try {
        localStorage.setItem('taskflow_tasks', JSON.stringify(tasks));
    } catch (error) {
        console.error('Error saving tasks:', error);
        showToast('Error saving tasks. Storage might be full.');
    }
}

function loadTasksFromStorage() {
    try {
        const stored = localStorage.getItem('taskflow_tasks');
        if (stored) {
            tasks = JSON.parse(stored);
        } else {
            // Load demo tasks for first-time users
            loadDemoTasks();
        }
    } catch (error) {
        console.error('Error loading tasks:', error);
        tasks = [];
    }
}

function loadDemoTasks() {
    tasks = [
        {
            id: generateId(),
            title: 'Welcome to TaskFlow Pro!',
            description: 'Start managing your tasks efficiently. Click the edit button to modify this task or create new ones.',
            category: 'personal',
            priority: 'high',
            dueDate: new Date().toISOString().split('T')[0],
            completed: false,
            createdAt: new Date().toISOString()
        },
        {
            id: generateId(),
            title: 'Complete project documentation',
            description: 'Write comprehensive documentation for the new feature',
            category: 'work',
            priority: 'medium',
            dueDate: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
            completed: false,
            createdAt: new Date().toISOString()
        },
        {
            id: generateId(),
            title: 'Morning workout routine',
            description: '30 minutes cardio and strength training',
            category: 'fitness',
            priority: 'high',
            dueDate: new Date().toISOString().split('T')[0],
            completed: true,
            createdAt: new Date(Date.now() - 86400000).toISOString(),
            completedAt: new Date().toISOString()
        }
    ];
    saveTasksToStorage();
}

// ===== Keyboard Shortcuts =====
function handleKeyboardShortcuts(e) {
    // Ctrl/Cmd + N: New Task
    if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault();
        openTaskModal();
    }
    
    // Escape: Close Modal
    if (e.key === 'Escape') {
        if (elements.taskModal.classList.contains('show')) {
            closeTaskModal();
        }
    }
    
    // Ctrl/Cmd + K: Focus Search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        elements.searchInput.focus();
    }
}

// ===== Export Functionality (Bonus) =====
function exportTasksAsJSON() {
    const dataStr = JSON.stringify(tasks, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `taskflow-backup-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    showToast('Tasks exported successfully!');
}

// Make export function globally accessible
window.exportTasksAsJSON = exportTasksAsJSON;

// ===== Service Worker Registration (PWA Support) =====
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Service worker can be added for offline support
    });
}

console.log('%c TaskFlow Pro Loaded Successfully! ', 'background: #6366f1; color: white; font-size: 16px; padding: 10px;');
console.log('%c Keyboard Shortcuts: ', 'font-weight: bold; font-size: 14px;');
console.log('Ctrl/Cmd + N: New Task');
console.log('Ctrl/Cmd + K: Focus Search');
console.log('Escape: Close Modal');

// Made with Bob
