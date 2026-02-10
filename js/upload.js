$(function(){
  $('#stockForm').on('submit', function(e){
    e.preventDefault();
    var form = this;
    var fd = new FormData(form);

    $.ajax({
      url: '../api/insert_stock.php',
      type: 'POST',
      data: fd,
      contentType: false,
      processData: false,
      dataType: 'json'
    }).done(function(res){
      if(res && res.success){
        alert('Stock inserted successfully');
        form.reset();
      } else {
        alert('Error: ' + (res && res.error ? res.error : 'Unknown error'));
      }
    }).fail(function(xhr, status){
      alert('Request failed: ' + status);
    });
  });
});
