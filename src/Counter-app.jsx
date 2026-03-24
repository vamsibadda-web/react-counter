import { useState } from "react";
import React from "react";

function Counter() {
  const [count, setCount] = useState(0);

  function incrementCount() {
    setCount(count + 1);
  }

  function decrementCount() {
    if(count>0){
    setCount(count - 1);
    }
  }
  function resetCount(){
    setCount(0);
  }

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={decrementCount}>-</button>
      <span>{count}</span>
      <button onClick={incrementCount}>+</button>
      <button onClick={resetCount}>Reset</button>
    </div>
  );
}

export default Counter;