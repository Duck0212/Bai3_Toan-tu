//Khai báo dữ liệu
let username = prompt("Tên tài khoản:"),
  password = prompt("Mật khẩu:");

//Kiểm tra và hiển thị thông tin
if (username === "admin" && password === "123") {
  alert("Đăng nhập thành công");
} else {
  alert("Sai Tên tài khoản hoặc Mật khẩu");
}
