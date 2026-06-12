let nameBook;
let year ;


while (true) {
    nameBook = prompt("Nhập vào tên sách: ");
    if (nameBook === null || nameBook=="") {
        alert("Không được bỏ trống tên sách , vui lòng nhập lại");



    } else if (isNaN(nameBook) == false) {
        alert("Không được ghi số , vui lòng nhập lại");


    } else {
        break;
    }

}

while (true) {
    year = +(prompt("Nhập vào năm xuất bản:"))
    if (isNaN(year)==true || year=="" || year>2026) {
        alert("Không được bỏ trống , ghi chữ hoặc lớn hơn 2026");
        
    } else {
        break ;
        
    }

}
alert(`Sách: ${nameBook} 
    Năm xuất bản: ${year}
    Tuổi của sách: ${2026-year} `)
