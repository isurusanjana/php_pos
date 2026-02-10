<?php
$servername = "127.0.0.1";
$username = "root";
$password = "";
$database = "pos";

$conn = new mysqli($servername,$username,$password,$database);

if ($conn->connect_error) {
    die("DB Connection Failed");
}
?>
