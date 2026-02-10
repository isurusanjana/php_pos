<?php
header('Content-Type: application/json');
require_once __DIR__ . '/db.php';

$rows = [];
$res = $conn->query("SELECT DISTINCT category FROM stock ORDER BY category ASC");
if($res){
    while($r = $res->fetch_assoc()){
        $rows[] = $r['category'];
    }
}

echo json_encode($rows);
$conn->close();

?>
