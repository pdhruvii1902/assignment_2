import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);
  }

  function decrement() {
    setCount(count - 1);
  }

  function reset() {
    setCount(0);
  }

  return (
    <div className="p-4">
      <h2>Counter Component</h2>
      <h1 className="my-3">{count}</h1>
      <button className="btn btn-success mx-2" onClick={increment}>
        Increment
      </button>
      <button className="btn btn-danger mx-2" onClick={decrement}>
        Decrement
      </button>
      <button className="btn btn-secondary mx-2" onClick={reset}>
        Reset
      </button>
    </div>
  );
}

export default Counter;