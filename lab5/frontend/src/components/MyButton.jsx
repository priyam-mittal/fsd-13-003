import { useState } from "react";

const MyButton = () => {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount((prev) => prev + 1);
  };

  const handleDecrement = () => {
    setCount((prev) => (prev > 0 ? prev - 1 : 0));
  };

  return (
    <>
      <h2>Button Clicked {count} times</h2>
      <div className="flex gap-3">
        <button
          onClick={handleIncrement}
          type="button"
          className="cursor-pointer rounded-lg bg-blue-500 px-5 py-2.5 font-medium text-white shadow-sm transition hover:bg-blue-600 focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:outline-none active:bg-blue-700"
        >
          Click ({count})
        </button>
        <button
          onClick={handleDecrement}
          type="button"
          className="cursor-pointer rounded-lg bg-blue-500 px-5 py-2.5 font-medium text-white shadow-sm transition hover:bg-blue-600 focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:outline-none active:bg-blue-700"
        >
          Decrement
        </button>
      </div>
    </>
  );
};

export default MyButton;