let taskList = document.getElementById("taskList");

// Load tasks when page opens
window.onload = function () {
    let savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
        taskList.innerHTML = savedTasks;
    }
};

function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value;

    if (task === "") {
        alert("Enter a task");
        return;
    }

    let li = document.createElement("li");

    li.onclick = function () {
        li.classList.toggle("completed");
        saveTasks();
    };

    li.innerHTML = `
        ${task}
        <button onclick="removeTask(this)">❌</button>
    `;

    taskList.appendChild(li);
    input.value = "";

    saveTasks();
}

function removeTask(btn) {
    btn.parentElement.remove();
    saveTasks();
}

function saveTasks() {
    localStorage.setItem("tasks", taskList.innerHTML);
}
