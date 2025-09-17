import React from "react";

const IncrementButton = React.memo(({ onIncrement }) => {
  console.log("IncrementButton rendered");
  return (
    <button
      onClick={onIncrement}
      className="px-4 py-2 bg-blue-600 text-white rounded"
    >
      Increment
    </button>
  );
});

export default IncrementButton;
