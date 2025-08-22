class TodoApp {
  constructor() {
    this.todos = JSON.parse(localStorage.getItem("todos")) || []
    this.currentFilter = "all"
    this.init()
  }

  init() {
    this.bindEvents()
    this.render()
  }

  bindEvents() {
    const form = document.getElementById("todoForm")
    const filterButtons = document.querySelectorAll(".filter-btn")

    form.addEventListener("submit", (e) => this.handleSubmit(e))

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", (e) => this.handleFilter(e))
    })
  }

  handleSubmit(e) {
    e.preventDefault()

    const todoInput = document.getElementById("todoInput")
    const dateInput = document.getElementById("dateInput")

    const todoText = todoInput.value.trim()
    const todoDate = dateInput.value

    if (!todoText || !todoDate) {
      alert("Please fill in both task and date fields")
      return
    }

    const newTodo = {
      id: Date.now(),
      text: todoText,
      date: todoDate,
      completed: false,
      createdAt: new Date().toISOString(),
    }

    this.todos.push(newTodo)
    this.saveTodos()
    this.render()

    // Reset form
    todoInput.value = ""
    dateInput.value = ""
    todoInput.focus()
  }

  handleFilter(e) {
    const filterButtons = document.querySelectorAll(".filter-btn")
    filterButtons.forEach((btn) => btn.classList.remove("active"))

    e.target.classList.add("active")
    this.currentFilter = e.target.dataset.filter
    this.render()
  }

  toggleComplete(id) {
    this.todos = this.todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo))
    this.saveTodos()
    this.render()
  }

  deleteTodo(id) {
    if (confirm("Are you sure you want to delete this task?")) {
      this.todos = this.todos.filter((todo) => todo.id !== id)
      this.saveTodos()
      this.render()
    }
  }

  getFilteredTodos() {
    switch (this.currentFilter) {
      case "completed":
        return this.todos.filter((todo) => todo.completed)
      case "pending":
        return this.todos.filter((todo) => !todo.completed)
      default:
        return this.todos
    }
  }

  formatDate(dateString) {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  render() {
    const todoList = document.getElementById("todoList")
    const filteredTodos = this.getFilteredTodos()

    if (filteredTodos.length === 0) {
      todoList.innerHTML = '<div class="no-tasks">No tasks found</div>'
      return
    }

    todoList.innerHTML = filteredTodos
      .map(
        (todo) => `
            <div class="todo-item">
                <div class="todo-text ${todo.completed ? "completed" : ""}">${todo.text}</div>
                <div class="todo-date">${this.formatDate(todo.date)}</div>
                <div class="status-badge ${todo.completed ? "status-completed" : "status-pending"}">
                    ${todo.completed ? "Completed" : "Pending"}
                </div>
                <div class="todo-actions">
                    <button class="action-btn complete-btn" onclick="todoApp.toggleComplete(${todo.id})">
                        ${todo.completed ? "Undo" : "Complete"}
                    </button>
                    <button class="action-btn delete-btn" onclick="todoApp.deleteTodo(${todo.id})">
                        Delete
                    </button>
                </div>
            </div>
        `,
      )
      .join("")
  }

  saveTodos() {
    localStorage.setItem("todos", JSON.stringify(this.todos))
  }
}

// Initialize the app when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  window.todoApp = new TodoApp()
})
