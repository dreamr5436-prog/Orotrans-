// Todo App with Local Storage

class TodoApp {
  constructor() {
    this.todos = [];
    this.currentFilter = 'all';
    this.storageKey = 'orotrans_todos';
    this.init();
  }

  init() {
    this.loadTodos();
    this.setupEventListeners();
    this.render();
  }

  // Setup event listeners
  setupEventListeners() {
    // Form submission
    document.getElementById('todo-form').addEventListener('submit', (e) => {
      e.preventDefault();
      this.addTodo();
    });

    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        this.currentFilter = e.target.dataset.filter;
        this.render();
      });
    });

    // Clear buttons
    document.getElementById('clear-completed-btn').addEventListener('click', () => {
      this.clearCompleted();
    });

    document.getElementById('clear-all-btn').addEventListener('click', () => {
      if (confirm('Are you sure you want to delete all tasks?')) {
        this.clearAll();
      }
    });
  }

  // Add a new todo
  addTodo() {
    const input = document.getElementById('todo-input');
    const text = input.value.trim();

    if (!text) {
      alert('Please enter a task!');
      return;
    }

    const todo = {
      id: Date.now(),
      text: text,
      completed: false,
      createdAt: new Date().toLocaleDateString(),
      priority: 'medium'
    };

    this.todos.unshift(todo);
    input.value = '';
    this.saveTodos();
    this.render();
  }

  // Toggle todo completion
  toggleTodo(id) {
    const todo = this.todos.find(t => t.id === id);
    if (todo) {
      todo.completed = !todo.completed;
      this.saveTodos();
      this.render();
    }
  }

  // Delete a todo
  deleteTodo(id) {
    const index = this.todos.findIndex(t => t.id === id);
    if (index > -1) {
      const item = document.querySelector(`[data-id="${id}"]`);
      item.classList.add('removing');
      
      setTimeout(() => {
        this.todos.splice(index, 1);
        this.saveTodos();
        this.render();
      }, 300);
    }
  }

  // Clear all completed todos
  clearCompleted() {
    this.todos = this.todos.filter(t => !t.completed);
    this.saveTodos();
    this.render();
  }

  // Clear all todos
  clearAll() {
    this.todos = [];
    this.saveTodos();
    this.render();
  }

  // Get filtered todos
  getFilteredTodos() {
    switch (this.currentFilter) {
      case 'active':
        return this.todos.filter(t => !t.completed);
      case 'completed':
        return this.todos.filter(t => t.completed);
      default:
        return this.todos;
    }
  }

  // Update stats
  updateStats() {
    const total = this.todos.length;
    const completed = this.todos.filter(t => t.completed).length;
    const pending = total - completed;

    document.getElementById('total-count').textContent = total;
    document.getElementById('completed-count').textContent = completed;
    document.getElementById('pending-count').textContent = pending;
  }

  // Render the todo list
  render() {
    const todoList = document.getElementById('todo-list');
    const emptyState = document.getElementById('empty-state');
    const filteredTodos = this.getFilteredTodos();

    todoList.innerHTML = '';

    if (this.todos.length === 0 || filteredTodos.length === 0) {
      emptyState.classList.remove('hidden');
      if (this.todos.length === 0) {
        emptyState.innerHTML = '✨ No tasks yet. Add one to get started!';
      } else {
        emptyState.innerHTML = '✨ No tasks in this category.';
      }
    } else {
      emptyState.classList.add('hidden');
    }

    filteredTodos.forEach(todo => {
      const li = document.createElement('li');
      li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
      li.dataset.id = todo.id;

      li.innerHTML = `
        <input 
          type="checkbox" 
          class="todo-checkbox" 
          ${todo.completed ? 'checked' : ''}
          onchange="todoApp.toggleTodo(${todo.id})"
        />
        <div style="flex: 1;">
          <div class="todo-text">${this.escapeHtml(todo.text)}</div>
          <div class="todo-date">${todo.createdAt}</div>
        </div>
        <span class="todo-priority priority-${todo.priority}">${todo.priority}</span>
        <button class="btn-delete" onclick="todoApp.deleteTodo(${todo.id})">
          ✕
        </button>
      `;

      todoList.appendChild(li);
    });

    this.updateStats();
  }

  // Escape HTML to prevent XSS
  escapeHtml(text) {
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
  }

  // Save todos to localStorage
  saveTodos() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.todos));
  }

  // Load todos from localStorage
  loadTodos() {
    const stored = localStorage.getItem(this.storageKey);
    this.todos = stored ? JSON.parse(stored) : [];
  }
}

// Initialize the app when DOM is ready
let todoApp;
document.addEventListener('DOMContentLoaded', () => {
  todoApp = new TodoApp();
});
