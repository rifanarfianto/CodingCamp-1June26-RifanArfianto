const greeting = document.getElementById("greeting");
const datetime = document.getElementById("datetime");
const themeBtn = document.getElementById("themeBtn");
const nameBtn = document.getElementById("nameBtn");

function updateTime() {

    let now = new Date();

    let hour = now.getHours();

    let name = localStorage.getItem("name");

    if (!name) {
        name = prompt("Masukkan nama kamu:");
        localStorage.setItem("name", name);
    }

    let text;

    if (hour < 12) {
        text = "Good Morning";
    }
    else if (hour < 18) {
        text = "Good Afternoon";
    }
    else {
        text = "Good Evening";
    }

    greeting.innerHTML = `${text}, ${name}`;

    datetime.innerHTML = now.toLocaleString();

}

setInterval(updateTime, 1000);

updateTime();

themeBtn.onclick = () => {
    document.body.classList.toggle("dark");
};

nameBtn.onclick = () => {

    let newName = prompt("Masukkan nama baru:");

    if (newName) {
        localStorage.setItem("name", newName);
        updateTime();
    }

};

// ===== POMODORO TIMER =====

const pomodoroInput = document.getElementById("pomodoroInput");
const timerDisplay = document.getElementById("timer");

const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");

let timer;
let timeLeft = pomodoroInput.value * 60;

function updateTimerDisplay() {

    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    timerDisplay.textContent =
        `${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}`;
}

updateTimerDisplay();

startBtn.onclick = () => {

    clearInterval(timer);

    timer = setInterval(() => {

        if(timeLeft > 0){
            timeLeft--;
            updateTimerDisplay();
        }

    },1000);

};

stopBtn.onclick = () => {
    clearInterval(timer);
};

resetBtn.onclick = () => {

    clearInterval(timer);

    timeLeft = pomodoroInput.value * 60;

    updateTimerDisplay();

};

pomodoroInput.addEventListener("change", () => {

    timeLeft = pomodoroInput.value * 60;

    updateTimerDisplay();

});

// ===== TO DO LIST =====

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        if (task.done) {
            li.classList.add("done");
        }

        li.innerHTML = `
            <input type="checkbox" ${task.done ? "checked" : ""}>

            <span>${task.text}</span>

            <button class="editBtn">Edit</button>

            <button class="deleteBtn">Delete</button>
        `;

        // Checkbox selesai
        const checkbox = li.querySelector("input");

        checkbox.addEventListener("change", () => {

            tasks[index].done = checkbox.checked;

            saveTasks();

            renderTasks();

        });

        // Tombol edit
        const editBtn = li.querySelector(".editBtn");

        editBtn.addEventListener("click", () => {

            const newText = prompt(
                "Edit tugas:",
                task.text
            );

            if (newText && newText.trim() !== "") {

                tasks[index].text = newText;

                saveTasks();

                renderTasks();
            }

        });

        // Tombol delete
        const deleteBtn = li.querySelector(".deleteBtn");

        deleteBtn.addEventListener("click", () => {

            tasks.splice(index, 1);

            saveTasks();

            renderTasks();

        });

        taskList.appendChild(li);

    });

}

addTaskBtn.addEventListener("click", () => {

    const text = taskInput.value.trim();

    if(text === "") return;

    tasks.push({
        text: text,
        done: false
    });

    saveTasks();

    renderTasks();

    taskInput.value = "";

});

renderTasks();

// ===== QUICK LINKS =====

const linkName = document.getElementById("linkName");
const linkUrl = document.getElementById("linkUrl");
const addLinkBtn = document.getElementById("addLinkBtn");
const linkList = document.getElementById("linkList");

let links = JSON.parse(localStorage.getItem("links")) || [];

function saveLinks() {
    localStorage.setItem(
        "links",
        JSON.stringify(links)
    );
}

function renderLinks() {

    linkList.innerHTML = "";

    links.forEach((link, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
            <a href="${link.url}"
               target="_blank">
               ${link.name}
            </a>

            <button class="deleteLinkBtn">
                Delete
            </button>
        `;

        const deleteBtn =
            li.querySelector(".deleteLinkBtn");

        deleteBtn.addEventListener("click", () => {

            links.splice(index, 1);

            saveLinks();

            renderLinks();

        });

        linkList.appendChild(li);

    });

}

addLinkBtn.addEventListener("click", () => {

    const name = linkName.value.trim();
    const url = linkUrl.value.trim();

    if (!name || !url) return;

    links.push({
        name,
        url
    });

    saveLinks();

    renderLinks();

    linkName.value = "";
    linkUrl.value = "";

});

renderLinks();