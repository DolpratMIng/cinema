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

<p>Wait 3 seconds (3000 milliseconds) for this page to change.</p>

<h1 id="demo"></h1>

<script>
const myPromise = new Promise(function(myResolve, myReject) {
  setTimeout(function(){ myResolve("I love You !!"); }, 3000);
});

myPromise.then(function(value) {
  document.getElementById("demo").innerHTML = value;
});
</script>

</body>
</html> 
`;

  useEffect(() => {
    document.title = "promises2";

    const myPromise = new Promise(function (myResolve, myReject) {
      setTimeout(function () {
        myResolve("I love You !!");
      }, 3000);
    });

    myPromise.then(function (value) {
      const demoElement = document.getElementById("demo");
      if (demoElement) {
        demoElement.innerHTML = String(value);
      }
    });
  }, []);

  return (
    <div className="min-h-screen w-full bg-background flex flex-col">
      <div className="h-[90px]"></div>
      <div className="flex-grow w-full bg-red-800 flex flex-col py-10 px-2">
        <div className="w-full flex flex-grow gap-x-2">
          <div className="h-[650px] w-[50%] ">
            <div className="w-full h-full ml-5 mt-[-41px]">
              <CodeBlock
                language="jsx"
                filename="DummyComponent.jsx"
                highlightLines={[9, 13, 14, 18]}
                code={code}
              />
            </div>
          </div>
          <div className="h-[590px] w-[50%] bg-white rounded-lg">
            <div className="m-2 mt-7">
              <h1 className="text-4xl font-bold">JavaScript Promise Object</h1>
              <h2 className="text-3xl font-bold my-5">{"The then() Method"}</h2>
              <p className="text-xl font-bold my-5">
                Wait 3 seconds {"(3000 milliseconds) "} for this page to change.
              </p>
              <p className="text-4xl font-bold my-5" id="demo"></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page;
