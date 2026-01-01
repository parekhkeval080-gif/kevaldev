function addTask() {
    var task = document.getElementById("taskInput").value;

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    createTask(task);
    saveTasks();
    document.getElementById("taskInput").value = "";
}

function createTask(task) {
    var li = document.createElement("li");
    li.innerText = task;

    li.onclick = function () {
        this.classList.toggle("done");
        saveTasks();
    };

    document.getElementById("taskList").appendChild(li);
}

function saveTasks() {
    var tasks = [];
    document.querySelectorAll("#taskList li").forEach(function (li) {
        tasks.push({
            text: li.innerText,
            done: li.classList.contains("done")
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    var tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(function (task) {
        var li = document.createElement("li");
        li.innerText = task.text;

        if (task.done) {
            li.classList.add("done");
        }

        li.onclick = function () {
            this.classList.toggle("done");
            saveTasks();
        };

        document.getElementById("taskList").appendChild(li);
    });
}

loadTasks();
