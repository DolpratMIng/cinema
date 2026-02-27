"use client";
import { use, useState } from "react";

function page() {
  const [color, setColor] = useState("green");

  return (
    <>
      <h1>My favorite color is {color}!</h1>
      <button type="button" onClick={() => setColor("blue")}>
        Blue
      </button>
    </>

    // <div className="min-h-screen bg-red-500">
    //   <button
    //     style={{ backgroundColor: color }}
    //     className="border border-green-500 rounded-lg"
    //     onClick={() => {
    //       if (color === "green") {
    //         setColor("pink");
    //       } else {
    //         setColor("green");
    //       }
    //     }}
    //   >
    //     Click me
    //   </button>
    // </div>
  );
}

export default page;
