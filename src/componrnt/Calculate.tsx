import React from 'react'


// bước 1 : định nghĩa hàm Callback
type ResultCallback = (result : number ) => void 

// ham tinh tong
function tong (a : number , b : number , Callback: ResultCallback ): void {
    const tong : number = a + b
    Callback(tong)
}

export default function Calculate() {
const handleResult = (result: number): void => {
  alert("Kết quả phép tính là: " + result);
};

  return (
    <div>
      <button onClick={() => tong(10, 20 , handleResult)} ></button>
    </div>
  )
}
