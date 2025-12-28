let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* Add task */
addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", e => {
  if (e.key === "Enter") addTask();
});

function addTask() {
  if (!taskInput.value.trim()) return;

  tasks.push({
    id: Date.now(),
    text: taskInput.value.trim(),
    completed: false
  });

  saveTasks();
  renderTasks();
  taskInput.value = "";
}

/* Render tasks */
function renderTasks(filter = "all") {
  taskList.innerHTML = "";

  let filteredTasks = tasks;

  if (filter === "active") {
    filteredTasks = tasks.filter(t => !t.completed);
  }

  if (filter === "completed") {
    filteredTasks = tasks.filter(t => t.completed);
  }

  if (filteredTasks.length === 0) {
    taskList.innerHTML = `<p class="empty">No tasks here</p>`;
    return;
  }

  filteredTasks
    .sort((a, b) => a.completed - b.completed)
    .forEach(createTaskElement);
}

/* Create task element */
function createTaskElement(task) {
  const taskItem = document.createElement("div");
  taskItem.className = "task-item";
  if (task.completed) taskItem.classList.add("completed");

  const left = document.createElement("div");
  left.className = "task-left";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;

  const span = document.createElement("span");
  span.textContent = task.text;

  checkbox.addEventListener("change", () => {
    task.completed = checkbox.checked;
    saveTasks();
    renderTasks();
  });

  left.append(checkbox, span);

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "delete-btn";

  deleteBtn.addEventListener("click", () => {
    tasks = tasks.filter(t => t.id !== task.id);
    saveTasks();
    renderTasks();
  });

  taskItem.append(left, deleteBtn);
  taskList.appendChild(taskItem);
}

/* Initial load */
renderTasks();

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    // remove active state from all buttons
    filterButtons.forEach(b => b.classList.remove("active"));

    // add active to clicked button
    btn.classList.add("active");

    // render based on filter
    renderTasks(btn.dataset.filter);
  });
});
