/*const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const completedList = document.getElementById("completedList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
  taskList.innerHTML = "";
  completedList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "task-item" + (task.completed ? " completed" : "");
    
    li.innerHTML = `
      <span>${task.text} <small>(${task.date})</small></span>
      <div class="task-actions">
        <button class="edit-btn" onclick="editTask(${index})">Edit</button>
        <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
        <button class="complete-btn" onclick="toggleComplete(${index})">
          ${task.completed ? "Undo" : "Done"}
        </button>
      </div>
    `;

    if (task.completed) {
      completedList.appendChild(li);
    } else {
      taskList.appendChild(li);
    }
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

addTaskBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  const date = taskDate.value;

  if (!text) {
    alert("Please enter a task!");
    return;
  }

  tasks.push({ text, date, completed: false });
  taskInput.value = "";
  taskDate.value = "";

  renderTasks();
});

function editTask(index) {
  const newTask = prompt("Edit task:", tasks[index].text);
  if (newTask !== null) {
    tasks[index].text = newTask.trim();
    renderTasks();
  }
}

function deleteTask(index) {
  if (confirm("Are you sure you want to delete this task?")) {
    tasks.splice(index, 1);
    renderTasks();
  }
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

// Initial render
renderTasks();
const searchInput = document.getElementById("searchInput");
const filter = document.getElementById("filter");

function renderTasks() {
  taskList.innerHTML = "";

  let filteredTasks = tasks.filter(task => {
    // Apply filter
    if (filter.value === "completed" && !task.completed) return false;
    if (filter.value === "pending" && task.completed) return false;

    // Apply search
    if (!task.text.toLowerCase().includes(searchInput.value.toLowerCase())) {
      return false;
    }

    return true;
  });

  filteredTasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = `task-item ${task.completed ? "completed" : ""}`;

    li.innerHTML = `
      <span>${task.text} - <small>${task.date} ${task.time}</small></span>
      <div class="task-actions">
        <button class="complete-btn">${task.completed ? "Undo" : "Complete"}</button>
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
      </div>
    `;

    // Button events
    li.querySelector(".complete-btn").addEventListener("click", () => {
      tasks[index].completed = !tasks[index].completed;
      saveTasks();
      renderTasks();
    });

    li.querySelector(".edit-btn").addEventListener("click", () => {
      const newText = prompt("Edit task:", task.text);
      if (newText) tasks[index].text = newText;
      saveTasks();
      renderTasks();
    });

    li.querySelector(".delete-btn").addEventListener("click", () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    });

    taskList.appendChild(li);
  });
}*/
