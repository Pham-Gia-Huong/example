import React, { useState } from "react";
import "./Counter.scss";

const MAX_NUMBER = 10;
const MIN_NUMBER = 0;
const Counter = () => {
  const [count, setCount] = useState(0);

  const handleIncrementClick = () => {
    setCount((prev) => prev + 1);
  };

  const handleDecrementClick = () => {
    setCount((prev) => prev - 1);
  };

  const handleResetClick = () => {
    setCount(0);
  };
  
  return (
    <div className="counter">
      <h1>Count: {count}</h1>
      <button disabled={count >= MAX_NUMBER} onClick={handleIncrementClick}>
        increment
      </button>
      <button disabled={count <= MIN_NUMBER} onClick={handleDecrementClick}>
        decrement
      </button>
      <button onClick={handleResetClick}>reset</button>
    </div>
  );
};

export default Counter;
