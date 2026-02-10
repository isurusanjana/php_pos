$("#stockForm").submit(function(e){
    e.preventDefault();

    var formData = new FormData(this);

    $.ajax({
        url:"../api/insert_stock.php",
        type:"POST",
        headers:{
            "Authorization":"Bearer POS_TOKEN_123"
        },
        data:formData,
        contentType:false,
        processData:false,
        success:function(res){
            alert(res.message);
            if(res.status){
                $("#stockForm")[0].reset();
            }
        }
    });
});
