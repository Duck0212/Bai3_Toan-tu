//Khai báo dữ liệu
let weight = prompt("Nhập cân nặng:"),
  height = prompt("Nhập chiều cao:");

//Tính
let BMI = weight / (height * height);

//So sánh
let result = BMI >= 25 ? "béo" : BMI >= 18.5 ? "bình thường" : "gầy";

//In ra thông tin
console.log("Bạn " + result);
