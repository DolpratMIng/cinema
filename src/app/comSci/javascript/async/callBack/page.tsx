"use client";
import React, { useEffect } from "react";
import { CodeBlock } from "@/components/ui/code-block";
import Button from "@/components/ui/buttonmenu";

function Page() {
  useEffect(() => {
    document.title = "JavaScript Callbacks";
  }, []);

  const code1 = `function myDisplayer(some) {
  document.getElementById("demo").innerHTML = some;
}

function myCalculator(num1, num2, myCallback) {
  let sum = num1 + num2;
  myCallback(sum);
}

myCalculator(5, 5, myDisplayer);`;

  const code2 = `// Create an Array
const myNumbers = [4, 1, -20, -7, 5, 9, -6];

// Call removeNeg with a callback
const posNumbers = removeNeg(myNumbers, (x) => x >= 0);

// Display Result
document.getElementById("demo").innerHTML = posNumbers;

// Keep only positive numbers
function removeNeg(numbers, callback) {
  const myArray = [];
  for (const x of numbers) {
    if (callback(x)) {
      myArray.push(x);
    }
  }
  return myArray;
}`;
  return (
    <div className="bg-background min-h-screen flex justify-center">
      <div className="w-[65%] ml-20 p-5">
        <h1 className=" text-black font-bold text-3xl mb-2">
          JavaScript<span className="text-white"> Callbacks</span>
        </h1>
        <section className="text-xl/[50px] text-black font-bold mb-10">
          <p>
            A callback is a function passed as an argument to another function.
          </p>
          <p>This technique allows a function to call another function.</p>
          <p>
            A callback function can run after another function has finished.
          </p>
        </section>

        <section className="w-full space-4">
          <h2 className="text-2xl text-black font-bold">Example 1:</h2>
          <div className="mb-6">
            <CodeBlock
              language="jsx"
              filename="DummyComponent.jsx"
              highlightLines={[9, 13, 14, 18]}
              code={code1}
            />
          </div>
          <Button
            className="px-6"
            href="/comSci/javascript/async/callBack/callBack1"
            label=" Click to Viewing"
            target="/blank"
          />
        </section>

        <section className="w-full space-4 mt-12">
          <h2 className="text-2xl text-black font-bold">Example 2:</h2>
          <div className="mb-6">
            <CodeBlock
              language="jsx"
              filename="DummyComponent.jsx"
              highlightLines={[9, 13, 14, 18]}
              code={code2}
            />
          </div>
          <Button
            className="px-6"
            href="/comSci/javascript/async/callBack/callBack2"
            label=" Click to Viewing"
            target="/blank"
          />
        </section>
      </div>
    </div>
  );
}

export default Page;
