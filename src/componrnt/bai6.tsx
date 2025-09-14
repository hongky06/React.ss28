import React, { useState } from "react";

// Định nghĩa kiểu hàm callback
type HamGoiLai = () => void;

// Hàm task1: chạy sau 1 giây
function task1(callback: HamGoiLai): void {
  setTimeout(() => {
    console.log("Hoàn thành công việc 1");
    callback(); // gọi tiếp task2
  }, 1000);
}

// Hàm task2: chạy sau 1.5 giây
function task2(callback: HamGoiLai): void {
  setTimeout(() => {
    console.log("Hoàn thành công việc 2");
    callback(); // gọi tiếp task3
  }, 1500);
}

// Hàm task3: chạy sau 2 giây
function task3(callback: HamGoiLai): void {
  setTimeout(() => {
    console.log("Hoàn thành công việc 3");
    callback(); // có thể gọi tiếp 1 hàm khác hoặc kết thúc
  }, 2000);
}

export default function Bai6() {
  const [ketQua, thayDoiKetQua] = useState<string[]>([]);

  // Hàm này được gọi khi nhấn nút "Bắt đầu"
  const batDau = () => {
    thayDoiKetQua([]);

    // Thực hiện task1 -> task2 -> task3 theo thứ tự
    task1(() => {
      thayDoiKetQua((cu) => [...cu, "Hoàn thành công việc 1"]);

      task2(() => {
        thayDoiKetQua((cu) => [...cu, "Hoàn thành công việc 2"]);

        task3(() => {
          thayDoiKetQua((cu) => [...cu, "Hoàn thành công việc 3"]);
        });
      });
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Chuỗi công việc sử dụng Callback</h2>
      <button onClick={batDau}>Bắt đầu</button>

      <div style={{ marginTop: "20px" }}>
        {ketQua.map((dong, chiSo) => (
          <p key={chiSo}>{dong}</p>
        ))}
      </div>
    </div>
  );
}
