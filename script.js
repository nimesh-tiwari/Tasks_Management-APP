const colFirst = document.querySelector("#todo");
const colSec = document.querySelector("#pending");
const colThird = document.querySelector("#finished");
const btn = document.querySelector(".addTasks");
const newTask = document.querySelector(".add");
const append = document.querySelector(".append");
const input = document.querySelector("input");
const txt = document.querySelector("textarea");
const back = document.querySelector(".bg");

let cols = [colFirst, colSec, colThird];
let draggedElement;

// --- 1. SAVE DATA FUNCTION ---
// Ye function har baar poore board ko scan karke storage update karega
function saveData() {
    let taskData = {};
    cols.forEach(col => {
        const taskBlocks = col.querySelectorAll(".block");
        const count = col.querySelector(".right");
        
        // Data extract karna
        taskData[col.id] = Array.from(taskBlocks).map(t => {
            return {
                title: t.querySelector("h2").textContent,
                desc: t.querySelector("p").textContent
            };
        });
        // Counter update karna
        count.textContent = taskBlocks.length;
    });
    localStorage.setItem("tasks", JSON.stringify(taskData));
}

// --- 2. CREATE TASK ELEMENT ---
// Task banane ka common tarika (Add aur Load dono ke liye)
function createTask(title, desc, column) {
    const div = document.createElement("div");
    div.classList.add("block");
    div.setAttribute("draggable", "true");
    div.innerHTML = `
        <h2>${title}</h2>
        <p>${desc}</p>
        <button class="delete-btn" id="delete">Delete</button>
    `;

    column.appendChild(div);

    // Drag Start
    div.addEventListener("dragstart", () => {
        draggedElement = div;
    });

    // Delete Logic
    div.querySelector(".delete-btn").addEventListener("click", () => {
        div.remove();
        saveData(); // Delete ke baad save
    });
}

// --- 3. LOAD DATA ON REFRESH ---
if (localStorage.getItem("tasks")) {
    const data = JSON.parse(localStorage.getItem("tasks"));
    for (let colId in data) {
        const column = document.getElementById(colId);
        data[colId].forEach(task => {
            createTask(task.title, task.desc, column);
        });
    }
}

// --- 4. DRAG & DROP LOGIC ---
cols.forEach(column => {
    column.addEventListener("dragover", (e) => e.preventDefault());

    column.addEventListener("dragenter", (e) => {
        e.preventDefault();
        column.classList.add("hover");
    });

    column.addEventListener("dragleave", () => {
        column.classList.remove("hover");
    });

    column.addEventListener("drop", (e) => {
        e.preventDefault();
        column.appendChild(draggedElement);
        column.classList.remove("hover");
        saveData(); // Drop ke baad save
    });
});

// --- 5. ADD TASK BUTTONS ---
btn.addEventListener("click", () => newTask.style.visibility = "visible");

back.addEventListener("click", () => newTask.style.visibility = "hidden");

const alerts = [
    "Arey chutiye, task to bhar laude",
    "Input bhar madrchod",
    "bhosdike, task baap bharega",
    "Task to bhar de bhai jindagi ko khali hai hi"
];

append.addEventListener("click", () => {
    let inpVal = input.value.trim();
    let txtVal = txt.value.trim();

    if (inpVal !== "" && txtVal !== "") {
        createTask(inpVal, txtVal, colFirst);
        saveData(); // Add ke baad save
        
        input.value = "";
        txt.value = "";
        newTask.style.visibility = "hidden";
    } else {
        let randomIndex = Math.floor(Math.random() * alerts.length);
        alert(alerts[randomIndex]);
    }
});