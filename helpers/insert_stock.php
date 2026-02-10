<?php
header("Content-Type: application/json");

require_once("../config/db.php");

/* SIMPLE TOKEN AUTH (example) */
// $headers = getallheaders();
// if(!isset($headers['Authorization']) || $headers['Authorization'] != "Bearer POS_TOKEN_123"){
//     echo json_encode(["status"=>false,"message"=>"Unauthorized"]);
//     exit;
// }

$category = $_POST['category'];
$name     = $_POST['name'];
$price    = $_POST['price'];

$uploadDir = "../uploads/";
if(!is_dir($uploadDir)){
    mkdir($uploadDir);
}

$imageName = uniqid()."_".$_FILES["image"]["name"];
$targetFile = $uploadDir.$imageName;

if(move_uploaded_file($_FILES["image"]["tmp_name"], $targetFile)){

    $path = "uploads/".$imageName;

    $stmt = $conn->prepare("INSERT INTO stock(category,name,price,image_path) VALUES (?,?,?,?)");
    $stmt->bind_param("ssds",$category,$name,$price,$path);

    if($stmt->execute()){
        echo json_encode(["status"=>true,"message"=>"Stock inserted successfully"]);
    }else{
        echo json_encode(["status"=>false,"message"=>"DB insert failed"]);
    }

}else{
    echo json_encode(["status"=>false,"message"=>"Image upload failed"]);
}
?>
