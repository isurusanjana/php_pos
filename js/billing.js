$(function(){
  let bill = {};

  function loadCategories(){
    $.getJSON('../api/get_categories.php').done(function(res){
      if(!res || !Array.isArray(res)) return;
      const $list = $('#categoryList');
      $list.find('li[data-category]').remove();
      res.forEach(function(cat){
        const li = $('<li>').attr('data-category', cat).text(cat);
        $list.append(li);
      });
    });
  }

  function loadItems(category){
    const params = {};
    if(category) params.category = category;
    $.getJSON('../api/get_items.php', params).done(function(res){
      const $grid = $('#itemsGrid').empty();
      if(!res || !Array.isArray(res)) return;
      res.forEach(function(item){
        const $card = $('<div>').addClass('card').attr('data-id', item.id).attr('data-name', item.name).attr('data-price', item.price);
        const imgSrc = item.image_path ? ('../' + item.image_path) : '';
        const $img = $('<div>').addClass('img');
        if(imgSrc){
          const $i = $('<img>').attr('src', imgSrc).css({'max-width':'100%','max-height':'100%'});
          $img.append($i);
        } else {
          $img.text('No Image');
        }
        const $body = $('<div>').addClass('body');
        $body.append($('<div>').addClass('title').text(item.name));
        $body.append($('<div>').addClass('price').text(parseFloat(item.price).toFixed(2)));
        $card.append($img).append($body);
        $grid.append($card);
      });
    });
  }

  function renderBill(){
    const $tbody = $('#billTable tbody').empty();
    let total = 0;
    Object.values(bill).forEach(function(row){
      const subtotal = row.qty * row.price;
      total += subtotal;
      const $tr = $('<tr>');
      $tr.append($('<td>').text(row.name));
      const $qty = $('<input>').attr({type:'number',min:1}).val(row.qty).addClass('qty-input');
      const $qtyTd = $('<td>').append($qty);
      $tr.append($qtyTd);
      $tr.append($('<td>').text(row.price.toFixed(2)));
      $tr.append($('<td>').text(subtotal.toFixed(2)));
      const $remove = $('<button>').addClass('remove-btn').text('Remove');
      $tr.append($('<td>').append($remove));
      $tbody.append($tr);

      $qty.on('change', function(){
        const v = parseInt($(this).val()) || 1;
        row.qty = v;
        renderBill();
      });
      $remove.on('click', function(){
        delete bill[row.id];
        renderBill();
      });
    });
    $('#total').text(total.toFixed(2));
  }

  // Click handlers
  $('#categoryList').on('click','li', function(){
    $('#categoryList li').removeClass('active');
    $(this).addClass('active');
    const cat = $(this).attr('data-category');
    loadItems(cat || undefined);
  });

  $('#itemsGrid').on('click', '.card', function(){
    const id = $(this).data('id');
    const name = $(this).data('name');
    const price = parseFloat($(this).data('price')) || 0;
    if(bill[id]){
      bill[id].qty += 1;
    } else {
      bill[id] = {id:id, name:name, price:price, qty:1};
    }
    renderBill();
  });

  // Initial load: categories and all items
  loadCategories();
  loadItems();

  function escapeHtml(str){
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function generateReceiptHtml(billData){
    let total = 0;
    let rows = '';
    Object.values(billData).forEach(function(r){
      const subtotal = r.qty * r.price;
      total += subtotal;
      rows += '<tr>' +
        '<td>' + escapeHtml(r.name) + '</td>' +
        '<td style="text-align:center">' + r.qty + '</td>' +
        '<td style="text-align:right">' + r.price.toFixed(2) + '</td>' +
        '<td style="text-align:right">' + subtotal.toFixed(2) + '</td>' +
      '</tr>';
    });

    const now = new Date();
    const dt = now.toLocaleString();

    const html = '<!doctype html><html><head><meta charset="utf-8"><title>Receipt</title>' +
      '<style>body{font-family:Arial,sans-serif;padding:18px}h2{text-align:center}table{width:100%;border-collapse:collapse;margin-top:12px}th,td{padding:6px 8px;border-bottom:1px solid #eee}tfoot td{font-weight:700}</style>' +
      '</head><body>' +
      '<h2>Receipt</h2>' +
      '<div><strong>Date:</strong> ' + dt + '</div>' +
      '<table>' +
        '<thead><tr><th>Item</th><th style="width:60px">Qty</th><th style="text-align:right">Price</th><th style="text-align:right">Subtotal</th></tr></thead>' +
        '<tbody>' + rows + '</tbody>' +
        '<tfoot><tr><td colspan="2"></td><td style="text-align:right">Total</td><td style="text-align:right">' + total.toFixed(2) + '</td></tr></tfoot>' +
      '</table>' +
      '<p style="text-align:center;margin-top:18px">Thank you for your purchase</p>' +
      '<script>window.onload=function(){window.print()};window.onafterprint=function(){window.close()};</script>' +
      '</body></html>';

    return html;
  }

  $('#checkoutBtn').on('click', function(){
    if(Object.keys(bill).length === 0){
      alert('Bill is empty');
      return;
    }
    const receiptHtml = generateReceiptHtml(bill);
    const w = window.open('', '_blank');
    w.document.open();
    w.document.write(receiptHtml);
    w.document.close();
    // printing is triggered by receipt script onload
  });
});
