// ============================================================
// 🔄 DYNAMIC LIST BUILDER — Loops + DOM Activity
// ============================================================

// ╔══════════════════════════════════════════════════════╗
// ║  FEATURE 1: Task List (for loop)                     ║
// ╚══════════════════════════════════════════════════════╝

const tasks = [];

// TODO 1: Add a click event listener to moodBtn.
//         Inside, grab the value from moodInput,
//         convert it to lowercase, and store in a variable called "mood".
// YOUR CODE HERE




const taskInput = document.querySelector('#task-input');
const addTaskBtn = document.querySelector('#add-task-btn');
const taskList = document.querySelector('#task-list');
const clearTasksBtn = document.querySelector('#clear-tasks-btn');

// TODO 2: Use a switch statement on "mood".
//         Cases: "happy" → "😊 Glad to hear it!"
//                "sad"   → "😢 Hope your day gets better!"
//                "angry" → "😤 Take a deep breath!"
//         Default:        → "🤔 Interesting mood!"
//         Store the result in a variable called "message".
// YOUR CODE HERE
function renderTasks() {
    if (tasks.length === 0) {
        taskList.innerHTML = '<span class="placeholder">Your tasks will appear here...</span>';
        return;
    }

    let html = "";
    for (let i = 0; i < tasks.length; i++) {
        html += `<div class="list-item">
            <span><span class="num">${i + 1}.</span> ${tasks[i]}</span>
        </div>`;
    }
    taskList.innerHTML = html;
}

// TODO 3: Set moodResult.textContent to the message.
addTaskBtn.addEventListener("click", function () {
    const task = taskInput.value;
    if (task !== "") {
        tasks.push(task);
        taskInput.value = "";
        renderTasks();
    }
});

clearTasksBtn.addEventListener("click", function () {
    tasks.length = 0;
    renderTasks();
});


// ╔══════════════════════════════════════════════════════╗
// ║  FEATURE 2: Countdown Generator (while loop)         ║
// ╚══════════════════════════════════════════════════════╝

// TODO 4: Write a for loop that counts from 1 to 5.
//         Inside the loop, log each number to the console.
const countdownInput = document.querySelector('#countdown-input');
const countdownBtn = document.querySelector('#countdown-btn');
const countdownDisplay = document.querySelector('#countdown-display');

// TODO 5: Write a for loop that counts DOWN from 10 to 1.
//         Log each number. Use i-- to decrement.
countdownBtn.addEventListener("click", function () {
    let num = Number(countdownInput.value);

    let html = "";
    html += '<div class="countdown-grid">';

    while (num >= 1) {
        let color;
        if (num > 10) {
            color = "var(--purple)";
        } else if (num > 5) {
            color = "var(--blue)";
        } else if (num > 3) {
            color = "var(--yellow)";
        } else {
            color = "var(--red)";
        }

        html += `<div class="countdown-tile" style="background:${color}; color:var(--bg);">${num}</div>`;
        num--;
    }

    html += '</div>';
    countdownDisplay.innerHTML = html;
});


// ╔══════════════════════════════════════════════════════╗
// ║  FEATURE 3: Student Roster (for...of)                ║
// ╚══════════════════════════════════════════════════════╝

// TODO 6: Write a for loop that prints only EVEN numbers from 2 to 20.
//         Hint: start at 2 and increment by 2 (i += 2).
const students = ["Alice", "Bob", "Carlos", "Diana", "Ethan", "Fiona"];

// TODO 7: Create a variable "countdown" set to 5.
//         Write a while loop that logs "T-minus {countdown}..."
//         and decrements countdown each iteration.
//         After the loop, log "🚀 Liftoff!"
const loadRosterBtn = document.querySelector('#load-roster-btn');
const rosterDisplay = document.querySelector('#roster-display');

// TODO 8: Simulated dice roller!
//         Create a variable "roll" set to 0 and "attempts" set to 0.
//         Use a while loop that keeps rolling until roll === 6.
//         Inside: roll = Math.ceil(Math.random() * 6); attempts++;
//         After the loop, log how many attempts it took.
loadRosterBtn.addEventListener("click", function () {
    let html = "";
    html += '<div class="roster-grid">';

    for (const student of students) {
        const initial = student[0];
        const colors = ["var(--accent)", "var(--purple)", "var(--yellow)", "var(--red)", "var(--blue)"];
        const colorIndex = student.charCodeAt(0) % colors.length;
        const bgColor = colors[colorIndex];

        html += `<div class="roster-card">
            <div class="avatar" style="background:${bgColor}; color:var(--bg);">${initial}</div>
            <div class="name">${student}</div>
            <div class="role">Student</div>
        </div>`;
    }

    html += '</div>';
    rosterDisplay.innerHTML = html;
});


// ╔══════════════════════════════════════════════════════╗
// ║  FEATURE 4 — BONUS: Filtered Emoji Gallery (forEach) ║
// ╚══════════════════════════════════════════════════════╝

// TODO 9: Write a for...of loop that logs each fruit.
//         Use: for (const fruit of fruits) { ... }
const items = [
    { emoji: "🍕", name: "Pizza",      category: "food"   },
    { emoji: "🍔", name: "Burger",     category: "food"   },
    { emoji: "🌮", name: "Taco",       category: "food"   },
    { emoji: "🐶", name: "Dog",        category: "animal" },
    { emoji: "🐱", name: "Cat",        category: "animal" },
    { emoji: "🐸", name: "Frog",       category: "animal" },
    { emoji: "⚽", name: "Soccer",     category: "sport"  },
    { emoji: "🏀", name: "Basketball", category: "sport"  },
    { emoji: "🏈", name: "Football",   category: "sport"  },
];

const galleryDisplay = document.querySelector("#gallery-display");
const filterBtns = document.querySelectorAll(".filter-btn");

// TODO 10: Use a for...of loop to calculate the TOTAL of all scores.
//          Create a variable "total" set to 0 before the loop.
//          Inside the loop, add each score to total.
//          After the loop, log the total AND the average (total / scores.length).
function renderGallery(filter) {
    let html = "";
    html += '<div class="roster-grid">';

    items.forEach(function (item) {
        if (filter === "all" || item.category === filter) {
            html += `<div class="roster-card">
                <div style="font-size:2rem; margin-bottom:0.5rem;">${item.emoji}</div>
                <div class="name">${item.name}</div>
                <div class="role">${item.category}</div>
            </div>`;
        }
    });

    html += '</div>';
    galleryDisplay.innerHTML = html;
}

filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
        filterBtns.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        const filter = btn.getAttribute("data-filter");
        renderGallery(filter);
    });
});

renderGallery("all");