import React, { useState } from "react";
type Callback = (number: number) => void;
function start(callback: Callback, time: number) {
  let sohientai = 1; // điểm  bắt đầu

  const id_lap = setInterval(() => {
    // setInterval : nó để lặp  lại một đoạn code sau một khoảng thời gian số định
    callback(sohientai);
    sohientai++;


    if (sohientai > 5) {
      clearInterval(id_lap);
    //    id_lap = null;
    }
  }, time);
}

export default function Bai4() {
  // bước 1 : tạo ra một nơi để chứa những số được in ra
  const [output, setOutput] = useState<number[]>([]);
  // tạo một arrow function : để xử lí dữ liệu khi đi ra

  const outnumber: Callback = (number: number) => {
    setOutput((output) => {
      return [...output, number];
    });
  };

  const click = () => {
    setOutput([]);
    start(outnumber, 1000);
  };

  return (
    <div>
      <h4>hello</h4>
      <button onClick={click}>click</button>

      <div style={{ marginTop: "20px" }}>
        {output.map((so, chiSo) => (
          <p key={chiSo}>Số: {so}</p>
        ))}
      </div>
    </div>
  );
}
