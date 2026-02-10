<?php
$page = isset($_GET['page']) ? $_GET['page'] : 'dashboard';

include("layout/header.php");
include("layout/sidebar.php");

/* ROUTING */
switch($page){

    case 'add_stock':
        include("pages/add_stock.php");
        break;

    case 'stock_list':
        include("pages/stock_list.php");
        break;

    default:
        include("pages/dashboard.php");
        break;
}

include("layout/footer.php");
?>
