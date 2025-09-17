import React, { useState, useCallback } from "react";
import IncrementButton from "./IncrementButton";

function App() {
  const [count, setCount] = useState(0);

  const increment = useCallback(() => {
    setCount((c) => c + 1);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">Counter: {count}</h1>
      <IncrementButton onIncrement={increment} />
    </div>
  );
}

export default App;
