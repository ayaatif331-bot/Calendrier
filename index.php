<?php
session_start(); // Hadchi houwa li kay-khli index.php t-3raf ch kyn f l-session
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="stylee.css">
    <script src="ll.js"></script>
</head>

<body style="background-image: url(n.jpg); background-repeat: no-repeat; background-size: cover;">
    <div style="display: flex; align-items: center;">
        <h1 class="magical-title">
            <span class="word-1">To</span><br>
            <span class="word-2">&ensp; do</span><br>
            <span class="word-3">&ensp; &ensp; &ensp;list</span><br>
        </h1>
        <nav>
            <a href="#container">Calendar</a>
            <a href="">To do</a>
            <a href="">Notes</a>
            <a href="">Basic Activities</a>
            <?php if(isset($_SESSION['user_id'])): ?>
                <a href="logout.php" class="auth-btn"><i class="fa-solid fa-user-check"></i><?php echo htmlspecialchars($_SESSION['username']); ?></a>
            <?php else: ?> 
            <a href="signin.php" class="auth-btn"><i class="fa-solid fa-right-to-bracket"></i> Sign In</a> 
            <?php endif; ?>
        </nav>
    </div>
    <div id="container">
        <div class="left">
            <div class="calendar">
                <div class="month">
                    <i class="fa-solid fa-angle-left prev"> < </i>
                    <div class="date">June 2026</div>
                    <i class="fa-solid fa-angle-right next"> > </i>
                </div>
                <div class="weekdays">
                    <div>Sun</div>
                    <div>Mon</div>
                    <div>Tue</div>
                    <div>Wed</div>
                    <div>Thu</div>
                    <div>Fri</div>
                    <div>Sat</div>
                </div>
                <div class="days"></div>
            </div>
        </div>

        <div class="right">
            <div class="today-date">
                <h2 id="selected-day-label">Select a day</h2>
            </div>
            <div class="tasks-list" id="tasks-container">
                <p class="no-tasks">No tasks for this day.</p>
            </div>
            <div class="add-task-input">
                <input type="text" id="task-input" placeholder="Add a new task..." />
                <button id="add-task-btn"><img src="add.png" style="width: 20px;" alt=""></button>
            </div>
        </div>
    </div>
</body>

</html>