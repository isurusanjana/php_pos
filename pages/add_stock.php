<div class="card shadow rounded-4" style="max-width:600px;">
    <div class="card-header bg-primary text-white">
        Add Stock Item
    </div>
    <div class="card-body">

        <form id="stockForm" enctype="multipart/form-data" action="helpers/insert_stock.php" method="post">
            <input type="text" name="category" class="form-control mb-2" placeholder="Category">
            <input type="text" name="name" class="form-control mb-2" placeholder="Name">
            <input type="number" name="price" class="form-control mb-2" placeholder="Price">
            <input type="file" name="image" class="form-control mb-2">
            <button class="btn btn-success w-100">Save</button>
        </form>

    </div>
</div>
