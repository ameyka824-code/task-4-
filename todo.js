const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Display Tasks
function displayTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        li.style.listStyle = "none";
        li.style.background = "#1e293b";
        li.style.padding = "15px";
        li.style.margin = "10px 0";
        li.style.borderRadius = "10px";
        li.style.display = "flex";
        li.style.justifyContent = "space-between";
        li.style.alignItems = "center";

        const span = document.createElement("span");
        span.innerText = task.text;

        if (task.completed) {
            span.style.textDecoration = "line-through";
            span.style.color = "lightgreen";
        }

        span.onclick = () => {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
        };

        const delBtn = document.createElement("button");
        delBtn.innerText = "Delete";

        delBtn.onclick = () => {
            tasks.splice(index, 1);
            saveTasks();
        };

        li.appendChild(span);
        li.appendChild(delBtn);

        taskList.appendChild(li);

    });
}

// Add Task
function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task.");
        return;
    }

    tasks.push({
        text: text,
        completed: false
    });

    taskInput.value = "";

    saveTasks();
}

// Save Local Storage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}

// Load Tasks
displayTasks();