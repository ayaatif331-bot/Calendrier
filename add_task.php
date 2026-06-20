<?php
header("Content-Type: application/json");
session_start(); // Bach nqraw chkon l-user li m-connecti daba s7i7
require_once 'db.php';

// Check if user is logged in safely via session context
if (isset($_SESSION['user_id'])) {
    $user_id = $_SESSION['user_id'];
} else {
    // Ila l-user mzal mamconnectich, tasks ghadi n-stokiwhom temporary b user_id = 0 (Guest mode)
    $user_id = 0; 
}

// Read the raw input payload from the JavaScript fetch request
$data = json_decode(file_get_contents("php://input"), true);

if (isset($data['task_date']) && isset($data['task_text'])) {
    $task_date = $conn->real_escape_string($data['task_date']);
    $task_text = $conn->real_escape_string($data['task_text']);

    if (empty($task_text)) {
        echo json_encode(["status" => "error", "message" => "Task cannot be empty"]);
        exit;
    }

    // SQL query structure using tasks standard terminology
    $sql = "INSERT INTO tasks (user_id, task_date, task_text) VALUES ('$user_id', '$task_date', '$task_text')";

    if ($conn->query($sql) === TRUE) {
        echo json_encode(["status" => "success", "message" => "Task added successfully"]);
    } else {
        echo json_encode(["status" => "error", "message" => $conn->error]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Invalid parameters parameters"]);
}
?>