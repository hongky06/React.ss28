import React from "react";
// Định nghĩa hàm callbakc
type Callback = () => void;

function demgio(callback: Callback, time: number): void {
  setTimeout(callback, time);
}

export default function Bai2() {
  const log = () => {
    alert("hello sau 2s");
  };

  return (
    <div>
      <h3 onClick={() => demgio(log, 2000)}>clcik </h3>
    </div>
  );
}
