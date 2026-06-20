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

    // Database to hold tasks. Format: {"YYYY-MM-DD": ["Task 1", "Task 2"]}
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
            const dayValue = prevLastDay - x + 1;
            daysHtml += `<div class="prev-date prev-month-day" data-day="${dayValue}">${dayValue}</div>`;
        }

        // 2. Days of the current month
        for (let i = 1; i <= lastDay; i++) {
            const isToday = i === new Date().getDate() && 
                            currentMonth === new Date().getMonth() && 
                            currentYear === new Date().getFullYear();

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
            daysHtml += `<div class="prev-date next-month-day" data-day="${j}">${j}</div>`;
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

    // Navigation functions (Arrows only, defaults to day 1)
    function goToPrevMonth() {
        currentMonth--;
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        activeDay = 1; 
        renderCalendar();
    }

    function goToNextMonth() {
        currentMonth++;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        activeDay = 1; 
        renderCalendar();
    }

    // Arrow click events
    prevBtn.addEventListener("click", goToPrevMonth);
    nextBtn.addEventListener("click", goToNextMonth);

    // Clicking day grid elements
    daysContainer.addEventListener("click", (e) => {
        if (!e.target.hasAttribute("data-day")) return;

        const clickedDay = parseInt(e.target.getAttribute("data-day"));

        // Case 1: Clicked a day belonging to the previous month
        if (e.target.classList.contains("prev-month-day")) {
            currentMonth--;
            if (currentMonth < 0) {
                currentMonth = 11;
                currentYear--;
            }
            activeDay = clickedDay; // Jump exact date selected
            renderCalendar();
        } 
        // Case 2: Clicked a day belonging to the next month
        else if (e.target.classList.contains("next-month-day")) {
            currentMonth++;
            if (currentMonth > 11) {
                currentMonth = 0;
                currentYear++;
            }
            activeDay = clickedDay; // Jump exact date selected
            renderCalendar();
        }
        // Case 3: Clicked a normal day inside the current month
        else {
            activeDay = clickedDay;
            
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
        
        if (!todoDatabase[dateKey]) {
            todoDatabase[dateKey] = [];
        }

        todoDatabase[dateKey].push(taskText);
        taskInput.value = ""; 
        
        renderTasks(); 
    }

    addTaskBtn.addEventListener("click", addNewTask);
    taskInput.addEventListener("keyup", (e) => {
        if (e.key === "Enter") addNewTask();
    });

    renderCalendar();
});