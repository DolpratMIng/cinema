"use client";
import React, { useEffect } from "react";
import { CodeBlock } from "@/components/ui/code-block";

function Page() {
  const code = `
  <!DOCTYPE html>
<html>
<body style="text-align: right">

<h1>JavaScript Functions</h1>
<h2>Callback Functions</h2>
<p id="demo"></p>

<script>
// Create an Array
const myNumbers = [4, 1, -20, -7, 5, 9, -6];

// Call removeNeg with a Callback
const posNumbers = removeNeg(myNumbers, (x) => x >= 0);

// Display Result
document.getElementById("demo").innerHTML = posNumbers;

// Remove negative numbers
function removeNeg(numbers, callback) {
  const myArray = [];
  for (const x of numbers) {
    if (callback(x)) {
      myArray.push(x);
    }
  }
  return myArray;
}
</script>

</body>
</html>
`;

  useEffect(() => {
    // change the title
    document.title = "callBack2";

    // Create an Array
    const myNumbers = [4, 1, -20, -7, 5, 9, -6];

    // Call removingNeg with a Callback
    const postNumbers = removeNeg(myNumbers, (x) => x >= 0);

    // Display Result
    const demoElement = document.getElementById("demo");
    if (demoElement) {
      demoElement.innerHTML = postNumbers.join(",");
    }

    // Remove negative numbers
    function removeNeg(numbers: number[], callback: (x: number) => boolean) {
      const myArray: number[] = [];
      for (const x of numbers) {
        if (callback(x)) {
          myArray.push(x);
        }
      }
      return myArray;
    }
  });

  return (
    <div className="min-h-screen w-full bg-background flex flex-col">
      <div className="h-[90px]"></div>
      <div className="flex-grow w-full bg-red-800 flex flex-col py-10 px-2">
        <div className="w-full flex flex-grow gap-x-2">
          <div className="h-[850px] w-[50%] ">
            <div className="w-full h-full ml-5 mt-[-41px]">
              <CodeBlock
                language="jsx"
                filename="DummyComponent.jsx"
                highlightLines={[9, 13, 14, 18]}
                code={code}
              />
            </div>
          </div>
          <div className="h-[770px] w-[50%] bg-white rounded-lg">
            <div className="m-2 mt-7 text-right">
              <h1 className="text-4xl font-bold">JavaScript Functions</h1>
              <h2 className="text-3xl font-bold my-5">Callback Functions</h2>
              <p className="text-xl my-5" id="demo"></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page;
