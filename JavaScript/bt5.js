//Khai báo dữ liệu
let year = prompt("Nhập số năm:");

//Kiểm tra và hiển thị thông tin
year > 0
  ? year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)
    ? alert("Đây là năm nhuận")
    : alert("Đây không phái là năm nhuận")
  : alert("Nhập lại năm");
