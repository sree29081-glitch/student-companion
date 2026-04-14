let tasks = [];

// DATE
let today = new Date();
document.getElementById("date").textContent = "📅 " + today.toDateString();

// ADD TASK
function addTask() {
    let input = document.getElementById("taskInput");
    let text = input.value;

    if (text === "") return;

    tasks.push({text: text, done: false});
    input.value = "";
    renderTasks();
}

// RENDER TASKS
function renderTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");
        li.textContent = task.text;

        if (task.done) {
            li.style.textDecoration = "line-through";
        }

        li.onclick = () => {
            task.done = !task.done;
            renderTasks();
        };

        list.appendChild(li);
    });

    updateProgress();
}

// PROGRESS
function updateProgress() {
    let done = tasks.filter(t => t.done).length;
    let total = tasks.length;

    let percent = total === 0 ? 0 : (done / total) * 100;

    document.getElementById("progressBar").style.width = percent + "%";
}

// TIMER
let time = 1500;
let interval = null;

function startTimer() {
    if (interval) return;

    interval = setInterval(() => {
        let min = Math.floor(time / 60);
        let sec = time % 60;

        document.getElementById("timer").textContent =
            min + ":" + (sec < 10 ? "0" : "") + sec;

        time--;

        if (time < 0) {
            clearInterval(interval);
            interval = null;
            alert("Time's up!");
        }
    }, 1000);
}

function resetTimer() {
    clearInterval(interval);
    interval = null;
    time = 1500;
    document.getElementById("timer").textContent = "25:00";
}