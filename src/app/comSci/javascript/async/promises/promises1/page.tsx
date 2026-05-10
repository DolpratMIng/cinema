"use client";
import React, { useEffect } from "react";
import { CodeBlock } from "@/components/ui/code-block";

function Page() {
  const code = `
  <!DOCTYPE html>
<html>
<body>
<h1>JavaScript Promise Object</h1>
<h2>The then() Method</h2>

<p id="demo"></p>

<script>
function myDisplayer(some) {
  document.getElementById("demo").innerHTML = some;
}

let myPromise = new Promise(function(myResolve, myReject) {
  let x = 0;

// some code (try to change x to 5)

  if (x == 0) {
    myResolve("OK");
  } else {
    myReject("Error");
  }
});

myPromise.then(
  function(value) {myDisplayer(value);},
  function(error) {myDisplayer(error);}
);
</script>

</body>
</html>
`;

  useEffect(() => {
    document.title = "promises1";

    // Display the result
    function myDisplayer(some: string) {
      const demoElement = document.getElementById("demo");
      if (demoElement) {
        demoElement.innerHTML = some;
      }
    }

    const myPromise = new Promise(function (myResolve, myReject) {
      const x = 0;

      // some code (try to change x to 5)

      if (x == 0) {
        myResolve("OK");
      } else {
        myReject("Error");
      }
    });

    myPromise.then(
      function (value: unknown) {
        myDisplayer(String(value));
      },
      function (error: unknown) {
        myDisplayer(String(error));
      }
    );
  }, []);

  return (
    <div className="min-h-screen w-full bg-background flex flex-col">
      <div className="h-[90px]"></div>
      <div className="flex-grow w-full bg-red-800 flex flex-col py-10 px-2">
        <div className="w-full flex flex-grow gap-x-2">
          <div className="h-[900px] w-[50%] ">
            <div className="w-full h-full ml-5 mt-[-41px]">
              <CodeBlock
                language="jsx"
                filename="DummyComponent.jsx"
                highlightLines={[9, 13, 14, 18]}
                code={code}
              />
            </div>
          </div>
          <div className="h-[820px] w-[50%] bg-white rounded-lg">
            <div className="m-2 mt-7">
              <h1 className="text-4xl font-bold">JavaScript Promise Object</h1>
              <h2 className="text-3xl font-bold my-5">{"The then() Method"}</h2>
              <p className="text-4xl font-bold my-5" id="demo"></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page;
