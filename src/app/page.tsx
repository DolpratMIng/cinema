"use client";
import React from "react";
import { useState } from "react";

function Page() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-black">
      <div className="text-white ml-10 text-3xl font-bold">
        <button
          className="m-5 bg-pink-500 rounded-lg px-8 py-3"
          onClick={() => setCount(count + 1)}
        >
          Increase
        </button>
        <button
          className="m-5 bg-blue-500 rounded-lg px-8 py-3"
          onClick={() => setCount(count - 1)}
        >
          Decrease
        </button>
        <h1>Count: {count}</h1>
      </div>
    </div>
  );
}

export default Page;
