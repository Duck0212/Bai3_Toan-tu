//Khai báo dữ liệu
let price = prompt("Nhập giá sản phẩm:"),
  quantity = prompt("Nhập số lượng:");

//Tính toán
let total = price * quantity;

//Giảm giá
total -= total * 0.1;

//Thuế VAT
total += total * 0.05;

//In ra thông tin
console.log("Tổng hóa đơn sau khi giảm giá và thêm thuế VAT: ", total + "VND");
