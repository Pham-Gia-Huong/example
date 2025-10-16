import React, { useRef, useState } from "react";

let a = 5;
const TestCount = () => {
  const countRef = useRef(0);
  const [render, setRender] = useState(true);
  return (
    <div>
      <button
        onClick={() => {
          a += 1;
          countRef.current += 1;
          setRender(!render);
        }}
      >
        hehehe
      </button>
      <div>{a}</div>
      <div>{countRef.current}</div>
    </div>
  );
};

export default TestCount;
