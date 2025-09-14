import React, { useState } from "react";

// 1Định nghĩa kiểu callback:
// Callback là một hàm nhận vào một số nguyên và không trả về gì
type Callback = (number: number) => void;

// 2Hàm processArray:
// Duyệt qua mảng arr và gọi callback cho từng phần tử sau mỗi 1 giây
function processArray(array: number[], callback: Callback): void {
  // array: number[]:  truyền vào một mảng (chứa những dữ liệu cần duyệt qua)
  //callback : nó là một hàm được truyền vào để xử lý từng phần tử
  // tác dụng : cho phép quy định hhanhf động cần làm với từng phhaanf tử có trong ARR
  // trong trường hợp này từng phần tử trong arr bắt buộc là kiểu dữ liệu number
  for (let index = 0; index < array.length; index++) {
    // lặp từng phần tử có tròng mảng arr
    setTimeout(() => {
      // setTimeout : nó có tác dụng trì hoãn việc thực hiện code


      // ở đây thời gian là 1000 * (index + 1 )
      //Nếu index = 0 → 1000 * (0+1) = 1000ms = 1 giây.
      // Nếu index = 1 → 1000 * (1+1) = 2000ms = 2 giây.
      // Nếu index = 2 → 1000 * (2+1) = 3000ms = 3 giây.

      callback(array[index]);
    }, 1000 * (index + 1));
  }
}

export default function Bai3() {
  // State lưu kết quả các số đã in ra
  const [outputArray, setOutputArray] = useState<number[]>([]);
  // giai đoạn 1
  // Đầu tiên là khởi tạo ra một mảng rỗng

  // Callback để xử lý từng số được in ra
  const handleNumber: Callback = (number: number): void => {
    setOutputArray((outputArray) => {
      return [...outputArray, number];
    });
  };

  // Hàm xử lý khi bấm nút
  const startProcess = (): void => {
    setOutputArray([]); // xóa tất cả những gì có trong outputArray
    processArray([1, 2, 3, 4, 5], handleNumber);
  };

  return (
    <div>
      <h2>Demo processArray</h2>

      <button onClick={startProcess}>Bắt đầu in mảng</button>
      {/* đoạn 2  */}
      {/* khi bắt đầu click thì sẽ được gọi tới hàm startProcess */}

      <div style={{ marginTop: "20px" }}>
        {outputArray.map((number, index) => {
          return <p key={index}>Số: {number}</p>;
        })}
      </div>
    </div>
  );
}
