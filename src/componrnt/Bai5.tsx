import React, { useState } from "react";

// Định nghĩa kiểu hàm gọi lại (callback function)
// Đây là một hàm nhận vào một chuỗi (string) và không trả về gì (void)
type HamGoiLai = (thongDiep: string) => void;

// Hàm checkCondition: kiểm tra điều kiện và gọi callback sau mỗi 1 giây
function kiemTraDieuKien(dieuKien: boolean, hamGoiLai: HamGoiLai): void {
  let dem = 1; // bắt đầu từ số 1

  const idLap = setInterval(() => {
    if (dieuKien) {
      hamGoiLai(`Điều kiện đúng - ${dem}`);
    } else {
      hamGoiLai(`Điều kiện sai - ${dem}`);
    }

    dem++;

    // Sau khi in đủ 5 lần thì dừng lại
    if (dem > 5) {
      clearInterval(idLap);
    }
  }, 1000); 
}

export default function Bai5() {
  // Tạo một state để lưu trữ các thông điệp đã được in ra
  const [cacThongDiep, thayDoiThongDiep] = useState<string[]>([]);

  // Hàm gọi lại để xử lý từng thông điệp nhận được từ kiemTraDieuKien
  const xuLyThongDiep: HamGoiLai = (thongDiep: string) => {
    thayDoiThongDiep((mangCu) => {
      return [...mangCu, thongDiep];
    });
  };

  // Hàm khi nhấn nút "Điều kiện đúng"
  const batDauDung = () => {
    thayDoiThongDiep([]); // xoá kết quả cũ
    kiemTraDieuKien(true, xuLyThongDiep);
  };

  // Hàm khi nhấn nút "Điều kiện sai"
  const batDauSai = () => {
    thayDoiThongDiep([]); // xoá kết quả cũ
    kiemTraDieuKien(false, xuLyThongDiep);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h3>Ví dụ hàm kiểm tra điều kiện (checkCondition)</h3>
      <button onClick={batDauDung}>Chạy với điều kiện ĐÚNG</button>
      <button onClick={batDauSai} style={{ marginLeft: "10px" }}>
        Chạy với điều kiện SAI
      </button>

      <div style={{ marginTop: "20px" }}>
        {cacThongDiep.map((thongDiep, chiSo) => (
          <p key={chiSo}>{thongDiep}</p>
        ))}
      </div>
    </div>
  );
}
