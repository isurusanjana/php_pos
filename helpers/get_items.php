<?php
header('Content-Type: application/json');
require_once __DIR__ . '/db.php';

$category = isset($_GET['category']) ? trim($_GET['category']) : '';
if($category === ''){
    $stmt = $conn->prepare("SELECT id, category, name, price, image_path FROM stock ORDER BY name ASC");
    $stmt->execute();
} else {
    $stmt = $conn->prepare("SELECT id, category, name, price, image_path FROM stock WHERE category = ? ORDER BY name ASC");
    $stmt->bind_param('s', $category);
    $stmt->execute();
}

$res = $stmt->get_result();
$out = [];
while($row = $res->fetch_assoc()){
    $out[] = $row;
}

echo json_encode($out);
$stmt->close();
$conn->close();

?>
