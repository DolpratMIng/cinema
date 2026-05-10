"use client";
import React, { useEffect } from "react";
import { CodeBlock } from "@/components/ui/code-block";

function Page() {
  const code = `
  <!DOCTYPE html>
<html>
<body>

<h1>JavaScript Functions</h1>
<h2>Callback Functions</h2>

<p>The result of the calculation is:</p>
<p id="demo"></p>

<script>
function myDisplayer(something) {
  document.getElementById("demo").innerHTML = something;
}

function myCalculator(num1, num2, myCallback) {
  let sum = num1 + num2;
  myCallback(sum);
}

myCalculator(5, 5, myDisplayer);
</script>

</body>
</html> 
`;

  useEffect(() => {
    document.title = "callBack1";
    function myDisplayer(something: number) {
      const demoElement = document.getElementById("demo");
      if (demoElement) {
        demoElement.innerHTML = String(something);
      }
    }

    function myCalculator(
      num1: number,
      num2: number,
      myCallback: (result: number) => void
    ) {
      const sum = num1 + num2;
      myCallback(sum);
    }

    myCalculator(5, 5, myDisplayer);
  });

  return (
    <div className="min-h-screen w-full bg-background flex flex-col">
      <div className="h-[90px]"></div>
      <div className="flex-grow w-full bg-red-800 flex flex-col py-10 px-2">
        <div className="w-full flex flex-grow gap-x-2">
          <div className="h-[750px] w-[50%] ">
            <div className="w-full h-full ml-5 mt-[-41px]">
              <CodeBlock
                language="jsx"
                filename="DummyComponent.jsx"
                highlightLines={[9, 13, 14, 18]}
                code={code}
              />
            </div>
          </div>
          <div className="h-[670px] w-[50%] bg-white rounded-lg">
            <div className="m-2 mt-7">
              <h1 className="text-4xl font-bold">JavaScript Functions</h1>
              <h2 className="text-3xl font-bold my-5">Callback Functions</h2>
              <p className="text-xl my-5">The result of the calculation is:</p>
              <p className="text-xl my-5" id="demo"></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page;
