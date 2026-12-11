const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const emptyMessage = document.getElementById("emptyMessage");

let tasks = [];

try {
  const savedTasks = JSON.parse(localStorage.getItem("todoTasks") || "[]");
  if (Array.isArray(savedTasks)) {
    tasks = savedTasks.filter(task =>
      task && typeof task.text === "string" &&
      typeof task.completed === "boolean"
    );
  }
} catch (error) {
  tasks = [];
}

function saveTasks() {
  localStorage.setItem("todoTasks", JSON.stringify(tasks));
}

function displayTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "task-item";
    if (task.completed) li.classList.add("completed");

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = task.text;

    const completeBtn = document.createElement("button");
    completeBtn.className = "complete-btn";
    completeBtn.textContent = task.completed ? "Undo" : "Done";
    completeBtn.addEventListener("click", () => toggleTask(index));

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => deleteTask(index));

    li.append(span, completeBtn, deleteBtn);
    taskList.appendChild(li);
  });

  updateTaskCount();
  emptyMessage.style.display = tasks.length === 0 ? "block" : "none";
}

function addTask() {
  const text = taskInput.value.trim();
  if (!text) {
    alert("Please enter a task!");
    return;
  }

  tasks.push({ text, completed: false });
  saveTasks();
  displayTasks();
  taskInput.value = "";
  taskInput.focus();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  displayTasks();
}

function deleteTask(index) {
  if (confirm("Are you sure you want to delete this task?")) {
    tasks.splice(index, 1);
    saveTasks();
    displayTasks();
  }
}

function updateTaskCount() {
  const completed = tasks.filter(task => task.completed).length;
  taskCount.textContent = `${completed}/${tasks.length} completed`;
}

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keydown", event => {
  if (event.key === "Enter") addTask();
});

displayTasks();
