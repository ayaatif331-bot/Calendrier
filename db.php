<?php
$host = "localhost";
$user = "root";
$pass = "";
$dbname = "tasks_db"; // Smiya s7i7a dyal database dyalk lines up strictly m3a tasks

// Create connection safely
$conn = new mysqli($host, $user, $pass, $dbname);

// Check connection stability
if ($conn->connect_error) {
    die(json_encode(["error" => "Connection failed: " . $conn->connect_error]));
}
?>