// Had l-code zidiih f l-foq gaa3 dyal ll.js
document.addEventListener("DOMContentLoaded", () => {
    checkUserSession();
    
    // T-7eqqi bli derti event listener dyal add button hna
    const addBtn = document.getElementById('add-task-btn');
    if(addBtn) {
        addBtn.addEventListener('click', addNewTask);
    }
});

function checkUserSession() {
    const authBox = document.getElementById("auth-box");
    if (!authBox) return;

    fetch("check_session.php")
        .then(response => response.json())
        .then(data => {
            if (data.logged_in) {
                // Ila user m-connecti, n-byenlo Logout
                authBox.innerHTML = `
                    <a href="logout.php" class="auth-btn">
                        <i class="fa-solid fa-user-check"></i> ${data.username} (Logout)
                    </a>`;
            } else {
                // Ila guest, n-byenlo Sign In
                authBox.innerHTML = `
                    <a href="auth.php" class="auth-btn">
                        <i class="fa-solid fa-right-to-bracket"></i> Sign In
                    </a>`;
            }
        })
        .catch(err => console.error("Error checking session:", err));
}
document.addEventListener("DOMContentLoaded", () => {
    const dateElement = document.querySelector(".date");
    const daysContainer = document.querySelector(".days");
    const prevBtn = document.querySelector(".prev");
    const nextBtn = document.querySelector(".next");
    
    // Todo UI elements
    const selectedDayLabel = document.getElementById("selected-day-label");
    const tasksContainer = document.getElementById("tasks-container");
    const taskInput = document.getElementById("task-input");
    const addTaskBtn = document.getElementById("add-task-btn");

    let date = new Date();
    let currentMonth = date.getMonth();
    let currentYear = date.getFullYear();
    
    // Keep track of which day is currently selected
    let activeDay = date.getDate(); 

    // Fake database to hold tasks. Format: {"YYYY-MM-DD": ["Task 1", "Task 2"]}
    const todoDatabase = {};

    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    function renderCalendar() {
        dateElement.innerHTML = `${months[currentMonth]} ${currentYear}`;

        const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();
        const lastDay = new Date(currentYear, currentMonth + 1, 0).getDate();
        const prevLastDay = new Date(currentYear, currentMonth, 0).getDate();

        let daysHtml = "";

        // 1. Trailing days from the previous month
        for (let x = firstDayIndex; x > 0; x--) {
            daysHtml += `<div class="prev-date prev-month-day">${prevLastDay - x + 1}</div>`;
        }

        // 2. Days of the current month
        for (let i = 1; i <= lastDay; i++) {
            const isToday = i === new Date().getDate() && 
                            currentMonth === new Date().getMonth() && 
                            currentYear === new Date().getFullYear();

            // Check if this specific loop day matches the user's active/selected day
            const isActive = i === activeDay;

            let classes = [];
            if (isToday) classes.push("today");
            if (isActive) classes.push("active");

            daysHtml += `<div class="${classes.join(" ")}" data-day="${i}">${i}</div>`;
        }

        // 3. Leading days of the next month
        const totalSlots = 42;
        const currentFilledSlots = firstDayIndex + lastDay;
        const nextDaysCount = totalSlots - currentFilledSlots;

        for (let j = 1; j <= nextDaysCount; j++) {
            daysHtml += `<div class="prev-date next-month-day">${j}</div>`;
        }

        daysContainer.innerHTML = daysHtml;
        
        // Render the tasks for whatever the current active day is
        renderTasks();
    }

    // Helper to format key for our database object (e.g., "2026-5-19")
    function getDateKey() {
        return `${currentYear}-${currentMonth}-${activeDay}`;
    }

    // Function to render tasks for the selected active day
    function renderTasks() {
        selectedDayLabel.innerHTML = `${activeDay} ${months[currentMonth]} ${currentYear}`;
        const dateKey = getDateKey();
        const dayTasks = todoDatabase[dateKey] || [];

        if (dayTasks.length === 0) {
            tasksContainer.innerHTML = `<p class="no-tasks">No tasks for this day.</p>`;
        } else {
            let taskHtml = "";
            dayTasks.forEach(task => {
                taskHtml += `<div class="task-item">${task}</div>`;
            });
            tasksContainer.innerHTML = taskHtml;
        }
    }

    // Navigation functions
    function goToPrevMonth() {
        currentMonth--;
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        activeDay = 1; // Default to 1st day when shifting months
        renderCalendar();
    }

    function goToNextMonth() {
        currentMonth++;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        activeDay = 1; // Default to 1st day when shifting months
        renderCalendar();
    }

    // Arrow click events
    prevBtn.addEventListener("click", goToPrevMonth);
    nextBtn.addEventListener("click", goToNextMonth);

    // Clicking day grid elements
    daysContainer.addEventListener("click", (e) => {
        if (e.target.classList.contains("prev-month-day")) {
            goToPrevMonth();
        } 
        else if (e.target.classList.contains("next-month-day")) {
            goToNextMonth();
        }
        // Clicked a normal day inside the current month
        else if (e.target.hasAttribute("data-day")) {
            activeDay = parseInt(e.target.getAttribute("data-day"));
            
            // Remove "active" class from previous selection, add to new one
            document.querySelectorAll(".days div").forEach(day => day.classList.remove("active"));
            e.target.classList.add("active");
            
            renderTasks();
        }
    });

    // Add a new task functionality
    function addNewTask() {
        const taskText = taskInput.value.trim();
        if (taskText === "") return;

        const dateKey = getDateKey();
        
        // Initialize array for this date if it doesn't exist yet
        if (!todoDatabase[dateKey]) {
            todoDatabase[dateKey] = [];
        }

        // Add task text to our temporary array database
        todoDatabase[dateKey].push(taskText);
        taskInput.value = ""; // Clear text box
        
        renderTasks(); // Refresh list layout
    }

    addTaskBtn.addEventListener("click", addNewTask);
    taskInput.addEventListener("keyup", (e) => {
        if (e.key === "Enter") addNewTask();
    });

    renderCalendar();
});