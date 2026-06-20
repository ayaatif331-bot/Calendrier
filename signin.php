<?php
session_start();
require_once 'db.php';

$error = "";
$success = "";

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $username = $conn->real_escape_string(trim($_POST['username']));
    $password = $_POST['password'];

    // Action: SIGN IN
    if (isset($_POST['login'])) {
        $sql = "SELECT * FROM users WHERE username = '$username'";
        $result = $conn->query($sql);
        if ($result && $result->num_rows > 0) {
            $user = $result->fetch_assoc();
            // Verify password safely
            if (password_verify($password, $user['password'])) {
                $_SESSION['user_id'] = $user['id'];
                $_SESSION['username'] = $user['username'];
                header("Location: index.php");
                exit;
            } else { $error = "Password incorrect!"; }
        } else { $error = "User not found!"; }
    }
    
    // Action: SIGN UP (Register)
    if (isset($_POST['register'])) {
        if(empty($username) || empty($password)) {
            $error = "Please fill all fields!";
        } else {
            $hashed_password = password_hash($password, PASSWORD_DEFAULT);
            $checkUser = $conn->query("SELECT id FROM users WHERE username='$username'");
            if($checkUser->num_rows > 0) {
                $error = "Username already taken!";
            } else {
                $sql = "INSERT INTO users (username, password) VALUES ('$username', '$hashed_password')";
                if ($conn->query($sql) === TRUE) {
                    $success = "Account created! You can now Sign In.";
                } else { $error = "Error: " . $conn->error; }
            }
        }
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sign In / Sign Up</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        body {
            margin: 0; font-family: 'Segoe UI', sans-serif;
            background-image: url(n.jpg); background-size: cover;
            height: 100vh; display: flex; justify-content: center; align-items: center;
        }
        .auth-card {
            background: rgba(255, 255, 255, 0.9); backdrop-filter: blur(10px);
            padding: 30px; border-radius: 20px; width: 350px;
            box-shadow: 0 15px 35px rgba(0,0,0,0.1); text-align: center;
        }
        h2 { color: rgb(87, 38, 6); font-family: 'Georgia', serif; }
        input {
            width: 100%; padding: 12px; margin: 10px 0;
            border: 1px solid #ddd; border-radius: 10px; box-sizing: border-box; outline: none;
        }
        .btn {
            width: 100%; padding: 12px; border: none; border-radius: 10px;
            font-weight: bold; cursor: pointer; margin-top: 10px;
        }
        .btn-login { background: rgb(0, 145, 255); color: white; }
        .btn-register { background: palevioletred; color: white; }
        .msg { font-size: 0.9rem; margin: 10px 0; font-weight: 500;}
        .error { color: red; } .success { color: green; }
        a { color: rgb(87, 38, 6); text-decoration: none; font-size: 0.9rem; display: block; margin-top: 15px; }
    </style>
</head>
<body>
    <div class="auth-card">
        <h2>Authentication</h2>
        
        <?php if($error): ?> <div class="msg error"><?php echo $error; ?></div> <?php endif; ?>
        <?php if($success): ?> <div class="msg success"><?php echo $success; ?></div> <?php endif; ?>

        <form method="POST" action="auth.php">
            <input type="text" name="username" placeholder="Username" required>
            <input type="password" name="password" placeholder="Password" required>
            
            <button type="submit" name="login" class="btn btn-login"><i class="fa-solid fa-right-to-bracket"></i> Sign In</button>
            <button type="submit" name="register" class="btn btn-register"><i class="fa-solid fa-user-plus"></i> Create Account</button>
        </form>
        <a href="index.php"><i class="fa-solid fa-arrow-left"></i> Back to Calendar</a>
    </div>
</body>
</html>